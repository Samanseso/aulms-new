<?php

namespace App\Http\Controllers;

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
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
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

    public function grades(Request $request): Response
    {
        $student = $this->studentFor($request);

        return Inertia::render('student/grades', [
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
                ->get(),
        ]);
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
                ->get(),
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
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('topic_no')
                ->orderBy('created_at')
                ->get(),
        ]);
    }

    public function storeForumPost(Request $request, Section $section, ForumTopic $forumTopic): RedirectResponse
    {
        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $forumTopic->section_id === (int) $section->section_id, 404);
        abort_if($forumTopic->status === 'closed', 403);

        $validated = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
        ]);

        ForumPost::create([
            'forum_topic_id' => $forumTopic->forum_topic_id,
            'user_id' => $request->user()->user_id,
            'message' => $validated['message'],
        ]);

        return back()->with($this->modalFlash('Forum message', 'create', 'Your message was posted successfully.'));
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
                ->with(['files'])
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

    public function submitPerformanceTask(Request $request, Section $section, PerformanceTask $performanceTask): RedirectResponse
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

        if ($request->hasFile('submission_file')) {
            $file = $request->file('submission_file');
            $filePath = Storage::url($file->store('performance-task-submissions', 'public'));
            $originalName = $file->getClientOriginalName();
        }

        PerformanceTaskSubmission::create([
            'performance_task_id' => $performanceTask->performance_task_id,
            'student_id' => $student->student_id,
            'submission_url' => $validated['submission_url'] ?? null,
            'file_path' => $filePath,
            'original_name' => $originalName,
            'submitted_at' => now(),
        ]);

        return back()->with($this->modalFlash('Performance task submission', 'create', 'Your performance task was submitted successfully.'));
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
        $quiz->load('questions');

        return Inertia::render('student/quiz-detail', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'quiz' => $quiz,
            'questions' => $quiz->questions,
            'response' => QuizResponse::query()
                ->where('quiz_id', $quiz->quiz_id)
                ->where('user_id', $request->user()->user_id)
                ->latest()
                ->first(),
            'attemptsCount' => QuizResponse::query()
                ->where('quiz_id', $quiz->quiz_id)
                ->where('user_id', $request->user()->user_id)
                ->count(),
            'assessmentType' => $assessmentType,
            'title' => $assessmentType === 'exam' ? 'Exam' : 'Quiz',
        ]);
    }

    public function submitQuiz(Request $request, Section $section, string $assessmentType, Quiz $quiz): RedirectResponse
    {
        abort_unless(in_array($assessmentType, ['quiz', 'exam'], true), 404);

        $student = $this->studentFor($request);
        $this->ensureEnrolled($section, $student);
        abort_unless((int) $quiz->section_id === (int) $section->section_id && $quiz->type === $assessmentType, 404);
        abort_unless($quiz->status === 'published', 403);

        $attemptsAllowed = max(1, (int) ($quiz->attempts_allowed ?? 1));
        $attemptsCount = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->where('user_id', $request->user()->user_id)
            ->count();

        if ($attemptsCount >= $attemptsAllowed) {
            throw ValidationException::withMessages([
                'answers' => 'You have already used all allowed attempts.',
            ]);
        }

        $answers = $request->input('answers', []);
        $quiz->load('questions');
        $score = $this->scoreQuiz($quiz, is_array($answers) ? $answers : []);

        QuizResponse::create([
            'quiz_id' => $quiz->quiz_id,
            'user_id' => $request->user()->user_id,
            'session_token' => (string) Str::uuid(),
            'score' => $score,
            'meta' => [
                'answers' => $answers,
                'submitted_at' => now()->toDateTimeString(),
                'total_points' => $quiz->questions->sum('points'),
            ],
        ]);

        return redirect()
            ->route('student.classes.assessments.show', [
                'section' => $section->section_id,
                'assessmentType' => $assessmentType,
                'quiz' => $quiz->quiz_id,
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
        return Section::query()
            ->whereHas('enrollments', function ($query) use ($studentId) {
                $query->where('student_id', $studentId)
                    ->where(function ($inner) {
                        $inner->whereNull('status')
                            ->orWhere('status', '!=', 'dropped');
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

    private function scoreQuiz(Quiz $quiz, array $answers): float
    {
        $score = 0.0;

        foreach ($quiz->questions as $question) {
            $key = (string) $question->question_id;
            $answer = $answers[$key] ?? $answers[$question->question_id] ?? null;
            $answerKey = array_values(array_filter((array) ($question->answer_key ?? []), fn ($value) => filled($value)));
            $points = (float) $question->points;

            if ($points <= 0 || empty($answerKey)) {
                continue;
            }

            if ($question->type === 'enumeration') {
                $given = array_map(fn ($value) => $this->normaliseAnswer($value), (array) $answer);
                $expected = array_map(fn ($value) => $this->normaliseAnswer($value), $answerKey);
                $matches = 0;

                foreach ($expected as $expectedAnswer) {
                    if (in_array($expectedAnswer, $given, true)) {
                        $matches++;
                    }
                }

                $score += $points * ($matches / max(1, count($expected)));
                continue;
            }

            $normalised = $this->normaliseAnswer(is_array($answer) ? reset($answer) : $answer);
            $expected = array_map(fn ($value) => $this->normaliseAnswer($value), $answerKey);

            if (in_array($normalised, $expected, true)) {
                $score += $points;
            }
        }

        return round($score, 2);
    }

    private function normaliseAnswer(mixed $value): string
    {
        return Str::lower(trim((string) $value));
    }
}
