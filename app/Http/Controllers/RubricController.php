<?php

namespace App\Http\Controllers;

use App\Models\Rubric;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class RubricController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('instructor/rubrics');
    }

    public function apiIndex(Request $request): JsonResponse
    {
        $instructor = $this->instructorFor($request);

        $rubrics = Rubric::query()
            ->with('criteria.ratings')
            ->where('instructor_id', $instructor->instructor_id)
            ->orWhere('is_public', true)
            ->orderBy('title')
            ->get();

        return response()->json(['data' => $rubrics]);
    }

    public function apiStore(Request $request): JsonResponse
    {
        $instructor = $this->instructorFor($request);

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'is_public' => ['boolean'],
            'criteria' => ['required', 'array', 'min:1'],
            'criteria.*.title' => ['required', 'string', 'max:255'],
            'criteria.*.description' => ['nullable', 'string'],
            'criteria.*.weight' => ['required', 'numeric', 'min:0'],
            'criteria.*.sort_order' => ['nullable', 'integer', 'min:1'],
            'criteria.*.ratings' => ['required', 'array', 'min:1'],
            'criteria.*.ratings.*.label' => ['required', 'string', 'max:255'],
            'criteria.*.ratings.*.score' => ['required', 'integer', 'min:0'],
            'criteria.*.ratings.*.description' => ['nullable', 'string'],
            'criteria.*.ratings.*.sort_order' => ['nullable', 'integer', 'min:1'],
        ]);

        $totalWeight = collect($validated['criteria'])->sum(fn ($criterion) => (float) $criterion['weight']);
        abort_unless(round($totalWeight, 2) === 100.0, 422, 'The total criterion percentage must equal 100%.');

        $rubric = DB::transaction(function () use ($validated, $instructor) {
            $rubric = Rubric::create([
                'instructor_id' => $instructor->instructor_id,
                'title' => $validated['title'],
                'description' => $validated['description'] ?? null,
                'is_public' => (bool) ($validated['is_public'] ?? false),
            ]);

            foreach ($validated['criteria'] as $criterionIndex => $criterionData) {
                $criterion = $rubric->criteria()->create([
                    'title' => $criterionData['title'],
                    'description' => $criterionData['description'] ?? null,
                    'weight' => $criterionData['weight'],
                    'sort_order' => $criterionData['sort_order'] ?? $criterionIndex + 1,
                ]);

                foreach ($criterionData['ratings'] as $ratingIndex => $ratingData) {
                    $criterion->ratings()->create([
                        'label' => $ratingData['label'],
                        'score' => $ratingData['score'],
                        'description' => $ratingData['description'] ?? null,
                        'sort_order' => $ratingData['sort_order'] ?? $ratingIndex + 1,
                    ]);
                }
            }

            return $rubric->load('criteria.ratings');
        });

        return response()->json(['data' => $rubric], 201);
    }

    public function apiUpdate(Request $request, Rubric $rubric): JsonResponse
    {
        $instructor = $this->instructorFor($request);
        abort_unless((int) $rubric->instructor_id === (int) $instructor->instructor_id, 403);

        $validated = $request->validate([
            'is_public' => ['required', 'boolean'],
        ]);

        $rubric->update($validated);

        return response()->json(['data' => $rubric->fresh('criteria.ratings')]);
    }

    private function instructorFor(Request $request)
    {
        $instructor = $request->user()->resolvedInstructorProfile();

        abort_unless($instructor, 403);

        return $instructor;
    }
}
