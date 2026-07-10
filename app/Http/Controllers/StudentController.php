<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Course;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use App\Http\Controllers\Concerns\HandlesImports;
use App\Imports\StudentImport;
use App\Exports\StudentExport;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Facades\Cache;

class StudentController extends Controller
{
    use HandlesImports;


    public function index(Request $request)
    {
        $rows = min(max((int) $request->input('rows', 10), 1), 100);
        $search = trim((string) $request->input('search', ''));
        $branchId = $request->integer('branch_id');
        $courseId = $request->integer('course_id');
        $status = $request->input('status');
        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');

        $allowedSorts = ['last_name', 'first_name', 'email', 'student_number', 'status', 'created_at'];
        if (!in_array($sortBy, $allowedSorts)) {
            $sortBy = 'created_at';
        }
        $sortDir = in_array(strtolower($sortDir), ['asc', 'desc']) ? $sortDir : 'desc';

        if ($search !== '') {
            $students = Student::search($search)
                ->query(fn ($query) => $query->with([
                    'user:user_id,status',
                    'branch:branch_id,name',
                    'course:course_id,branch_id,name,code',
                ])
                ->when($branchId, fn($q) => $q->where('students.branch_id', $branchId))
                ->when($courseId, fn($q) => $q->where('students.course_id', $courseId))
                ->when($status, fn($q) => $q->whereHas('user', fn($uq) => $uq->where('users.status', $status)))
                ->when($sortBy === 'status', function ($q) use ($sortDir) {
                    $q->join('users', 'students.user_id', '=', 'users.user_id')
                      ->orderBy('users.status', $sortDir);
                }, function ($q) use ($sortBy, $sortDir) {
                    $q->orderBy("students.{$sortBy}", $sortDir);
                })
                )
                ->paginate($rows)
                ->withQueryString();
        } else {
            $students = Student::query()
                ->with([
                    'user:user_id,status',
                    'branch:branch_id,name',
                    'course:course_id,branch_id,name,code',
                ])
                ->when($branchId, fn($q) => $q->where('branch_id', $branchId))
                ->when($courseId, fn($q) => $q->where('course_id', $courseId))
                ->when($status, fn($q) => $q->whereHas('user', fn($uq) => $uq->where('status', $status)))
                ->when($sortBy === 'status', function ($q) use ($sortDir) {
                    $q->join('users', 'students.user_id', '=', 'users.user_id')
                      ->select('students.*')
                      ->orderBy('users.status', $sortDir);
                }, function ($q) use ($sortBy, $sortDir) {
                    $q->orderBy($sortBy, $sortDir);
                })
                ->paginate($rows)
                ->withQueryString();
        }

        return Inertia::render('admin/users/students', [
            'students' => $students,
            'branches' => Branch::query()->orderBy('name')->get(),
            'courses' => Course::query()->with('branch')->orderBy('name')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/users/student-form', [
            'student' => null,
            'branches' => Branch::query()->orderBy('name')->get(),
            'courses' => Course::query()->with('branch')->orderBy('name')->get(),
        ]);
    }

    public function edit(Student $student)
    {
        $student->load([
            'user:user_id,status',
            'branch:branch_id,name',
            'course:course_id,branch_id,name,code',
        ]);

        return Inertia::render('admin/users/student-form', [
            'student' => $student,
            'branches' => Branch::query()->orderBy('name')->get(),
            'courses' => Course::query()->with('branch')->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {

        // VALIDATION
        $validated = $request->validate([
            'first_name'     => 'required|string|max:255',
            'middle_name'    => 'nullable|string|max:255',
            'last_name'      => 'required|string|max:255',
            'email'          => 'required|email|unique:users,email',
            'student_number' => 'required|string|max:50|unique:students,student_number',
            'year_level'     => 'required|integer|min:1|max:4',
            'branch_id'      => 'required|integer|exists:branches,branch_id',
            'course_id'      => [
                'required',
                'integer',
                Rule::exists('courses', 'course_id')->where(function ($query) use ($request) {
                    $query->where('branch_id', $request->integer('branch_id'));
                }),
            ],
        ]);

        DB::beginTransaction();

        try {
            // CREATE USER FIRST

            $password = Str::lower($validated['last_name']) . date('Y');

            $user = User::create([
                'name' => trim($validated['first_name'].' '.($validated['middle_name'] ? $validated['middle_name'].' ' : '').$validated['last_name']),
                'email' => $validated['email'],
                'password' => Hash::make($password),
                'role' => 'student',
            ]);

            // CREATE STUDENT
            $student = Student::create([
                'first_name'     => $validated['first_name'],
                'middle_name'    => $validated['middle_name'] ?? null,
                'last_name'      => $validated['last_name'],
                'email'          => $validated['email'],
                'student_number' => $validated['student_number'],
                'year_level'     => $validated['year_level'],
                'branch_id'      => $validated['branch_id'],
                'course_id'      => $validated['course_id'],
                'user_id'        => $user->user_id,
            ]);
            $this->audit('student.created', $student, ['student_number' => $student->student_number]);

            DB::commit();

            return redirect()->route('student.index')->with($this->modalFlash('Student', 'create', "Student account for {$user->name} was created successfully."));
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors([
                'error' => 'Failed to create student. ' . $e->getMessage()
            ]);
        }
    }

    public function update(Request $request, Student $student): RedirectResponse
    {
        // VALIDATION
        $validated = $request->validate([
            'first_name'     => ['required', 'string', 'max:255'],
            'middle_name'    => ['nullable', 'string', 'max:255'], 
            'last_name'      => ['required', 'string', 'max:255'],
            'user_id'        => ['required', 'exists:users,user_id'],
            'branch_id'      => ['required', 'integer', 'exists:branches,branch_id'],
            'course_id'      => [
                'required',
                'integer',
                Rule::exists('courses', 'course_id')->where(function ($query) use ($request) {
                    $query->where('branch_id', $request->integer('branch_id'));
                }),
            ],
            'year_level'     => ['required', 'integer', 'min:1', 'max:4'],
            'status'         => ['required', 'in:active,inactive'],
        ]);


        DB::beginTransaction();

        try {
            // UPDATE USER (status)
            User::where('user_id', $validated['user_id'])->update([
                'status' => $validated['status'],
                'name' => trim($validated['first_name'].' '.($validated['middle_name'] ? $validated['middle_name'].' ' : '').$validated['last_name']),
            ]);

            // UPDATE STUDENT
            $student->update([
                'first_name'     => $validated['first_name'],
                'middle_name'    => $validated['middle_name'] ?? null,
                'last_name'      => $validated['last_name'],
                'branch_id'      => $validated['branch_id'],
                'course_id'      => $validated['course_id'],
                'year_level'     => $validated['year_level'],
            ]);
            $this->audit('student.updated', $student, ['student_number' => $student->student_number]);

            DB::commit();

            return redirect()->route('student.index')->with($this->modalFlash('Student', 'update'));
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors([
                'error' => 'Failed to update student. ' . $e->getMessage(),
            ]);
        }
    }

    public function import(Request $request): RedirectResponse
    {
        return $this->runImport(
            $request,
            new StudentImport,
            StudentImport::importToDbMap(),
            'Student import',
            '/user/student',
            'student.index'
        );
    }

    public function export(Request $request)
    {
        $filters = $request->only(['search']);
        return Excel::download(new StudentExport($filters), 'students.xlsx');
    }
}

