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

class SectionController extends Controller
{
    public function index(Request $request): \Inertia\Response
    {
        $search = trim((string) $request->input('search', ''));
        $branchId = $request->integer('branch_id');
        $departmentId = $request->integer('department_id');
        $courseId = $request->integer('course_id');
        $subjectId = $request->integer('subject_id');
        $instructorId = $request->integer('instructor_id');

        $query = Section::query()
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

        if ($search !== '') {
            $query->where(function ($inner) use ($search) {
                $inner->where('code', 'like', "%{$search}%")
                    ->orWhereHas('subject', function ($subjectQuery) use ($search) {
                        $subjectQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('code', 'like', "%{$search}%");
                    })
                    ->orWhereHas('course', function ($courseQuery) use ($search) {
                        $courseQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('code', 'like', "%{$search}%");
                    })
                    ->orWhereHas('instructor', function ($instructorQuery) use ($search) {
                        $instructorQuery->where('first_name', 'like', "%{$search}%")
                            ->orWhere('last_name', 'like', "%{$search}%");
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

        if ($subjectId) {
            $query->where('subject_id', $subjectId);
        }

        if ($instructorId) {
            $query->where('instructor_id', $instructorId);
        }

        $selectedCourse = $courseId
            ? Course::with(['branch', 'department'])->find($courseId)
            : null;

        $selectedSubject = $subjectId
            ? Subject::with(['course.branch', 'course.department'])->find($subjectId)
            : null;

        $subjectsQuery = Subject::query()
            ->with(['course.branch', 'course.department'])
            ->orderBy('name', 'asc');

        if ($courseId) {
            $subjectsQuery->where('course_id', $courseId);
        } elseif ($branchId || $departmentId) {
            $subjectsQuery->whereHas('course', function ($courseQuery) use ($branchId, $departmentId) {
                if ($branchId) {
                    $courseQuery->where('branch_id', $branchId);
                }

                if ($departmentId) {
                    $courseQuery->where('department_id', $departmentId);
                }
            });
        }

        $instructorsQuery = Instructor::query()
            ->orderBy('last_name')
            ->orderBy('first_name');

        if ($selectedCourse) {
            $instructorsQuery->where('branch_id', $selectedCourse->branch_id);
        } elseif ($branchId) {
            $instructorsQuery->where('branch_id', $branchId);
        }

        return Inertia::render('admin/academic/section', [
            'sections' => $query->paginate(12)->withQueryString(),
            'branches' => Branch::query()
                ->with(['departments' => fn($departmentQuery) => $departmentQuery->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
            'courses' => Course::with(['branch', 'department'])->orderBy('name')->get(),
            'subjects' => $subjectsQuery->get(),
            'instructors' => $instructorsQuery->get(),
            'selectedCourse' => $selectedCourse,
            'selectedSubject' => $selectedSubject,
            'students' => Student::with(['course:course_id,branch_id,name,code', 'branch:branch_id,name'])->orderBy('last_name')->get(),
        ]);
    }


    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'course_id'         => ['required', 'integer', 'exists:courses,course_id'],
            'subject_id'        => ['required', 'integer', 'exists:subjects,subject_id'],
            'instructor_id'     => ['nullable', 'integer', 'exists:instructors,instructor_id'],
            'code'              => ['required', 'string', 'max:100'],
            'schedule'          => ['nullable', 'string', 'max:255'],
            'meeting_url'       => ['nullable', 'url', 'max:255'],
            'meeting_starts_at' => ['nullable', 'string'],
            'meeting_ends_at'   => ['nullable', 'string'],
        ]);

        Section::create($validated);

        return back()->with([
            'modal_status'  => 'success',
            'modal_action'  => 'create',
            'modal_title'   => 'Section created',
            'modal_message' => 'Section was created successfully.',
        ]);
    }

    public function show($code)
    {
        // Get sections for this course and subject with their subject loads for semester info
        $section = Section::where('code', $code)
            ->with(['instructor', 'subject', 'enrollments', 'enrollments.student', 'enrollments.student.course:course_id,code'])
            ->firstOrFail();

        return Inertia::render('admin/academic/section-details', [
            'section' => $section,
            'instructors' => Instructor::all(),
            'students' => Student::all(),
        ]);
    }

    public function update(Request $request, int $section_id): RedirectResponse
    {
        $section = Section::findOrFail($section_id);

        $validated = $request->validate([
            'instructor_id'     => ['nullable', 'integer', 'exists:instructors,instructor_id'],
            'code'              => ['required', 'string', 'max:100'],
            'schedule'          => ['nullable', 'string', 'max:255'],
            'meeting_url'       => ['nullable', 'url', 'max:255'],
            'meeting_starts_at' => ['nullable', 'string'],
            'meeting_ends_at'   => ['nullable', 'string'],
        ]);

        $section->update($validated);

        return redirect(route('section.show', $section->code))->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Section updated',
            'modal_message' => 'Section was updated successfully.',
        ]);
    }

    public function update_meeting(Request $request, int $section_id): RedirectResponse
    {
        $section = Section::findOrFail($section_id);
        $user = $request->user();

        if ($user?->hasRole('instructor')) {
            $instructor = $user->resolvedInstructorProfile();

            abort_unless(
                $instructor && (int) $section->instructor_id === (int) $instructor->instructor_id,
                403
            );
        }

        $validated = $request->validate([
            'meeting_url' => ['nullable', 'url', 'max:255']
        ]);

        $section->update($validated);

        return back()->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Meeting created',
            'modal_message' => 'Meeting was created successfully.',
        ]);
    }


    public function roster($course_id, $subject_id, $section_id): \Inertia\Response
    {
        $course  = Course::findOrFail($course_id);
        $subject = Subject::findOrFail($subject_id);
        $section = Section::with(['enrollments.student.course', 'enrollments.student.branch', 'instructor'])->findOrFail($section_id);
        $students = Student::with(['course:course_id,branch_id,name,code', 'branch:branch_id,name'])->orderBy('last_name')->get();

        return Inertia::render('admin/academic/manage-roster', [
            'course'   => $course,
            'subject'  => $subject,
            'section'  => $section,
            'students' => $students,
        ]);
    }
}
