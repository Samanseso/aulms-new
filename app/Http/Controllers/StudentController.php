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

class StudentController extends Controller
{
    public function index(Request $request)
    {
        $rows = min(max((int) $request->input('rows', 10), 1), 100);
        $search = trim((string) $request->input('search', ''));

        $students = Student::query()
            ->with([
                'user:user_id,status',
                'branch:branch_id,name',
                'course:course_id,branch_id,name,code',
            ])
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($inner) use ($search) {
                    $inner
                        ->where('first_name', 'like', "%{$search}%")
                        ->orWhere('middle_name', 'like', "%{$search}%")
                        ->orWhere('last_name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('student_number', 'like', "%{$search}%")
                        ->orWhereHas('branch', function ($branchQuery) use ($search) {
                            $branchQuery->where('name', 'like', "%{$search}%");
                        })
                        ->orWhereHas('course', function ($courseQuery) use ($search) {
                            $courseQuery
                                ->where('name', 'like', "%{$search}%")
                                ->orWhere('code', 'like', "%{$search}%");
                        });
                });
            })
            ->orderBy('last_name')
            ->orderBy('first_name')
            ->paginate($rows)
            ->withQueryString();

        return Inertia::render('admin/users/students', [
            'students' => $students,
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
            Student::create([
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

            DB::commit();

            return redirect()->route('student.index')->with([
                'modal_status' => 'success',
                'modal_action' => 'create',
                'modal_title' => 'Create successful!',
                'modal_message' => "Student account for {$user->name} was created successfully.",
            ]);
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

            DB::commit();

            return back()->with([
                'modal_status'  => 'success',
                'modal_action'  => 'update',
                'modal_title'   => 'Update successful!',
                'modal_message' => 'Student was updated successfully.',
            ]);
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors([
                'error' => 'Failed to update student. ' . $e->getMessage(),
            ]);
        }
    }
}
