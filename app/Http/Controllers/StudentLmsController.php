<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\ActivitySubmission;
use App\Models\ActivitySubmissionEssay;
use App\Models\ActivitySubmissionFile;
use App\Models\Attendance;
use App\Models\ClassResource;
use App\Models\Enrollment;
use App\Models\ForumPost;
use App\Models\ForumTopic;
use App\Models\PerformanceTask;
use App\Models\PerformanceTaskGrade;
use App\Models\PerformanceTaskSubmission;
use App\Models\Quiz;
use App\Models\Response as QuizResponse;
use App\Models\Section;
use App\Models\Student;
use App\Support\GradeComputationService;
use App\Support\QuizScoringService;
use App\Support\LmsNotificationService;
use App\Events\NewForumPost;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class StudentLmsController extends Controller
{
    private const TERM_ORDER_SQL = "CASE term WHEN 'Preliminaries' THEN 1 WHEN 'Midterm' THEN 2 WHEN 'Semi-finals' THEN 3 WHEN 'Finals' THEN 4 ELSE 5 END";

    public function myClasses(Request $request): Response
    {
        $student = $this->studentFor($request);

        return Inertia::render('student/my-classes', [
            'sections' => $this->sectionsFor($student->student_id),
        ]);
    }

    public function grades(Request $request, GradeComputationService $grades): Response
    {
        $student = $this->studentFor($request);

        return Inertia::render('student/grades', [
            'gradeSummary' => $grades->studentSummary($student),
            'performanceGrades' => PerformanceTaskGrade::query()
                ->where('student_id', $student->student_id)
                ->with(['performanceTask.section.subject'])
                ->latest('posted_at')
                ->get(),
            'quizResponses' => QuizResponse::query()
                ->where('user_id', $request->user()->user_id)
                ->with(['quiz.section.subject'])
                ->latest()
                ->get(),
        ]);
    }

    public function lessons(Request $request, Section $section): Response
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        $section->load(['subject', 'course']);

        return Inertia::render('student/lessons', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'lessons' => $section->lessons()
                ->with('files')
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('lesson_no')
                ->orderBy('created_at')
                ->paginate(10)
                ->withQueryString(),
        ]);
    }

    public function activities(Request $request, Section $section): Response
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        $section->load(['subject', 'course']);

        return Inertia::render('student/activities', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'activities' => $section->activities()
                ->with(['submissions' => fn ($query) => $query->where('student_id', $student->student_id)])
                ->where('status', '!=', 'draft')
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('activity_no')
                ->orderBy('created_at')
                ->get(),
        ]);
    }

    public function activityDetail(Request $request, Section $section, Activity $activity): Response
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $activity->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course']);
        
        $submission = ActivitySubmission::query()
            ->where('activity_id', $activity->activity_id)
            ->where('student_id', $student->student_id)
            ->where('is_latest', true)
            ->with(['essay', 'files'])
            ->first();
        $attemptsUsed = ActivitySubmission::query()
            ->where('activity_id', $activity->activity_id)
            ->where('student_id', $student->student_id)
            ->count();
        $maxAttempts = (int) ($activity->max_attempts ?? 0);
        $activity->setAttribute('attempts_used', $attemptsUsed);
        $activity->setAttribute('attempts_remaining', $maxAttempts > 0 ? max($maxAttempts - $attemptsUsed, 0) : null);
        $activity->setAttribute('can_submit_more', $maxAttempts === 0 || $attemptsUsed < $maxAttempts);

        return Inertia::render('student/activity-detail', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'activity' => $activity,
            'submission' => $submission,
        ]);
    }

    public function submitActivity(Request $request, Section $section, Activity $activity, LmsNotificationService $notifications): RedirectResponse
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $activity->section_id === (int) $section->section_id, 404);
        $this->ensureActivityAcceptsSubmission($activity);

        $validated = $request->validate([
            'essay_text' => ['nullable', 'string', 'max:50000'],
            'submission_file' => ['nullable', 'file', 'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,jpg,jpeg,png,zip', 'max:51200'],
        ]);

        if (blank($validated['essay_text'] ?? null) && ! $request->hasFile('submission_file')) {
            throw ValidationException::withMessages([
                'essay_text' => 'Please type an essay response or upload a file before submitting.',
            ]);
        }

        $type = 'manual';
        if (filled($validated['essay_text'] ?? null) && $request->hasFile('submission_file')) {
            $type = 'both';
        } elseif (filled($validated['essay_text'] ?? null)) {
            $type = 'essay';
        } elseif ($request->hasFile('submission_file')) {
            $type = 'file';
        }

        $storedPath = null;
        $uploadedFile = null;
        if ($request->hasFile('submission_file')) {
            $uploadedFile = $request->file('submission_file');
            $storedPath = $uploadedFile->store('activity-submissions', 'public');
        }

        try {
            DB::transaction(function () use ($activity, $student, $type, $validated, $storedPath, $uploadedFile) {
                $maxAttempt = ActivitySubmission::query()
                    ->where('activity_id', $activity->activity_id)
                    ->where('student_id', $student->student_id)
                    ->max('attempt_number') ?? 0;
                $maxAttempts = (int) ($activity->max_attempts ?? 0);

                if ($maxAttempts > 0 && $maxAttempt >= $maxAttempts) {
                    throw ValidationException::withMessages([
                        'essay_text' => 'You have already used all allowed attempts for this activity.',
                    ]);
                }

                ActivitySubmission::query()
                    ->where('activity_id', $activity->activity_id)
                    ->where('student_id', $student->student_id)
                    ->update(['is_latest' => false]);

                $submission = ActivitySubmission::create([
                    'activity_id' => $activity->activity_id,
                    'student_id' => $student->student_id,
                    'type' => $type,
                    'attempt_number' => $maxAttempt + 1,
                    'is_latest' => true,
                    'submitted_at' => now(),
                    'timing_status' => 'on_time',
                    'status' => 'pending',
                ]);

                if (filled($validated['essay_text'] ?? null)) {
                    ActivitySubmissionEssay::create([
                        'submission_id' => $submission->id,
                        'essay_text' => $validated['essay_text'],
                        'word_count' => str_word_count($validated['essay_text']),
                    ]);
                }

                if ($storedPath && $uploadedFile) {
                    ActivitySubmissionFile::create([
                        'submission_id' => $submission->id,
                        'file_name' => $uploadedFile->getClientOriginalName(),
                        'file_path' => Storage::url($storedPath),
                        'file_size' => $uploadedFile->getSize(),
                    ]);
                }
            });
        } catch (\Throwable $exception) {
            if ($storedPath) {
                Storage::disk('public')->delete($storedPath);
            }

            throw $exception;
        }

        $activity->loadMissing('instructor');
        if ($activity->instructor && $activity->instructor->user_id) {
            $notifications->createForUser(
                $activity->instructor->user_id,
                'activity_submitted',
                "Activity Submission: {$student->first_name} {$student->last_name}",
                "{$student->first_name} submitted Activity #{$activity->activity_no}: {$activity->title}.",
                "/instructor/classes/{$section->section_id}/activity/{$activity->activity_id}"
            );
        }

        return back()->with($this->modalFlash('Activity submission', 'create', 'Your activity was submitted successfully.'));
    }

    public function resources(Request $request, Section $section): Response
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        $section->load(['subject', 'course']);

        return Inertia::render('student/resources', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'resources' => $section->classResources()
                ->where('status', 'published')
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('resource_no')
                ->orderBy('created_at')
                ->paginate(10)
                ->withQueryString(),
        ]);
    }

    public function attendance(Request $request, Section $section): Response
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        $section->load(['subject', 'course']);

        $attendances = Attendance::query()
            ->where('section_id', $section->section_id)
            ->with(['records' => fn ($query) => $query->where('student_id', $student->student_id)])
            ->orderByRaw(self::TERM_ORDER_SQL)
            ->orderBy('attendance_no')
            ->orderBy('meeting_at')
            ->paginate(15)
            ->withQueryString()
            ->through(function (Attendance $attendance) {
                $record = $attendance->records->first();

                $attendance->setAttribute('student_status', $record?->status ?? 'present');
                $attendance->setAttribute('student_remarks', $record?->remarks);

                return $attendance;
            });

        return Inertia::render('student/attendance', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'attendances' => $attendances,
        ]);
    }

    public function forum(Request $request, Section $section): Response
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        $section->load(['subject', 'course']);

        return Inertia::render('student/forum', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'forumTopics' => $section->forumTopics()
                ->with(['posts.user'])
                ->where('status', '!=', 'draft')
                ->orderByDesc('is_pinned')
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('topic_no')
                ->orderBy('created_at')
                ->paginate(8)
                ->withQueryString(),
        ]);
    }

    public function forumPosts(Request $request, Section $section, ForumTopic $forumTopic): JsonResponse
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $forumTopic->section_id === (int) $section->section_id, 404);

        return response()->json([
            'posts' => $this->forumPostRows($forumTopic),
        ]);
    }

    public function storeForumPost(Request $request, Section $section, ForumTopic $forumTopic, LmsNotificationService $notifications): RedirectResponse|JsonResponse
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $forumTopic->section_id === (int) $section->section_id, 404);
        abort_if($forumTopic->status === 'closed', 403);

        $validated = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $existingPost = ForumPost::where('forum_topic_id', $forumTopic->forum_topic_id)
            ->where('user_id', $request->user()->user_id)
            ->where('message', $validated['message'])
            ->where('created_at', '>=', now()->subSeconds(2))
            ->first();

        if ($existingPost) {
            $existingPost->load('user');
            if ($request->expectsJson()) {
                return response()->json($existingPost, 201);
            }
            return back()->with($this->modalFlash('Forum message', 'create', 'Your message was posted successfully.'));
        }

        $post = ForumPost::create([
            'forum_topic_id' => $forumTopic->forum_topic_id,
            'user_id' => $request->user()->user_id,
            'message' => $validated['message'],
        ]);
        $post->load('user');
        $this->audit('forum_post.created', $post, ['forum_topic_id' => $forumTopic->forum_topic_id]);

        broadcast(new NewForumPost($forumTopic->forum_topic_id, $post->toArray()))->toOthers();

        // Notify instructor
        $forumTopic->loadMissing('instructor');
        if ($forumTopic->instructor && $forumTopic->instructor->user_id) {
            $notifications->createForUser(
                $forumTopic->instructor->user_id,
                'forum_post_created',
                "New Forum Post: {$forumTopic->title}",
                "{$request->user()->name}: " . Str::limit($post->message, 50),
                "/instructor/classes/{$section->section_id}/forum"
            );
        }

        // Notify other students
        $notifications->createForSectionStudents(
            $section,
            'forum_post_created',
            "New Forum Post: {$forumTopic->title}",
            "{$request->user()->name}: " . Str::limit($post->message, 50),
            "/lms/classes/{$section->section_id}/forum",
            $request->user()->user_id
        );

        if ($request->expectsJson()) {
            return response()->json($post, 201);
        }

        return back()->with($this->modalFlash('Forum message', 'create', 'Your message was posted successfully.'));
    }

    public function updateForumPost(Request $request, Section $section, ForumTopic $forumTopic, ForumPost $forumPost): RedirectResponse|JsonResponse
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        $this->ensureForumPostWritable($request, $section, $forumTopic, $forumPost);

        $validated = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $forumPost->update(['message' => $validated['message']]);
        $forumPost->load('user');
        $this->audit('forum_post.updated', $forumPost, ['forum_topic_id' => $forumTopic->forum_topic_id]);

        if ($request->expectsJson()) {
            return response()->json($forumPost);
        }

        return back()->with($this->modalFlash('Forum message', 'update', 'Your message was updated successfully.'));
    }

    public function destroyForumPost(Request $request, Section $section, ForumTopic $forumTopic, ForumPost $forumPost): RedirectResponse|JsonResponse
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        $this->ensureForumPostWritable($request, $section, $forumTopic, $forumPost);

        $forumPost->delete();
        $this->audit('forum_post.deleted', $forumPost, ['forum_topic_id' => $forumTopic->forum_topic_id]);

        if ($request->expectsJson()) {
            return response()->json(['deleted' => true, 'id' => $forumPost->id]);
        }

        return back()->with($this->modalFlash('Forum message', 'delete', 'Your message was deleted successfully.'));
    }

    public function performanceTasks(Request $request, Section $section): Response
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        $section->load(['subject', 'course']);

        return Inertia::render('student/performance-tasks', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'performanceTasks' => $section->performanceTasks()
                ->with([
                    'files',
                    'submissions' => fn ($query) => $query->where('student_id', $student->student_id)
                ])
                ->where('status', '!=', 'draft')
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('task_no')
                ->orderBy('created_at')
                ->get(),
        ]);
    }

    public function performanceTaskDetail(Request $request, Section $section, PerformanceTask $performanceTask): Response
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $performanceTask->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course']);
        $performanceTask->load(['files', 'rubric', 'grades' => fn ($query) => $query->where('student_id', $student->student_id)]);

        return Inertia::render('student/performance-task-detail', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'performanceTask' => $performanceTask,
            'submission' => PerformanceTaskSubmission::query()
                ->where('performance_task_id', $performanceTask->performance_task_id)
                ->where('student_id', $student->student_id)
                ->latest()
                ->first(),
            'grade' => $performanceTask->grades->first(),
        ]);
    }

    public function submitPerformanceTask(Request $request, Section $section, PerformanceTask $performanceTask, LmsNotificationService $notifications): RedirectResponse
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $performanceTask->section_id === (int) $section->section_id, 404);

        $validated = $request->validate([
            'submission_url' => ['nullable', 'url', 'max:2048'],
            'submission_file' => ['nullable', 'file', 'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,jpg,jpeg,png,mp4,mov,avi,wmv', 'max:51200'],
        ]);

        if (! $request->hasFile('submission_file') && blank($validated['submission_url'] ?? null)) {
            throw ValidationException::withMessages([
                'submission_url' => 'Paste a link or upload a file before submitting.',
            ]);
        }

        $filePath = null;
        $originalName = null;
        $storedPath = null;

        if ($request->hasFile('submission_file')) {
            $file = $request->file('submission_file');
            $storedPath = $file->store('performance-task-submissions', 'public');
            $filePath = Storage::url($storedPath);
            $originalName = $file->getClientOriginalName();
        }

        try {
            DB::transaction(function () use ($performanceTask, $student, $validated, $filePath, $originalName) {
                PerformanceTaskSubmission::create([
                    'performance_task_id' => $performanceTask->performance_task_id,
                    'student_id' => $student->student_id,
                    'submission_url' => $validated['submission_url'] ?? null,
                    'file_path' => $filePath,
                    'original_name' => $originalName,
                    'submitted_at' => now(),
                ]);
            });
        } catch (\Throwable $exception) {
            if ($storedPath) {
                Storage::disk('public')->delete($storedPath);
            }

            throw $exception;
        }

        $performanceTask->loadMissing('instructor');
        if ($performanceTask->instructor && $performanceTask->instructor->user_id) {
            $notifications->createForUser(
                $performanceTask->instructor->user_id,
                'performance_task_submitted',
                "Performance Task Submission: {$student->first_name} {$student->last_name}",
                "{$student->first_name} submitted PT #{$performanceTask->task_no}: {$performanceTask->title}.",
                "/instructor/classes/{$section->section_id}/performance-tasks/{$performanceTask->performance_task_id}"
            );
        }

        return back()->with($this->modalFlash('Performance task submission', 'create', 'Your performance task was submitted successfully.'));
    }

    public function cancelPerformanceTaskSubmission(Request $request, Section $section, PerformanceTask $performanceTask): RedirectResponse
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $performanceTask->section_id === (int) $section->section_id, 404);

        // Check that the student has not been graded
        $hasGrade = PerformanceTaskGrade::query()
            ->where('performance_task_id', $performanceTask->performance_task_id)
            ->where('student_id', $student->student_id)
            ->whereNotNull('score')
            ->exists();

        abort_if($hasGrade, 403, 'Cannot cancel a graded submission.');

        DB::transaction(function () use ($performanceTask, $student) {
            $submissions = PerformanceTaskSubmission::query()
                ->where('performance_task_id', $performanceTask->performance_task_id)
                ->where('student_id', $student->student_id)
                ->get();

            foreach ($submissions as $submission) {
                $this->deletePublicFile($submission->file_path);
                $submission->delete();
            }
        });

        return back()->with($this->modalFlash('Performance task submission', 'delete', 'Your submission was cancelled successfully.'));
    }

    public function cancelActivitySubmission(Request $request, Section $section, Activity $activity): RedirectResponse
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $activity->section_id === (int) $section->section_id, 404);

        // Find the latest submission
        $submission = ActivitySubmission::query()
            ->where('activity_id', $activity->activity_id)
            ->where('student_id', $student->student_id)
            ->where('is_latest', true)
            ->first();

        abort_unless($submission, 404, 'No submission found.');
        abort_if($submission->status === 'graded', 403, 'Cannot cancel a graded submission.');

        DB::transaction(function () use ($activity, $student, $submission) {
            $submission->loadMissing('files');

            foreach ($submission->files as $file) {
                $this->deletePublicFile($file->file_path);
            }

            $submission->delete();

            $previous = ActivitySubmission::query()
                ->where('activity_id', $activity->activity_id)
                ->where('student_id', $student->student_id)
                ->latest('attempt_number')
                ->first();

            if ($previous) {
                $previous->update(['is_latest' => true]);
            }
        });

        return back()->with($this->modalFlash('Activity submission', 'delete', 'Your submission was cancelled successfully.'));
    }

    public function quizzes(Request $request, Section $section, string $assessmentType): Response
    {
        abort_unless(in_array($assessmentType, ['quiz', 'exam'], true), 404);

        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        $section->load(['subject', 'course']);

        return Inertia::render('student/quizzes', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'quizzes' => $section->quizzes()
                ->with(['responses' => fn ($query) => $query->where('user_id', $request->user()->user_id)])
                ->where('type', $assessmentType)
                ->where('status', 'published')
                ->withCount('questions')
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('quiz_no')
                ->orderBy('created_at')
                ->get(),
            'assessmentType' => $assessmentType,
            'title' => $assessmentType === 'exam' ? 'Exam' : 'Quiz',
        ]);
    }

    public function quizDetail(Request $request, Section $section, string $assessmentType, Quiz $quiz): Response
    {
        abort_unless(in_array($assessmentType, ['quiz', 'exam'], true), 404);

        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $quiz->section_id === (int) $section->section_id && $quiz->type === $assessmentType, 404);
        abort_unless($quiz->status === 'published', 404);

        $section->load(['subject', 'course']);
        $quizWindow = $this->quizWindowStatus($quiz);
        $questions = collect();

        if ($quizWindow['is_open']) {
            $quiz->load('questions');
            $questions = $quiz->questions;
        }

        $userId = $request->user()->user_id;

        // Find the most-recent completed response
        $response = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->where('user_id', $userId)
            ->whereNotNull('score')
            ->latest()
            ->first();

        // Find an in-progress response (started but not yet scored)
        $inProgress = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->where('user_id', $userId)
            ->whereNotNull('started_at')
            ->whereNull('score')
            ->latest()
            ->first();

        $attemptsCount = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->where('user_id', $userId)
            ->whereNotNull('score')
            ->count();

        $timeLimitSeconds = $quiz->time_limit_minutes ? $quiz->time_limit_minutes * 60 : null;

        return Inertia::render('student/quiz-detail', [
            'section'          => $section,
            'activeSection'    => $this->activeSection($section),
            'quiz'             => $quiz,
            'questions'        => $questions,
            'response'         => $response,
            'attemptsCount'    => $attemptsCount,
            'assessmentType'   => $assessmentType,
            'title'            => $assessmentType === 'exam' ? 'Exam' : 'Quiz',
            'timeLimitSeconds' => $timeLimitSeconds,
            'startedAt'        => $inProgress?->started_at?->toIso8601String(),
            'quizWindow'       => $quizWindow,
            'draftAnswers'     => $inProgress?->meta['answers'] ?? null,
            'draftUpdatedAt'   => $inProgress?->updated_at?->toIso8601String(),
        ]);
    }

    /**
     * Record when the student first opens a timed quiz attempt.
     * Creates an in-progress QuizResponse (score=null) if one does not exist yet.
     */
    public function startAttempt(Request $request, Section $section, string $assessmentType, Quiz $quiz): \Illuminate\Http\JsonResponse
    {
        abort_unless(in_array($assessmentType, ['quiz', 'exam'], true), 404);

        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $quiz->section_id === (int) $section->section_id && $quiz->type === $assessmentType, 404);
        abort_unless($quiz->status === 'published', 404);
        $quizWindow = $this->quizWindowStatus($quiz);

        if (! $quizWindow['is_open']) {
            return response()->json(['error' => $quizWindow['message']], 403);
        }

        $userId = $request->user()->user_id;
        $attemptsAllowed = max(1, (int) ($quiz->attempts_allowed ?? 1));

        $completedCount = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->where('user_id', $userId)
            ->whereNotNull('score')
            ->count();

        if ($completedCount >= $attemptsAllowed) {
            return response()->json(['error' => 'No attempts remaining.'], 403);
        }

        // Return existing in-progress attempt if it already exists
        $inProgress = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->where('user_id', $userId)
            ->whereNotNull('started_at')
            ->whereNull('score')
            ->latest()
            ->first();

        if ($inProgress) {
            return response()->json(['started_at' => $inProgress->started_at->toIso8601String()]);
        }

        $record = QuizResponse::create([
            'quiz_id'       => $quiz->quiz_id,
            'user_id'       => $userId,
            'session_token' => (string) Str::uuid(),
            'started_at'    => now(),
            'score'         => null,
            'meta'          => null,
        ]);

        return response()->json(['started_at' => $record->started_at->toIso8601String()]);
    }

    /**
     * Save the in-progress draft attempt answers.
     */
    public function saveDraftAttempt(Request $request, Section $section, string $assessmentType, Quiz $quiz): \Illuminate\Http\JsonResponse
    {
        abort_unless(in_array($assessmentType, ['quiz', 'exam'], true), 404);

        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $quiz->section_id === (int) $section->section_id && $quiz->type === $assessmentType, 404);
        abort_unless($quiz->status === 'published', 404);

        $userId = $request->user()->user_id;

        $inProgress = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->where('user_id', $userId)
            ->whereNotNull('started_at')
            ->whereNull('score')
            ->latest()
            ->first();

        if ($inProgress) {
            $meta = $inProgress->meta ?? [];
            $meta['answers'] = $request->input('answers', []);

            $inProgress->update([
                'meta' => $meta,
            ]);

            return response()->json(['success' => true]);
        }

        return response()->json(['success' => false, 'message' => 'No active attempt found.'], 400);
    }

    public function submitQuiz(Request $request, Section $section, string $assessmentType, Quiz $quiz, QuizScoringService $scoring): RedirectResponse
    {
        abort_unless(in_array($assessmentType, ['quiz', 'exam'], true), 404);

        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $quiz->section_id === (int) $section->section_id && $quiz->type === $assessmentType, 404);
        abort_unless($quiz->status === 'published', 403);
        $this->ensureQuizAcceptsSubmission($quiz);

        $userId = $request->user()->user_id;
        $attemptsAllowed = max(1, (int) ($quiz->attempts_allowed ?? 1));

        $completedCount = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->where('user_id', $userId)
            ->whereNotNull('score')
            ->count();

        if ($completedCount >= $attemptsAllowed) {
            throw ValidationException::withMessages([
                'answers' => 'You have already used all allowed attempts.',
            ]);
        }

        // Find the in-progress attempt (created by startAttempt)
        $inProgress = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->where('user_id', $userId)
            ->whereNotNull('started_at')
            ->whereNull('score')
            ->latest()
            ->first();

        $answers = $request->input('answers', []);
        $quiz->load('questions');
        $answers = is_array($answers) ? $answers : [];
        $score = $scoring->objectiveScore($quiz, $answers);
        $manualReviewRequired = $scoring->hasManualQuestions($quiz);

        $timeLimitExpiredAt = null;
        if ($inProgress && $quiz->time_limit_minutes) {
            $expiresAt = $inProgress->started_at->copy()->addMinutes($quiz->time_limit_minutes);
            $timeLimitExpiredAt = $expiresAt->toDateTimeString();

            if (now()->greaterThan($expiresAt->copy()->addMinute()) && ! $request->boolean('timed_out', false)) {
                throw ValidationException::withMessages([
                    'answers' => 'This attempt has already exceeded its time limit.',
                ]);
            }
        }

        if ($inProgress) {
            // Update the existing in-progress row rather than creating a duplicate
            $inProgress->update([
                'score' => $score,
                'meta'  => [
                    'answers'              => $answers,
                    'objective_score'      => $score,
                    'manual_scores'        => [],
                    'manual_feedback'      => null,
                    'manual_review_required' => $manualReviewRequired,
                    'submitted_at'         => now()->toDateTimeString(),
                    'total_points'         => $quiz->questions->sum('points'),
                    'time_limit_expired_at' => $timeLimitExpiredAt,
                    'timed_out'            => $request->boolean('timed_out', false),
                ],
            ]);
        } else {
            QuizResponse::create([
                'quiz_id'       => $quiz->quiz_id,
                'user_id'       => $userId,
                'session_token' => (string) Str::uuid(),
                'score'         => $score,
                'meta'          => [
                    'answers'                => $answers,
                    'objective_score'        => $score,
                    'manual_scores'          => [],
                    'manual_feedback'        => null,
                    'manual_review_required' => $manualReviewRequired,
                    'submitted_at'           => now()->toDateTimeString(),
                    'total_points'           => $quiz->questions->sum('points'),
                ],
            ]);
        }

        return redirect()
            ->route('student.classes.assessments.show', [
                'section'        => $section->section_id,
                'assessmentType' => $assessmentType,
                'quiz'           => $quiz->quiz_id,
            ])
            ->with($this->modalFlash($assessmentType === 'exam' ? 'Exam' : 'Quiz', 'save', 'Your answers were submitted successfully.'));
    }

    private function studentFor(Request $request): Student
    {
        $student = $request->user()?->resolvedStudentProfile();

        abort_unless($student, 403);

        return $student;
    }

    private function ensureEnrolled(Section $section, Student $student): void
    {
        $isEnrolled = Enrollment::query()
            ->where('section_id', $section->section_id)
            ->where('student_id', $student->student_id)
            ->where(function ($query) {
                $query->whereNull('status')
                    ->orWhere('status', '!=', 'dropped');
            })
            ->exists();

        abort_unless($isEnrolled, 403);
    }

    private function sectionsFor(int $studentId)
    {
        $activeSchoolYearId = \App\Models\SchoolYear::activeId();

        return Section::query()
            ->whereHas('enrollments', function ($query) use ($studentId) {
                $query->where('student_id', $studentId)
                    ->where(function ($inner) {
                        $inner->whereNull('status')
                            ->orWhere('status', '!=', 'dropped');
                    });
            })
            ->when($activeSchoolYearId, function ($query) use ($activeSchoolYearId) {
                $query->where(function ($sub) use ($activeSchoolYearId) {
                    $sub->where('school_year_id', $activeSchoolYearId)
                        ->orWhereNull('school_year_id');
                });
            })
            ->with(['subject', 'course', 'instructor'])
            ->orderBy('code')
            ->get();
    }

    private function activeSection(Section $section): array
    {
        return [
            'section_id' => $section->section_id,
            'code' => $section->code,
            'subject' => $section->subject,
        ];
    }

    private function ensureActivityAcceptsSubmission(Activity $activity): void
    {
        if ($activity->release_at && now()->lt($activity->release_at)) {
            throw ValidationException::withMessages([
                'essay_text' => 'This activity is not open for submissions yet.',
            ]);
        }

        if ($activity->due_at && now()->gt($activity->due_at)) {
            throw ValidationException::withMessages([
                'essay_text' => 'The submission deadline for this activity has passed.',
            ]);
        }
    }

    private function ensureForumPostWritable(Request $request, Section $section, ForumTopic $forumTopic, ForumPost $forumPost): void
    {
        abort_unless((int) $forumTopic->section_id === (int) $section->section_id, 404);
        abort_unless((int) $forumPost->forum_topic_id === (int) $forumTopic->forum_topic_id, 404);
        abort_unless((int) $forumPost->user_id === (int) $request->user()->user_id, 403);
        abort_if($forumTopic->status === 'closed', 403);
    }

    private function forumPostRows(ForumTopic $forumTopic)
    {
        return $forumTopic->posts()
            ->with('user')
            ->orderBy('created_at')
            ->orderBy('id')
            ->get();
    }

    private function ensureQuizAcceptsSubmission(Quiz $quiz): void
    {
        $window = $this->quizWindowStatus($quiz);

        if (! $window['is_open']) {
            throw ValidationException::withMessages([
                'answers' => $window['message'],
            ]);
        }
    }

    private function quizWindowStatus(Quiz $quiz): array
    {
        $now = now();
        $opensAt = $this->parseOptionalDate($quiz->opens_at);
        $closesAt = $this->parseOptionalDate($quiz->closes_at);
        
        if ($opensAt && $now->lt($opensAt)) {
            return [
                'state' => 'not_open',
                'is_open' => false,
                'message' => 'This assessment is not open yet.',
                'opens_at' => $opensAt->toIso8601String(),
                'closes_at' => $closesAt?->toIso8601String(),
            ];
        }

        if ($closesAt && $now->gt($closesAt)) {
            return [
                'state' => 'closed',
                'is_open' => false,
                'message' => 'This assessment is already closed.',
                'opens_at' => $opensAt?->toIso8601String(),
                'closes_at' => $closesAt->toIso8601String(),
            ];
        }

        return [
            'state' => 'open',
            'is_open' => true,
            'message' => null,
            'opens_at' => $opensAt?->toIso8601String(),
            'closes_at' => $closesAt?->toIso8601String(),
        ];
    }

    private function parseOptionalDate(?string $value): ?Carbon
    {
        if (blank($value)) {
            return null;
        }

        return Carbon::parse($value);
    }

    private function deletePublicFile(?string $url): void
    {
        if (blank($url)) {
            return;
        }

        if (Str::startsWith($url, ['http://', 'https://']) && ! str_contains($url, '/storage/')) {
            return;
        }

        $path = parse_url($url, PHP_URL_PATH) ?: $url;
        $path = str_starts_with($path, '/storage/')
            ? Str::after($path, '/storage/')
            : ltrim($path, '/');

        if ($path !== '' && ! Str::startsWith($path, ['http://', 'https://'])) {
            Storage::disk('public')->delete(ltrim($path, '/'));
        }
    }
}
