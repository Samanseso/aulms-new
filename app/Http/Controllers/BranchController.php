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

        $query = Branch::query()
            ->with(['departments'])
            ->orderBy('name');

        if ($search !== '') {
            $query->where(function ($inner) use ($search) {
                $inner->where('name', 'like', "%{$search}%")
                      ->orWhere('address', 'like', "%{$search}%")
                      ->orWhere('contact', 'like', "%{$search}%");
            });
        }

        return Inertia::render('admin/utility/branch', [
            'branches' => $query->paginate($rows)->withQueryString(),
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
