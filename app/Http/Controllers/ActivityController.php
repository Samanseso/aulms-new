<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\ActivitySubmission;
use App\Models\Section;
use App\Models\Student;
use App\Support\LmsNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ActivityController extends Controller
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
    private const TERM_ORDER_SQL = "CASE term WHEN 'Preliminaries' THEN 1 WHEN 'Midterm' THEN 2 WHEN 'Semi-finals' THEN 3 WHEN 'Finals' THEN 4 ELSE 5 END";

    public function index(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/activities', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'sections' => $this->sectionsFor($instructor->instructor_id),
            'activities' => $section->activities()
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('activity_no')
                ->orderBy('created_at')
                ->get(),
        ]);
    }

    public function create(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/activity-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'activity' => null,
        ]);
    }

    public function edit(Request $request, Section $section, Activity $activity): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureActivityBelongsToInstructor($activity, $instructor->instructor_id);
        abort_unless((int) $activity->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/activity-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'activity' => $activity,
        ]);
    }

    public function show(Request $request, Section $section, Activity $activity): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureActivityBelongsToInstructor($activity, $instructor->instructor_id);
        abort_unless((int) $activity->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course', 'enrollments.student']);
        $activity->load([
            'submissions' => fn ($query) => $query
                ->with(['essay', 'files'])
                ->where('is_latest', true)
                ->orderByDesc('submitted_at')
                ->orderByDesc('id'),
        ]);

        return Inertia::render('instructor/activity-detail', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'activity' => $activity,
            'students' => $section->enrollments->pluck('student')->filter()->values(),
            'submissions' => $activity->submissions,
        ]);
    }

    public function store(Request $request, LmsNotificationService $notifications): RedirectResponse
    {
        $validated = $request->validate($this->rules());

        $instructor = $this->instructorFor($request);
        $section = Section::findOrFail($validated['section_id']);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $activity = Activity::create([
            ...$validated,
            'instructor_id' => $instructor->instructor_id,
        ]);
        $this->audit('activity.created', $activity, ['title' => $activity->title]);

        if ($activity->status === 'published') {
            $notifications->createForSectionStudents(
                $section,
                'activity.published',
                "New Activity: {$activity->title}",
                "A new activity has been posted in {$section->code}.",
                "/lms/classes/{$section->section_id}/activities"
            );
        }

        return redirect()->route('instructor.classes.activity', ["section" => $section->section_id])->with($this->modalFlash('Activity', 'create', "Activity {$activity->title} was created successfully."));
    }

    public function update(Request $request, Activity $activity): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureActivityBelongsToInstructor($activity, $instructor->instructor_id);

        $activity->update($request->validate($this->rules(false)));
        $this->audit('activity.updated', $activity, ['title' => $activity->title]);

        return redirect()->route('instructor.classes.activity', ["section" => $activity->section_id])->with($this->modalFlash('Activity', 'update', "Activity {$activity->title} was updated successfully."));
    }

    public function destroy(Request $request, Activity $activity): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureActivityBelongsToInstructor($activity, $instructor->instructor_id);

        $activityTitle = $activity->title;
        $activity->delete();
        $this->audit('activity.deleted', $activity, ['title' => $activityTitle]);

        return back()->with($this->modalFlash('Activity', 'delete', "Activity {$activityTitle} was deleted successfully."));
    }

    public function copy(Request $request, Activity $activity): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureActivityBelongsToInstructor($activity, $instructor->instructor_id);

        $validated = $request->validate([
            'section_ids' => ['required', 'array', 'min:1'],
            'section_ids.*' => ['integer', 'exists:sections,section_id'],
        ]);

        $sections = Section::query()
            ->whereIn('section_id', $validated['section_ids'])
            ->where('instructor_id', $instructor->instructor_id)
            ->get();

        foreach ($sections as $section) {
            $copy = $activity->replicate();
            $copy->section_id = $section->section_id;
            $copy->subject_id = $section->subject_id ?? $activity->subject_id;
            $copy->instructor_id = $instructor->instructor_id;
            $copy->save();
        }

        return back()->with($this->modalFlash('Activity', 'copy', "Activity {$activity->title} was copied to {$sections->count()} section(s) successfully."));
    }

    public function postGrades(Request $request, Activity $activity, LmsNotificationService $notifications): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureActivityBelongsToInstructor($activity, $instructor->instructor_id);

        $validated = $request->validate([
            'grades' => ['required', 'array'],
            'grades.*.student_id' => ['required', 'integer', 'exists:students,student_id'],
            'grades.*.score' => ['nullable', 'numeric', 'min:0'],
            'grades.*.feedback' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($activity, $validated) {
            foreach ($validated['grades'] as $grade) {
                $score = $grade['score'] ?? null;
                $feedback = $grade['feedback'] ?? null;
                $hasGrade = $score !== null || filled($feedback);

                $submission = ActivitySubmission::query()
                    ->where('activity_id', $activity->activity_id)
                    ->where('student_id', $grade['student_id'])
                    ->where('is_latest', true)
                    ->orderByDesc('submitted_at')
                    ->orderByDesc('id')
                    ->first();

                if (! $submission && ! $hasGrade) {
                    continue;
                }

                if (! $submission) {
                    $submission = new ActivitySubmission([
                        'activity_id' => $activity->activity_id,
                        'student_id' => $grade['student_id'],
                        'type' => 'manual',
                        'attempt_number' => 1,
                        'is_latest' => true,
                        'status' => $hasGrade ? 'graded' : 'pending',
                    ]);
                }

                $submission->score = $score;
                $submission->feedback = $feedback;

                if ($hasGrade) {
                    $submission->status = 'graded';
                } elseif (! $submission->submitted_at) {
                    $submission->status = 'pending';
                }

                $submission->save();
            }
        });
        $this->audit('activity.grades_posted', $activity, ['grades_count' => count($validated['grades'])]);

        $studentIds = collect($validated['grades'])
            ->filter(fn ($grade) => ($grade['score'] ?? null) !== null)
            ->pluck('student_id')
            ->unique()
            ->values();

        if ($studentIds->isNotEmpty()) {
            $activity->loadMissing('section');
            $students = Student::query()->whereIn('student_id', $studentIds)->get(['student_id', 'user_id']);

            foreach ($students as $student) {
                $notifications->createForUser(
                    $student->user_id,
                    'activity_graded',
                    'Activity graded: '.$activity->title,
                    'Your activity score has been posted.',
                    "/lms/classes/{$activity->section_id}/activity/{$activity->activity_id}"
                );
            }
        }

        return back()->with($this->modalFlash('Activity grades', 'grade', 'Activity grades were saved successfully.'));
    }

    private function rules(bool $withSection = true): array
    {
        return [
            ...($withSection ? ['section_id' => ['required', 'integer', 'exists:sections,section_id']] : []),
            'subject_id' => ['required', 'integer', 'exists:subjects,subject_id'],
            'term' => ['required', 'string', Rule::in(self::TERMS)],
            'activity_no' => ['required', 'integer', 'min:1'],
            'title' => ['required', 'string', 'max:255'],
            'instructions' => ['nullable', 'string'],
            'release_at' => ['nullable', 'date'],
            'due_at' => ['nullable', 'date'],
            'max_points' => ['nullable', 'integer', 'min:0'],
            'max_attempts' => ['nullable', 'integer', 'min:1', 'max:50'],
            'status' => ['required', 'string', Rule::in(['draft', 'published', 'closed'])],
        ];
    }

    private function instructorFor(Request $request)
    {
        $instructor = $request->user()->resolvedInstructorProfile();

        abort_unless($instructor, 403);

        return $instructor;
    }

    private function activeSection(Section $section): array
    {
        return [
            'section_id' => $section->section_id,
            'code' => $section->code,
            'subject' => $section->subject,
        ];
    }

    private function sectionsFor(int $instructorId)
    {
        return Section::query()
            ->where('instructor_id', $instructorId)
            ->when(\App\Models\SchoolYear::activeId(), function ($query, $activeSchoolYearId) {
                $query->where(function ($sub) use ($activeSchoolYearId) {
                    $sub->where('school_year_id', $activeSchoolYearId)
                        ->orWhereNull('school_year_id');
                });
            })
            ->with(['subject', 'course'])
            ->orderBy('code')
            ->get();
    }

    private function ensureSectionBelongsToInstructor(Section $section, int $instructorId): void
    {
        abort_unless((int) $section->instructor_id === $instructorId, 403);
    }

    private function ensureActivityBelongsToInstructor(Activity $activity, int $instructorId): void
    {
        $activity->loadMissing('section');

        abort_unless(
            (int) $activity->instructor_id === $instructorId
                || (int) $activity->section?->instructor_id === $instructorId,
            403
        );
    }
}
