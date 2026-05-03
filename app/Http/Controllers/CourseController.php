<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Course;
use App\Models\Department;
use App\Models\Instructor;
use App\Models\Section;
use App\Models\Student;
use App\Models\Subject;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class CourseController extends Controller
{
    public function index(Request $request)
    {
        $search = trim((string) $request->input('search', ''));
        $branchId = $request->integer('branch');
        $departmentId = $request->integer('department');

        $query = Course::with(['branch', 'department.branch'])->orderBy('name', 'asc');

        if ($search !== '') {
            $query->where(function ($inner) use ($search) {
                $inner->where('name', 'like', "%{$search}%")
                    ->orWhere('code', 'like', "%{$search}%");
            });
        }

        if ($branchId) {
            $query->where('branch_id', $branchId);
        }

        if ($departmentId) {
            $query->where('department_id', $departmentId);
        }

        return Inertia::render('admin/academic/course', [
            'courses'     => $query->paginate(10)->withQueryString(),
            'branches'    => Branch::query()
                ->with(['departments' => fn($q) => $q->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'branch_id'     => ['required', 'integer', 'exists:branches,branch_id'],
            'department_id' => ['required', 'integer', 'exists:departments,department_id'],
            'name'          => ['required', 'string', 'max:255'],
            'code'          => ['required', 'string', 'max:50', 'unique:courses,code'],
        ]);

        $course = Course::create($validated);

        return redirect()->route('course.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'create',
            'modal_title'   => 'Create successful!',
            'modal_message' => "Course {$course->name} was created successfully.",
        ]);
    }

    public function update(Request $request, Course $course): RedirectResponse
    {
        $validated = $request->validate([
            'branch_id'     => ['required', 'integer', 'exists:branches,branch_id'],
            'department_id' => ['required', 'integer', 'exists:departments,department_id'],
            'name'          => ['required', 'string', 'max:255'],
            'code'          => [
                'required',
                'string',
                'max:50',
                Rule::unique('courses', 'code')->ignore($course->getKey(), $course->getKeyName()),
            ],
        ]);

        $course->update($validated);

        return redirect()->route('course.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Update successful!',
            'modal_message' => "Course {$course->name} was updated successfully.",
        ]);
    }

    public function destroy(Course $course): RedirectResponse
    {
        $course->delete();

        return redirect()->route('course.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'delete',
            'modal_title'   => 'Delete successful!',
            'modal_message' => "Course {$course->name} was deleted successfully.",
        ]);
    }


    public function show_subjects(Request $request, string $course_code)
    {
        $course = Course::where('code', $course_code)
            ->with(['branch', 'department'])
            ->firstOrFail();

        $search = trim((string) $request->input('search', ''));
        $semester = $request->input('semester');

        $query = Subject::query()
            ->with(['course.branch', 'course.department'])
            ->where('course_id', $course->course_id)
            ->orderBy('name', 'asc');

        // SEARCH
        if ($search !== '') {
            $query->where(function ($inner) use ($search) {
                $inner->where('name', 'like', "%{$search}%")
                    ->orWhere('code', 'like', "%{$search}%");
            });
        }

        // SEMESTER FILTER
        if ($semester) {
            $query->where('semester', $semester);
        }

        return Inertia::render('admin/academic/subject', [
            'course'   => $course,
            'subjects' => $query->paginate(10)->withQueryString(),
        ]);
    }

    public function show_sections(Request $request, string $course_code, string $subject_code)
    {
        $course = Course::where('code', $course_code)
            ->with(['branch', 'department'])
            ->firstOrFail();
        $subject = Subject::where('course_id', $course->course_id)
            ->where('code', $subject_code)
            ->firstOrFail();
        $instructor = Instructor::where('branch_id', $course->branch_id)
            ->orderBy('last_name')
            ->orderBy('first_name')
            ->get();


        $search = trim((string) $request->input('search', ''));

        $query = Section::query()
            ->where('course_id', $course->course_id)
            ->where('subject_id', $subject->subject_id)
            ->with([
                'course.branch',
                'course.department',
                'subject',
                'instructor',
                'enrollments',
                'enrollments.student.course',
                'enrollments.student.branch',
            ])
            ->orderBy('code', 'asc');

        // SEARCH
        if ($search !== '') {
            $query->where(function ($inner) use ($search) {
                $inner->where('code', 'like', "%{$search}%")
                    ->orWhereHas('instructor', function ($instructorQuery) use ($search) {
                        $instructorQuery->where('first_name', 'like', "%{$search}%")
                            ->orWhere('last_name', 'like', "%{$search}%");
                    });
            });
        }

        return Inertia::render('admin/academic/section', [
            'course'      => $course,
            'subject'     => $subject,
            'sections'    => $query->paginate(12)->withQueryString(),
            'instructors' => $instructor,
            'students'    => Student::with(['course:course_id,branch_id,name,code', 'branch:branch_id,name'])->orderBy('last_name')->get(),
        ]);
    }
}
