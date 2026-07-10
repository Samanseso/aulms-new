<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Department;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class DepartmentController extends Controller
{
    public function index(Request $request)
    {
        $search = trim((string) $request->input('search', ''));
        $branchId = $request->integer('branch_id');
        $rows = min(max((int) $request->input('rows', 10), 1), 100);

        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');

        $allowedSorts = ['name', 'description', 'created_at'];
        if (!in_array($sortBy, $allowedSorts)) {
            $sortBy = 'created_at';
        }
        $sortDir = in_array(strtolower($sortDir), ['asc', 'desc']) ? $sortDir : 'desc';

        if ($search !== '') {
            $query = Department::search($search)
                ->query(fn ($q) => $q->with(['branch', 'courses'])
                    ->when($branchId, fn($q2) => $q2->where('departments.branch_id', $branchId))
                    ->orderBy("departments.{$sortBy}", $sortDir)
                );
        } else {
            $query = Department::with(['branch', 'courses'])
                ->when($branchId, fn($q2) => $q2->where('branch_id', $branchId))
                ->orderBy($sortBy, $sortDir);
        }

        return Inertia::render('admin/utility/department', [
            'departments' => $query->paginate($rows)->withQueryString(),
            'branches'    => Branch::query()->orderBy('name')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/utility/department-form', [
            'department' => null,
            'branches' => Branch::query()->orderBy('name')->get(),
        ]);
    }

    public function edit(Department $department)
    {
        $department->load('branch');

        return Inertia::render('admin/utility/department-form', [
            'department' => $department,
            'branches' => Branch::query()->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'branch_id'   => ['required', 'integer', 'exists:branches,branch_id'],
            'name'        => ['required', 'string', 'max:255', 'unique:departments,name'],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);

        $department = Department::create($validated);

        return redirect()->route('department.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'create',
            'modal_title'   => 'Create successful!',
            'modal_message' => "Department {$department->name} was created successfully.",
        ]);
    }

    public function update(Request $request, Department $department): RedirectResponse
    {
        $validated = $request->validate([
            'branch_id'   => ['required', 'integer', 'exists:branches,branch_id'],
            'name'        => [
                'required',
                'string',
                'max:255',
                Rule::unique('departments', 'name')->ignore($department->getKey(), $department->getKeyName()),
            ],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);

        $department->update($validated);

        return redirect()->route('department.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Update successful!',
            'modal_message' => "Department {$department->name} was updated successfully.",
        ]);
    }

    public function destroy(Department $department): RedirectResponse
    {
        $department->delete();

        return redirect()->route('department.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'delete',
            'modal_title'   => 'Delete successful!',
            'modal_message' => "Department {$department->name} was deleted successfully.",
        ]);
    }
}
