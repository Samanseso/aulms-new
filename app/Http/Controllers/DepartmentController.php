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

        $query = Department::with(['branch', 'courses'])->orderBy('name', 'asc');

        if ($search !== '') {
            $query->where(function ($inner) use ($search) {
                $inner->where('name', 'like', "%{$search}%")
                      ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($branchId) {
            $query->where('branch_id', $branchId);
        }

        return Inertia::render('admin/utility/department', [
            'departments' => $query->paginate($rows)->withQueryString(),
            'branches'    => Branch::query()->orderBy('name')->get(),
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
