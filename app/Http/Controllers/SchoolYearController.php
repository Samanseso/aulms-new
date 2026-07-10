<?php

namespace App\Http\Controllers;

use App\Models\SchoolYear;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class SchoolYearController extends Controller
{
    public function index(Request $request)
    {
        $search = trim((string) $request->input('search', ''));
        $rows = min(max((int) $request->input('rows', 10), 1), 100);

        $query = SchoolYear::query()
            ->with(['academicTerms.termsCalendar'])
            ->orderBy('created_at', 'desc');

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('start_year', 'like', "%{$search}%")
                  ->orWhere('end_year', 'like', "%{$search}%");
            });
        }

        return Inertia::render('admin/academic/school-years', [
            'schoolYears' => $query->paginate($rows)->withQueryString(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/academic/school-year-form', [
            'schoolYear' => null,
        ]);
    }

    public function edit(SchoolYear $schoolYear)
    {
        return Inertia::render('admin/academic/school-year-form', [
            'schoolYear' => $schoolYear,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'start_year' => ['required', 'integer', 'min:1900', 'max:9999'],
            'end_year' => ['required', 'integer', 'min:1900', 'max:9999', 'gte:start_year'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $schoolYear = SchoolYear::create([
            'start_year' => (int) $validated['start_year'],
            'end_year' => (int) $validated['end_year'],
            'is_active' => (bool) ($validated['is_active'] ?? false),
        ]);

        return redirect()->route('school-year.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'create',
            'modal_title'   => 'Create successful!',
            'modal_message' => "School year {$schoolYear->start_year}-{$schoolYear->end_year} was created successfully.",
        ]);
    }

    public function show(SchoolYear $schoolYear)
    {
        return response()->json($schoolYear);
    }

    public function update(Request $request, SchoolYear $schoolYear): RedirectResponse
    {
        $validated = $request->validate([
            'start_year' => ['required', 'integer', 'min:1900', 'max:9999'],
            'end_year' => ['required', 'integer', 'min:1900', 'max:9999', 'gte:start_year'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $schoolYear->update([
            'start_year' => (int) $validated['start_year'],
            'end_year' => (int) $validated['end_year'],
            'is_active' => (bool) ($validated['is_active'] ?? $schoolYear->is_active),
        ]);

        return redirect()->route('school-year.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Update successful!',
            'modal_message' => "School year {$schoolYear->start_year}-{$schoolYear->end_year} was updated successfully.",
        ]);
    }

    public function destroy(SchoolYear $schoolYear): RedirectResponse
    {
        $schoolYear->delete();

        return back()->with([
            'modal_status'  => 'success',
            'modal_action'  => 'delete',
            'modal_title'   => 'Delete successful!',
            'modal_message' => "School year {$schoolYear->start_year}-{$schoolYear->end_year} was deleted successfully.",
        ]);
    }
}
