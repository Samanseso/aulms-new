<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class BranchController extends Controller
{
    public function index(Request $request)
    {
        $search = trim((string) $request->input('search', ''));
        $rows = min(max((int) $request->input('rows', 10), 1), 100);

        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');

        $allowedSorts = ['name', 'address', 'contact', 'created_at'];
        if (!in_array($sortBy, $allowedSorts)) {
            $sortBy = 'created_at';
        }
        $sortDir = in_array(strtolower($sortDir), ['asc', 'desc']) ? $sortDir : 'desc';

        if ($search !== '') {
            $query = Branch::search($search)
                ->query(fn ($q) => $q->with(['departments'])
                    ->orderBy("branches.{$sortBy}", $sortDir)
                );
        } else {
            $query = Branch::query()
                ->with(['departments'])
                ->orderBy($sortBy, $sortDir);
        }

        return Inertia::render('admin/utility/branch', [
            'branches' => $query->paginate($rows)->withQueryString(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/utility/branch-form', [
            'branch' => null,
        ]);
    }

    public function edit(Branch $branch)
    {
        return Inertia::render('admin/utility/branch-form', [
            'branch' => $branch,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name'    => ['required', 'string', 'max:255', 'unique:branches,name'],
            'address' => ['nullable', 'string', 'max:1000'],
            'contact' => ['nullable', 'string', 'max:255'],
        ]);

        $branch = Branch::create($validated);

        return redirect()->route('branch.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'create',
            'modal_title'   => 'Create successful!',
            'modal_message' => "Branch {$branch->name} was created successfully.",
        ]);
    }

    public function update(Request $request, Branch $branch): RedirectResponse
    {
        $validated = $request->validate([
            'name'    => [
                'required',
                'string',
                'max:255',
                Rule::unique('branches', 'name')->ignore($branch->getKey(), $branch->getKeyName()),
            ],
            'address' => ['nullable', 'string', 'max:1000'],
            'contact' => ['nullable', 'string', 'max:255'],
        ]);

        $branch->update($validated);

        return redirect()->route('branch.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Update successful!',
            'modal_message' => "Branch {$branch->name} was updated successfully.",
        ]);
    }

    public function destroy(Branch $branch): RedirectResponse
    {
        $counts = [
            'department(s)' => $branch->departments()->count(),
            'course(s)'     => $branch->courses()->count(),
        ];

        $dependencies = collect($counts)
            ->filter(fn ($count) => $count > 0)
            ->map(fn ($count, $label) => "{$count} {$label}")
            ->values()
            ->all();

        if ($dependencies !== []) {
            return back()->with([
                'modal_status'  => 'error',
                'modal_action'  => 'delete',
                'modal_title'   => 'Branch in use',
                'modal_message' => 'Cannot delete this branch because it still has related records: ' . implode(', ', $dependencies) . '.',
            ]);
        }

        $branch->delete();

        return redirect()->route('branch.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'delete',
            'modal_title'   => 'Delete successful!',
            'modal_message' => "Branch {$branch->name} was deleted successfully.",
        ]);
    }
}
