<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Subject;
use App\Models\Course;
use App\Models\Department;
use App\Models\Instructor;
use App\Models\SchoolYear;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class SubjectController extends Controller
{
    public function index(Request $request)
    {
        $search = trim((string) $request->input('search', ''));
        $branchId = $request->integer('branch_id');
        $departmentId = $request->integer('department_id');
        $courseId = $request->integer('course_id');
        $semester = $request->input('semester');

        $query = Subject::query()
            ->with(['course.branch', 'course.department'])
            ->orderBy('name', 'asc');

        if ($search !== '') {
            $query->where(function ($inner) use ($search) {
                $inner->where('name', 'like', "%{$search}%")
                    ->orWhere('code', 'like', "%{$search}%")
                    ->orWhereHas('course', function ($courseQuery) use ($search) {
                        $courseQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('code', 'like', "%{$search}%");
                    });
            });
        }

        if ($branchId || $departmentId || $courseId) {
            $query->whereHas('course', function ($courseQuery) use ($branchId, $departmentId, $courseId) {
                if ($branchId) {
                    $courseQuery->where('branch_id', $branchId);
                }

                if ($departmentId) {
                    $courseQuery->where('department_id', $departmentId);
                }

                if ($courseId) {
                    $courseQuery->where('course_id', $courseId);
                }
            });
        }

        if ($semester) {
            $query->where('semester', $semester);
        }

        return Inertia::render('admin/academic/subject', [
            'subjects' => $query->paginate(10)->withQueryString(),
            'branches' => Branch::query()
                ->with(['departments' => fn($departmentQuery) => $departmentQuery->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
            'courses' => Course::with(['branch', 'department'])->orderBy('name')->get(),
            'selectedCourse' => $courseId
                ? Course::with(['branch', 'department'])->find($courseId)
                : null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'course_id'     => ['required', 'integer', 'exists:courses,course_id'],
            'name'          => ['required', 'string', 'max:200'],
            'code'          => ['nullable', 'string', 'max:100'],
            'semester'      => ['required', 'string', Rule::in(['1', '2', 'Summer'])],
            'units'         => ['nullable', 'numeric', 'min:0', 'max:99.9'],
        ]);

        Subject::create($validated);

        return back()->with([
            'modal_status'  => 'success',
            'modal_action'  => 'create',
            'modal_title'   => 'Subject created',
            'modal_message' => 'Subject was created successfully.',
        ]);
    }

    public function show(Subject $subject)
    {
        return response()->json($subject->load(['course', 'instructor']));
    }

    public function update(Request $request, Subject $subject): RedirectResponse
    {
        $validated = $request->validate([
            'course_id'     => ['required', 'integer', 'exists:courses,course_id'],
            'instructor_id' => ['nullable', 'integer', 'exists:instructors,instructor_id'],
            'name'          => ['required', 'string', 'max:200'],
            'code'          => ['nullable', 'string', 'max:100'],
            'semester'      => ['required', 'string', Rule::in(['1', '2', 'Summer'])],
            'units'         => ['nullable', 'numeric', 'min:0', 'max:99.9'],
        ]);

        $subject->update($validated);

        return back()->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Subject updated',
            'modal_message' => 'Subject was updated successfully.',
        ]);
    }

    public function destroy(Subject $subject): RedirectResponse
    {
        // If you need to check dependencies (enrollments, schedules), add checks here.
        $subject->delete();

        return back()->with([
            'modal_status'  => 'success',
            'modal_action'  => 'delete',
            'modal_title'   => 'Subject deleted',
            'modal_message' => 'Subject was deleted successfully.',
        ]);
    }
}
