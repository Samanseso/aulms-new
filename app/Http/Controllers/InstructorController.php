<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Department;
use App\Models\Instructor;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use App\Http\Controllers\Concerns\HandlesImports;
use App\Imports\InstructorImport;
use App\Exports\InstructorExport;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Facades\Cache;

class InstructorController extends Controller
{
    use HandlesImports;

    public function index(Request $request)
    {
        $rows = min(max((int) $request->input('rows', 10), 1), 100);
        $search = trim((string) $request->input('search', ''));
        $branchId = $request->integer('branch_id');
        $departmentId = $request->integer('department_id');
        $status = $request->input('status');
        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');

        $allowedSorts = ['last_name', 'first_name', 'email', 'status', 'created_at'];
        if (!in_array($sortBy, $allowedSorts)) {
            $sortBy = 'created_at';
        }
        $sortDir = in_array(strtolower($sortDir), ['asc', 'desc']) ? $sortDir : 'desc';

        if ($search !== '') {
            $instructors = Instructor::search($search)
                ->query(fn ($query) => $query->with([
                    'user:user_id,status',
                    'branch:branch_id,name',
                    'department:department_id,name',
                ])
                ->when($branchId, fn($q) => $q->where('instructors.branch_id', $branchId))
                ->when($departmentId, fn($q) => $q->where('instructors.department_id', $departmentId))
                ->when($status, fn($q) => $q->whereHas('user', fn($uq) => $uq->where('users.status', $status)))
                ->when($sortBy === 'status', function ($q) use ($sortDir) {
                    $q->join('users', 'instructors.user_id', '=', 'users.user_id')
                      ->orderBy('users.status', $sortDir);
                }, function ($q) use ($sortBy, $sortDir) {
                    $q->orderBy("instructors.{$sortBy}", $sortDir);
                })
                )
                ->paginate($rows)
                ->withQueryString();
        } else {
            $instructors = Instructor::query()
                ->with(['user:user_id,status', 'branch:branch_id,name', 'department:department_id,name'])
                ->when($branchId, fn($q) => $q->where('branch_id', $branchId))
                ->when($departmentId, fn($q) => $q->where('department_id', $departmentId))
                ->when($status, fn($q) => $q->whereHas('user', fn($uq) => $uq->where('status', $status)))
                ->when($sortBy === 'status', function ($q) use ($sortDir) {
                    $q->join('users', 'instructors.user_id', '=', 'users.user_id')
                      ->select('instructors.*')
                      ->orderBy('users.status', $sortDir);
                }, function ($q) use ($sortBy, $sortDir) {
                    $q->orderBy($sortBy, $sortDir);
                })
                ->paginate($rows)
                ->withQueryString();
        }

        return Inertia::render('admin/users/instructors', [
            'instructors' => $instructors,
            'branches' => Branch::query()->orderBy('name')->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/users/instructor-form', [
            'instructor' => null,
            'branches' => Branch::query()->orderBy('name')->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
        ]);
    }

    public function edit(Instructor $instructor)
    {
        $instructor->load(['user:user_id,status', 'branch:branch_id,name', 'department:department_id,name']);

        return Inertia::render('admin/users/instructor-form', [
            'instructor' => $instructor,
            'branches' => Branch::query()->orderBy('name')->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        // VALIDATION
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name'  => 'required|string|max:255',
            'email'      => 'required|email|unique:users,email',
            'branch_id'  => ['required', 'integer', 'exists:branches,branch_id'],
            'department_id' => [
                'required',
                'integer',
                Rule::exists('departments', 'department_id')->where(function ($query) use ($request) {
                    $query->where('branch_id', $request->integer('branch_id'));
                }),
            ],
        ]);

        DB::beginTransaction();

        try {
            // CREATE USER FIRST
            $password = Str::lower($validated['last_name']) . date('Y');

            $user = User::create([
                'name'     => $validated['first_name'] . ' ' . $validated['last_name'],
                'email'    => $validated['email'],
                'password' => Hash::make($password),
                'role'     => 'instructor',
            ]);

            // CREATE INSTRUCTOR
            $instructor = Instructor::create([
                'first_name' => $validated['first_name'],
                'last_name'  => $validated['last_name'],
                'email'      => $validated['email'],
                'branch_id'  => $validated['branch_id'],
                'department_id' => $validated['department_id'],
                'user_id'    => $user->user_id,
            ]);
            $this->audit('instructor.created', $instructor, ['email' => $instructor->email]);

            DB::commit();

            return redirect()->route('instructor.index')->with($this->modalFlash('Instructor', 'create', "Instructor account for {$user->name} was created successfully."));
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors([
                'error' => 'Failed to create instructor. ' . $e->getMessage(),
            ]);
        }
    }

    public function update(Request $request, Instructor $instructor): RedirectResponse
    {
        // VALIDATION
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name'  => ['required', 'string', 'max:255'],
            'branch_id'  => ['required', 'integer', 'exists:branches,branch_id'],
            'department_id' => [
                'required',
                'integer',
                Rule::exists('departments', 'department_id')->where(function ($query) use ($request) {
                    $query->where('branch_id', $request->integer('branch_id'));
                }),
            ],
            'user_id'    => ['required', 'exists:users,user_id'],
            'status'     => ['required', 'in:active,inactive'],
        ]);

        DB::beginTransaction();

        try {
            // UPDATE USER (email)
            $instructor->user()->update([
                'status' => $validated['status'],
                'name'  => $validated['first_name'] . ' ' . $validated['last_name'],
            ]);

            // UPDATE INSTRUCTOR
            $instructor->update([
                'first_name' => $validated['first_name'],
                'last_name'  => $validated['last_name'],
                'branch_id'  => $validated['branch_id'],
                'department_id' => $validated['department_id'],
                'user_id'    => $validated['user_id'],
            ]);
            $this->audit('instructor.updated', $instructor, ['email' => $instructor->email]);

            DB::commit();

            return redirect()->route('instructor.index')->with($this->modalFlash('Instructor', 'update'));
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors([
                'error' => 'Failed to update instructor. ' . $e->getMessage(),
            ]);
        }
    }

    public function import(Request $request): RedirectResponse
    {
        return $this->runImport(
            $request,
            new InstructorImport,
            InstructorImport::importToDbMap(),
            'Instructor import',
            '/user/instructor',
            'instructor.index'
        );
    }

    public function export(Request $request)
    {
        $filters = $request->only(['search']);
        return Excel::download(new InstructorExport($filters), 'instructors.xlsx');
    }
}

