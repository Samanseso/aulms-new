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
use App\Http\Controllers\Concerns\HandlesImports;
use Inertia\Inertia;
use App\Imports\SubjectImport;
use App\Exports\SubjectExport;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class SubjectController extends Controller
{
    use HandlesImports;

    public function index(Request $request)
    {
        $search = trim((string) $request->input('search', ''));
        $branchId = $request->integer('branch_id');
        $departmentId = $request->integer('department_id');
        $courseId = $request->integer('course_id');
        $semester = $request->input('semester');

        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');

        $allowedSorts = ['name', 'code', 'units', 'semester', 'created_at'];
        if (!in_array($sortBy, $allowedSorts)) {
            $sortBy = 'created_at';
        }
        $sortDir = in_array(strtolower($sortDir), ['asc', 'desc']) ? $sortDir : 'desc';

        if ($search !== '') {
            $query = Subject::search($search)
                ->query(fn ($q) => $q->with(['course.branch', 'course.department'])
                ->when($branchId || $departmentId || $courseId, function ($courseQuery) use ($branchId, $departmentId, $courseId) {
                    $courseQuery->whereHas('course', function ($inner) use ($branchId, $departmentId, $courseId) {
                        if ($branchId) {
                            $inner->where('courses.branch_id', $branchId);
                        }
                        if ($departmentId) {
                            $inner->where('courses.department_id', $departmentId);
                        }
                        if ($courseId) {
                            $inner->where('courses.course_id', $courseId);
                        }
                    });
                })
                ->when($semester, fn($q2) => $q2->where('subjects.semester', $semester))
                ->orderBy("subjects.{$sortBy}", $sortDir)
                );
        } else {
            $query = Subject::query()
                ->with(['course.branch', 'course.department'])
                ->when($branchId || $departmentId || $courseId, function ($courseQuery) use ($branchId, $departmentId, $courseId) {
                    $courseQuery->whereHas('course', function ($inner) use ($branchId, $departmentId, $courseId) {
                        if ($branchId) {
                            $inner->where('branch_id', $branchId);
                        }
                        if ($departmentId) {
                            $inner->where('department_id', $departmentId);
                        }
                        if ($courseId) {
                            $inner->where('course_id', $courseId);
                        }
                    });
                })
                ->when($semester, fn($q2) => $q2->where('semester', $semester))
                ->orderBy($sortBy, $sortDir);
        }

        $rows = min(max((int) $request->input('rows', 10), 1), 100);

        return Inertia::render('admin/academic/subject', [
            'subjects' => $query->paginate($rows)->withQueryString(),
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

    public function create(Request $request)
    {
        $courseId = $request->integer('course_id');

        return Inertia::render('admin/academic/subject-form', [
            'subject' => null,
            'selectedCourse' => $courseId
                ? Course::with(['branch', 'department'])->find($courseId)
                : null,
            'branches' => Branch::query()
                ->with(['departments' => fn($departmentQuery) => $departmentQuery->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
            'courses' => Course::with(['branch', 'department'])->orderBy('name')->get(),
        ]);
    }

    public function edit(Subject $subject)
    {
        $subject->load(['course.branch', 'course.department']);

        return Inertia::render('admin/academic/subject-form', [
            'subject' => $subject,
            'selectedCourse' => $subject->course,
            'branches' => Branch::query()
                ->with(['departments' => fn($departmentQuery) => $departmentQuery->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
            'courses' => Course::with(['branch', 'department'])->orderBy('name')->get(),
            'semester' => $subject->semester,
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

        $subject = Subject::create($validated);

        return redirect()->route('subject.index')->with($this->modalFlash('Subject', 'create', 'Subject was created successfully.', 'Subject created'));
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

        return redirect()->route('subject.index')->with($this->modalFlash('Subject', 'update', 'Subject ' . $subject->code . ' was updated successfully.', 'Subject updated'));
    }

    public function destroy(Subject $subject): RedirectResponse
    {
        // If you need to check dependencies (enrollments, schedules), add checks here.
        $subject->delete();

        return back()->with($this->modalFlash('Subject', 'delete', 'Subject was deleted successfully.', 'Subject deleted'));
    }

    public function import(Request $request): RedirectResponse
    {
        return $this->runImport(
            $request,
            new SubjectImport,
            SubjectImport::importToDbMap(),
            'Subject import',
            '/academic/subject',
            'subject.index'
        );
    }

    public function export(Request $request)
    {
        $filters = $request->only(['search', 'branch_id', 'department_id', 'course_id', 'semester']);
        return Excel::download(new SubjectExport($filters), 'subjects.xlsx');
    }
}

