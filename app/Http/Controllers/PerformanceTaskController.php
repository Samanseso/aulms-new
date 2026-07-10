<?php

namespace App\Http\Controllers;

use App\Models\PerformanceTask;
use App\Models\PerformanceTaskFile;
use App\Models\PerformanceTaskGrade;
use App\Models\Rubric;
use App\Models\Section;
use App\Models\Student;
use App\Support\LmsNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PerformanceTaskController extends Controller
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
    private const TERM_ORDER_SQL = "CASE term WHEN 'Preliminaries' THEN 1 WHEN 'Midterm' THEN 2 WHEN 'Semi-finals' THEN 3 WHEN 'Finals' THEN 4 ELSE 5 END";

    public function index(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/performance-tasks', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'sections' => Section::query()
                ->where('instructor_id', $instructor->instructor_id)
                ->when(\App\Models\SchoolYear::activeId(), function ($query, $activeSchoolYearId) {
                    $query->where(function ($sub) use ($activeSchoolYearId) {
                        $sub->where('school_year_id', $activeSchoolYearId)
                            ->orWhereNull('school_year_id');
                    });
                })
                ->with(['subject', 'course'])
                ->orderBy('code')
                ->get(),
            'performanceTasks' => $section->performanceTasks()
                ->with(['rubric', 'files'])
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('task_no')
                ->orderBy('created_at')
                ->get(),
        ]);
    }

    public function create(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/performance-task-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'performanceTask' => null,
            'rubrics' => $this->rubricsFor($instructor->instructor_id),
        ]);
    }

    public function edit(Request $request, Section $section, PerformanceTask $performanceTask): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureTaskBelongsToInstructor($performanceTask, $instructor->instructor_id);
        abort_unless((int) $performanceTask->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course', 'enrollments']);
        $performanceTask->load('rubric');

        return Inertia::render('instructor/performance-task-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'performanceTask' => $performanceTask,
            'rubrics' => $this->rubricsFor($instructor->instructor_id),
        ]);
    }

    public function show(Request $request, Section $section, PerformanceTask $performanceTask): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureTaskBelongsToInstructor($performanceTask, $instructor->instructor_id);
        abort_unless((int) $performanceTask->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course', 'enrollments.student']);
        $performanceTask->load(['rubric.criteria.ratings', 'files', 'grades.student', 'submissions']);

        return Inertia::render('instructor/performance-task-detail', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'performanceTask' => $performanceTask,
            'students' => $section->enrollments->pluck('student')->filter()->values(),
            'grades' => $performanceTask->grades,
            'submissions' => $performanceTask->submissions,
        ]);
    }

    public function store(Request $request, LmsNotificationService $notifications): RedirectResponse
    {
        $validated = $request->validate([
            'section_id' => ['required', 'integer', 'exists:sections,section_id'],
            'subject_id' => ['required', 'integer', 'exists:subjects,subject_id'],
            'rubric_id' => ['nullable', 'integer', 'exists:rubrics,rubric_id'],
            'term' => ['required', 'string', Rule::in(self::TERMS)],
            'task_no' => ['required', 'integer', 'min:1'],
            'title' => ['required', 'string', 'max:255'],
            'instructions' => ['nullable', 'string'],
            'release_at' => ['nullable', 'date'],
            'due_at' => ['nullable', 'date'],
            'max_points' => ['nullable', 'integer', 'min:0'],
            'status' => ['required', 'string', Rule::in(['draft', 'published', 'closed'])],
            'allow_late_submission' => ['boolean'],
            'attachment' => ['nullable', 'file', 'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,jpg,jpeg,png,mp4,mov,avi,wmv', 'max:46080'],
        ]);

        $instructor = $this->instructorFor($request);
        $section = Section::findOrFail($validated['section_id']);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        unset($validated['attachment']);

        $performanceTask = PerformanceTask::create([
            ...$validated,
            'instructor_id' => $instructor->instructor_id,
            'allow_late_submission' => (bool) ($validated['allow_late_submission'] ?? false),
        ]);
        $this->audit('performance_task.created', $performanceTask, ['title' => $performanceTask->title]);

        $this->storeAttachment($request, $performanceTask);

        if ($performanceTask->status === 'published') {
            $notifications->createForSectionStudents(
                $section,
                'performance_task.published',
                "New Performance Task: {$performanceTask->title}",
                "A new performance task has been posted in {$section->code}.",
                "/lms/classes/{$section->section_id}/performance-tasks"
            );
        }

        return redirect()->route('instructor.classes.performance-tasks', ["section" => $section->section_id])->with($this->modalFlash('Performance task', 'create', "Performance task {$performanceTask->title} was created successfully."));
    }

    public function update(Request $request, PerformanceTask $performanceTask): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureTaskBelongsToInstructor($performanceTask, $instructor->instructor_id);

        $validated = $request->validate([
            'subject_id' => ['required', 'integer', 'exists:subjects,subject_id'],
            'rubric_id' => ['nullable', 'integer', 'exists:rubrics,rubric_id'],
            'term' => ['required', 'string', Rule::in(self::TERMS)],
            'task_no' => ['required', 'integer', 'min:1'],
            'title' => ['required', 'string', 'max:255'],
            'instructions' => ['nullable', 'string'],
            'release_at' => ['nullable', 'date'],
            'due_at' => ['nullable', 'date'],
            'max_points' => ['nullable', 'integer', 'min:0'],
            'status' => ['required', 'string', Rule::in(['draft', 'published', 'closed'])],
            'allow_late_submission' => ['boolean'],
            'attachment' => ['nullable', 'file', 'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,jpg,jpeg,png,mp4,mov,avi,wmv', 'max:46080'],
        ]);

        unset($validated['attachment']);
        $validated['allow_late_submission'] = (bool) ($validated['allow_late_submission'] ?? false);
        $performanceTask->update($validated);
        $this->storeAttachment($request, $performanceTask);
        $this->audit('performance_task.updated', $performanceTask, ['title' => $performanceTask->title]);

        return redirect()->route('instructor.classes.performance-tasks', ["section" => $performanceTask->section_id])->with($this->modalFlash('Performance task', 'update', "Performance task {$performanceTask->title} was updated successfully."));
    }

    public function destroy(Request $request, PerformanceTask $performanceTask): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureTaskBelongsToInstructor($performanceTask, $instructor->instructor_id);

        $performanceTaskTitle = $performanceTask->title;

        DB::transaction(function () use ($performanceTask) {
            $performanceTask->loadMissing('files');

            foreach ($performanceTask->files as $file) {
                $this->deletePublicFile($file->url);
                $file->delete();
            }

            $performanceTask->delete();
        });
        $this->audit('performance_task.deleted', $performanceTask, ['title' => $performanceTaskTitle]);

        return back()->with($this->modalFlash('Performance task', 'delete', "Performance task {$performanceTaskTitle} was deleted successfully."));
    }

    public function copy(Request $request, PerformanceTask $performanceTask): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureTaskBelongsToInstructor($performanceTask, $instructor->instructor_id);

        $validated = $request->validate([
            'section_ids' => ['required', 'array', 'min:1'],
            'section_ids.*' => ['integer', 'exists:sections,section_id'],
        ]);

        $sections = Section::query()
            ->whereIn('section_id', $validated['section_ids'])
            ->where('instructor_id', $instructor->instructor_id)
            ->get();

        foreach ($sections as $section) {
            $copy = $performanceTask->replicate();
            $copy->section_id = $section->section_id;
            $copy->subject_id = $section->subject_id ?? $performanceTask->subject_id;
            $copy->instructor_id = $instructor->instructor_id;
            $copy->save();

            foreach ($performanceTask->files as $file) {
                PerformanceTaskFile::create([
                    'performance_task_id' => $copy->performance_task_id,
                    'url' => $file->url,
                    'original_name' => $file->original_name,
                    'uploaded_by' => $request->user()->user_id,
                ]);
            }
        }

        return back()->with($this->modalFlash('Performance task', 'copy', "Performance task {$performanceTask->title} was copied to {$sections->count()} section(s) successfully."));
    }

    public function postGrades(Request $request, PerformanceTask $performanceTask, LmsNotificationService $notifications): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureTaskBelongsToInstructor($performanceTask, $instructor->instructor_id);

        $validated = $request->validate([
            'grades' => ['required', 'array'],
            'grades.*.student_id' => ['required', 'integer', 'exists:students,student_id'],
            'grades.*.score' => ['nullable', 'numeric', 'min:0'],
            'grades.*.feedback' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($performanceTask, $validated) {
            foreach ($validated['grades'] as $grade) {
                PerformanceTaskGrade::updateOrCreate(
                    [
                        'performance_task_id' => $performanceTask->performance_task_id,
                        'student_id' => $grade['student_id'],
                    ],
                    [
                        'score' => $grade['score'] ?? null,
                        'feedback' => $grade['feedback'] ?? null,
                        'posted_at' => now(),
                    ]
                );
            }
        });
        $this->audit('performance_task.grades_posted', $performanceTask, ['grades_count' => count($validated['grades'])]);

        $studentIds = collect($validated['grades'])
            ->filter(fn ($grade) => ($grade['score'] ?? null) !== null)
            ->pluck('student_id')
            ->unique()
            ->values();

        if ($studentIds->isNotEmpty()) {
            $students = Student::query()->whereIn('student_id', $studentIds)->get(['student_id', 'user_id']);

            foreach ($students as $student) {
                $notifications->createForUser(
                    $student->user_id,
                    'performance_task_graded',
                    'Performance task graded: '.$performanceTask->title,
                    'Your performance task score has been posted.',
                    "/lms/classes/{$performanceTask->section_id}/performance-tasks/{$performanceTask->performance_task_id}"
                );
            }
        }

        return back()->with($this->modalFlash('Performance task grades', 'grade', 'Performance task grades were saved successfully.'));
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

    private function rubricsFor(int $instructorId)
    {
        return Rubric::query()
            ->where('instructor_id', $instructorId)
            ->orWhere('is_public', true)
            ->orderBy('title')
            ->get(['rubric_id', 'title', 'is_public']);
    }

    private function ensureSectionBelongsToInstructor(Section $section, int $instructorId): void
    {
        abort_unless((int) $section->instructor_id === $instructorId, 403);
    }

    private function ensureTaskBelongsToInstructor(PerformanceTask $performanceTask, int $instructorId): void
    {
        $performanceTask->loadMissing('section');

        abort_unless(
            (int) $performanceTask->instructor_id === $instructorId
                || (int) $performanceTask->section?->instructor_id === $instructorId,
            403
        );
    }

    private function storeAttachment(Request $request, PerformanceTask $performanceTask): void
    {
        if (! $request->hasFile('attachment')) {
            return;
        }

        $file = $request->file('attachment');
        $path = $file->store('performance-task-attachments', 'public');

        $performanceTask->files()->create([
            'url' => Storage::url($path),
            'original_name' => $file->getClientOriginalName(),
            'uploaded_by' => $request->user()->user_id,
        ]);
    }

    private function deletePublicFile(?string $url): void
    {
        if (blank($url)) {
            return;
        }

        if (str_starts_with($url, 'http://') || str_starts_with($url, 'https://')) {
            return;
        }

        $path = parse_url($url, PHP_URL_PATH) ?: $url;
        $path = str_starts_with($path, '/storage/')
            ? substr($path, strlen('/storage/'))
            : ltrim($path, '/');

        if ($path !== '' && ! str_starts_with($path, 'http')) {
            Storage::disk('public')->delete($path);
        }
    }
}
