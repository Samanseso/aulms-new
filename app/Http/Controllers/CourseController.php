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
use App\Http\Controllers\Concerns\HandlesImports;
use App\Imports\CourseImport;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CourseController extends Controller
{
    use HandlesImports;

    public function index(Request $request)
    {
        $search = trim((string) $request->input('search', ''));
        $branchId = $request->integer('branch_id') ?: $request->integer('branch');
        $departmentId = $request->integer('department_id') ?: $request->integer('department');

        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');

        $allowedSorts = ['name', 'code', 'created_at'];
        if (!in_array($sortBy, $allowedSorts)) {
            $sortBy = 'created_at';
        }
        $sortDir = in_array(strtolower($sortDir), ['asc', 'desc']) ? $sortDir : 'desc';

        if ($search !== '') {
            $query = Course::search($search)
                ->query(fn ($q) => $q->with(['branch', 'department.branch'])
                    ->when($branchId, fn($q2) => $q2->where('courses.branch_id', $branchId))
                    ->when($departmentId, fn($q2) => $q2->where('courses.department_id', $departmentId))
                    ->orderBy("courses.{$sortBy}", $sortDir)
                );
        } else {
            $query = Course::with(['branch', 'department.branch'])
                ->when($branchId, fn($q2) => $q2->where('branch_id', $branchId))
                ->when($departmentId, fn($q2) => $q2->where('department_id', $departmentId))
                ->orderBy($sortBy, $sortDir);
        }

        $rows = min(max((int) $request->input('rows', 10), 1), 100);

        return Inertia::render('admin/academic/course', [
            'courses'     => $query->paginate($rows)->withQueryString(),
            'branches'    => Branch::query()
                ->with(['departments' => fn($q) => $q->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/academic/course-form', [
            'course' => null,
            'branches' => Branch::query()
                ->with(['departments' => fn($q) => $q->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
        ]);
    }

    public function edit(Course $course)
    {
        $course->load(['branch', 'department']);

        return Inertia::render('admin/academic/course-form', [
            'course' => $course,
            'branches' => Branch::query()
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

        return redirect()->route('course.index')->with($this->modalFlash('Course', 'create', "Course {$course->name} was created successfully."));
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

        return redirect()->route('course.index')->with($this->modalFlash('Course', 'update', "Course {$course->name} was updated successfully."));
    }

    public function destroy(Course $course): RedirectResponse
    {
        $course->delete();

        return redirect()->route('course.index')->with($this->modalFlash('Course', 'delete', "Course {$course->name} was deleted successfully."));
    }




    public function import(Request $request): RedirectResponse
    {
        return $this->runImport(
            $request,
            new CourseImport,
            CourseImport::importToDbMap(),
            'Course import',
            '/academic/course',
            'course.index'
        );
    }

    public function export(Request $request)
    {
        $filters = $request->only(['search', 'branch_id', 'department_id']);
        return Excel::download(new \App\Exports\CourseExport($filters), 'courses.xlsx');
    }
}

