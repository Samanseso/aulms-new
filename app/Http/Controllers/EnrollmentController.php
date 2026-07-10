<?php

namespace App\Http\Controllers;

use App\Models\Enrollment;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class EnrollmentController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'section_id'    => ['required', 'integer', 'exists:sections,section_id'],
            'student_ids'   => ['required', 'array', 'min:1'],
            'student_ids.*' => ['integer', 'exists:students,student_id'],
        ]);

        $user = $request->user();
        if ($user?->hasRole('instructor')) {
            $instructor = $user->resolvedInstructorProfile();
            $section = \App\Models\Section::findOrFail($validated['section_id']);
            abort_unless(
                $instructor && (int) $section->instructor_id === (int) $instructor->instructor_id,
                403
            );
        }

        $existing = Enrollment::where('section_id', $validated['section_id'])
            ->whereIn('student_id', $validated['student_ids'])
            ->pluck('student_id')
            ->toArray();

        $toEnroll = array_filter(
            $validated['student_ids'],
            fn($id) => !in_array($id, $existing)
        );

        foreach ($toEnroll as $studentId) {
            Enrollment::create([
                'section_id'  => $validated['section_id'],
                'student_id'  => $studentId,
                'status'      => 'enrolled',
                'enrolled_at' => now()->toDateString(),
            ]);
        }

        return back()->with($this->modalFlash('Enrollment', 'create', count($toEnroll) . ' student(s) enrolled successfully.', 'Students enrolled'));
    }

    public function destroy(Enrollment $enrollment)
    {
        $user = request()->user();
        if ($user?->hasRole('instructor')) {
            $instructor = $user->resolvedInstructorProfile();
            abort_unless(
                $instructor && (int) $enrollment->section?->instructor_id === (int) $instructor->instructor_id,
                403
            );
        }

        $enrollment->delete();

        return back()->with($this->modalFlash('Enrollment', 'delete', 'Student was removed from the section.', 'Student removed'));
    }

    public function bulk_delete(Request $request) {
         $validated = $request->validate([
            'enrollment_ids' => ['required', 'array', 'min:1'],
            'enrollment_ids.*' => ['integer', 'exists:enrollments,enrollment_id'],
        ]);

        $user = $request->user();
        if ($user?->hasRole('instructor')) {
            $instructor = $user->resolvedInstructorProfile();
            $sectionIds = Enrollment::whereIn('enrollment_id', $validated['enrollment_ids'])
                ->pluck('section_id')
                ->unique();
            
            foreach ($sectionIds as $sectionId) {
                $section = \App\Models\Section::find($sectionId);
                abort_unless(
                    $section && $instructor && (int) $section->instructor_id === (int) $instructor->instructor_id,
                    403
                );
            }
        }

        Enrollment::destroy($validated['enrollment_ids']);

        return back()->with($this->modalFlash('Enrollment', 'delete', 'Selected students were removed from the section.', 'Students removed'));
    }
}
