<?php

namespace App\Http\Controllers;

use App\Models\Quiz;
use App\Models\QuizQuestion;
use App\Models\Response as QuizResponse;
use App\Models\Section;
use App\Support\LmsAnalyticsService;
use App\Support\LmsNotificationService;
use App\Support\QuizScoringService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class QuizController extends Controller
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
    private const TYPES = ['quiz', 'exam'];
    private const TERM_ORDER_SQL = "CASE term WHEN 'Preliminaries' THEN 1 WHEN 'Midterm' THEN 2 WHEN 'Semi-finals' THEN 3 WHEN 'Finals' THEN 4 ELSE 5 END";

    public function quiz(Request $request, Section $section): Response
    {
        return $this->indexFor($request, $section, 'quiz', 'Quiz');
    }

    public function exam(Request $request, Section $section): Response
    {
        return $this->indexFor($request, $section, 'exam', 'Exam');
    }

    public function createQuiz(Request $request, Section $section): Response
    {
        return $this->createFor($request, $section, 'quiz', 'Quiz');
    }

    public function createExam(Request $request, Section $section): Response
    {
        return $this->createFor($request, $section, 'exam', 'Exam');
    }

    public function editQuiz(Request $request, Section $section, Quiz $quiz): Response
    {
        return $this->editFor($request, $section, $quiz, 'quiz', 'Quiz');
    }

    public function editExam(Request $request, Section $section, Quiz $quiz): Response
    {
        return $this->editFor($request, $section, $quiz, 'exam', 'Exam');
    }

    public function showQuiz(Request $request, Section $section, Quiz $quiz, LmsAnalyticsService $analytics): Response
    {
        return $this->showFor($request, $section, $quiz, 'quiz', 'Quiz', $analytics);
    }

    public function showExam(Request $request, Section $section, Quiz $quiz, LmsAnalyticsService $analytics): Response
    {
        return $this->showFor($request, $section, $quiz, 'exam', 'Exam', $analytics);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate($this->rules());

        $instructor = $this->instructorFor($request);
        $section = Section::findOrFail($validated['section_id']);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $quiz = Quiz::create([
            ...$validated,
            'course_id' => $section->course_id,
            'instructor_id' => $instructor->instructor_id,
            'randomize_questions' => (bool) ($validated['randomize_questions'] ?? false),
            'show_results_immediately' => (bool) ($validated['show_results_immediately'] ?? false),
        ]);
        $this->audit('quiz.created', $quiz, ['title' => $quiz->title, 'type' => $quiz->type]);

        return redirect()->route($quiz->type === 'exam' ? 'instructor.classes.exam' : 'instructor.classes.quiz.questions', [
            "section" => $section->section_id,
            "quiz"    => $quiz->quiz_id,
        ])
        ->with($this->modalFlash($quiz->type === 'exam' ? 'Exam' : 'Quiz', 'create', "{$quiz->title} was created successfully. You can add questions now."));
    }

    public function update(Request $request, Quiz $quiz): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);

        $validated = $request->validate($this->rules(false));
        $validated['randomize_questions'] = (bool) ($validated['randomize_questions'] ?? false);
        $validated['show_results_immediately'] = (bool) ($validated['show_results_immediately'] ?? false);
        $quiz->update($validated);
        $this->audit('quiz.updated', $quiz, ['title' => $quiz->title]);

        return redirect()->route($quiz->type === 'exam' ? 'instructor.classes.exam' : 'instructor.classes.quiz', ["section" => $quiz->section_id])->with($this->modalFlash($quiz->type === 'exam' ? 'Exam' : 'Quiz', 'update', "{$quiz->title} was updated successfully."));
    }

    public function destroy(Request $request, Quiz $quiz): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);

        $quizTitle = $quiz->title;
        $quizType = $quiz->type === 'exam' ? 'Exam' : 'Quiz';

        DB::transaction(function () use ($quiz) {
            $quiz->loadMissing('questions');

            foreach ($quiz->questions as $question) {
                $this->deletePublicFile($question->media_url);
                $question->delete();
            }

            $quiz->delete();
        });
        $this->audit('quiz.deleted', $quiz, ['title' => $quizTitle]);

        return back()->with($this->modalFlash($quizType, 'delete', "{$quizTitle} was deleted successfully."));
    }

    public function copy(Request $request, Quiz $quiz): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);

        $validated = $request->validate([
            'section_ids' => ['required', 'array', 'min:1'],
            'section_ids.*' => ['integer', 'exists:sections,section_id'],
        ]);

        $sections = Section::query()
            ->whereIn('section_id', $validated['section_ids'])
            ->where('instructor_id', $instructor->instructor_id)
            ->get();

        foreach ($sections as $section) {
            $copy = $quiz->replicate();
            $copy->section_id = $section->section_id;
            $copy->course_id = $section->course_id ?? $quiz->course_id;
            $copy->instructor_id = $instructor->instructor_id;
            $copy->save();

            foreach ($quiz->questions as $question) {
                $questionCopy = $question->replicate();
                $questionCopy->quiz_id = $copy->quiz_id;
                $questionCopy->save();
            }
        }

        return back()->with($this->modalFlash($quiz->type === 'exam' ? 'Exam' : 'Quiz', 'copy', "{$quiz->title} was copied to {$sections->count()} section(s) successfully."));
    }

    public function questions(Request $request, Section $section, Quiz $quiz): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);
        abort_unless((int) $quiz->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course', 'enrollments']);
        $quiz->load('questions');

        return Inertia::render('instructor/quiz-questions', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'quiz' => $quiz,
            'questions' => $quiz->questions,
            'assessmentType' => $quiz->type,
            'title' => $quiz->type === 'exam' ? 'Exam' : 'Quiz',
        ]);
    }

    public function storeQuestion(Request $request, Quiz $quiz): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);

        $validated = $request->validate($this->questionRules());
        unset($validated['media_file']);

        $question = QuizQuestion::create([
            'quiz_id' => $quiz->quiz_id,
            'sort_order' => $quiz->questions()->max('sort_order') + 1,
            'type' => $validated['question_type'],
            'prompt' => $validated['question_text'],
            'points' => $validated['points'],
            'options' => $this->stringList($validated['options'] ?? []),
            'answer_key' => $this->stringList($validated['answer_key'] ?? []),
            'min_words' => $validated['min_words'] ?? null,
            'max_words' => $validated['max_words'] ?? null,
            'is_required' => true,
        ]);

        $this->storeQuestionMedia($request, $question);
        $this->syncTotalPoints($quiz);

        return back()->with($this->modalFlash('Question', 'create', 'Question was added successfully.'));
    }

    public function updateQuestion(Request $request, QuizQuestion $question): RedirectResponse
    {
        $question->loadMissing('quiz');
        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($question->quiz, $instructor->instructor_id);

        $validated = $request->validate($this->questionRules());
        unset($validated['media_file']);
        $question->update([
            'type' => $validated['question_type'],
            'prompt' => $validated['question_text'],
            'points' => $validated['points'],
            'options' => $this->stringList($validated['options'] ?? []),
            'answer_key' => $this->stringList($validated['answer_key'] ?? []),
            'min_words' => $validated['min_words'] ?? null,
            'max_words' => $validated['max_words'] ?? null,
        ]);

        $this->storeQuestionMedia($request, $question);
        $this->syncTotalPoints($question->quiz);

        return back()->with($this->modalFlash('Question', 'update', 'Question was updated successfully.'));
    }

    public function destroyQuestion(Request $request, QuizQuestion $question): RedirectResponse
    {
        $question->loadMissing('quiz');
        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($question->quiz, $instructor->instructor_id);

        $quiz = $question->quiz;
        $this->deletePublicFile($question->media_url);
        $question->delete();
        $this->syncTotalPoints($quiz);

        return back()->with($this->modalFlash('Question', 'delete', 'Question was deleted successfully.'));
    }

    public function reorderQuestions(Request $request, Quiz $quiz): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);

        $validated = $request->validate([
            'question_ids' => ['required', 'array', 'min:1'],
            'question_ids.*' => ['required', 'integer', 'exists:quiz_questions,question_id'],
        ]);

        $questionIds = collect($validated['question_ids'])->map(fn ($id) => (int) $id)->values();
        $existingIds = $quiz->questions()->pluck('question_id')->map(fn ($id) => (int) $id)->values();

        abort_unless($questionIds->sort()->values()->all() === $existingIds->sort()->values()->all(), 422);

        DB::transaction(function () use ($questionIds) {
            foreach ($questionIds as $index => $questionId) {
                QuizQuestion::query()
                    ->where('question_id', $questionId)
                    ->update(['sort_order' => $index + 1]);
            }
        });

        return back()->with($this->modalFlash('Questions', 'update', 'Question order was saved successfully.'));
    }

    public function postToStudents(Request $request, Quiz $quiz, LmsNotificationService $notifications): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);

        $quiz->update(['status' => 'published']);
        $quiz->loadMissing('section');
        $this->audit('quiz.published', $quiz, ['title' => $quiz->title]);

        if ($quiz->section) {
            $assessmentTitle = $quiz->type === 'exam' ? 'Exam' : 'Quiz';

            $notifications->createForSectionStudents(
                $quiz->section,
                'assessment_published',
                "{$assessmentTitle} posted: {$quiz->title}",
                "{$assessmentTitle} #{$quiz->quiz_no} is now available.",
                "/lms/classes/{$quiz->section_id}/{$quiz->type}/{$quiz->quiz_id}"
            );
        }

        return back()->with($this->modalFlash($quiz->type === 'exam' ? 'Exam' : 'Quiz', 'publish', "{$quiz->title} was posted to students successfully."));
    }

    public function gradeResponse(Request $request, QuizResponse $response, QuizScoringService $scoring, LmsNotificationService $notifications): RedirectResponse
    {
        $response->loadMissing('quiz.section');
        $quiz = $response->quiz;
        abort_unless($quiz, 404);

        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);

        $validated = $request->validate([
            'manual_scores' => ['nullable', 'array'],
            'manual_scores.*' => ['nullable', 'numeric', 'min:0'],
            'manual_feedback' => ['nullable', 'string', 'max:5000'],
        ]);

        $manualScores = $validated['manual_scores'] ?? [];
        $meta = $response->meta ?? [];
        $answers = is_array($meta['answers'] ?? null) ? $meta['answers'] : [];
        $finalScore = $scoring->finalScore($quiz, $answers, $manualScores);

        $response->update([
            'score' => $finalScore,
            'meta' => [
                ...$meta,
                'objective_score' => $scoring->objectiveScore($quiz, $answers),
                'manual_scores' => $manualScores,
                'manual_feedback' => $validated['manual_feedback'] ?? null,
                'manual_review_required' => false,
                'reviewed_by' => $request->user()->user_id,
                'reviewed_at' => now()->toDateTimeString(),
                'total_points' => $quiz->questions()->sum('points'),
            ],
        ]);
        $this->audit('quiz_response.graded', $response, ['quiz_id' => $quiz->quiz_id, 'score' => $finalScore]);

        $notifications->createForUser(
            $response->user_id,
            'assessment_graded',
            ($quiz->type === 'exam' ? 'Exam' : 'Quiz').' graded: '.$quiz->title,
            "Your score is {$finalScore} / {$quiz->total_points}.",
            "/lms/classes/{$quiz->section_id}/{$quiz->type}/{$quiz->quiz_id}"
        );

        return back()->with($this->modalFlash('Quiz response', 'grade', 'Quiz response was graded successfully.'));
    }

    public function finalize(Request $request, Quiz $quiz): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);

        $validated = $request->validate([
            'total_points' => ['required', 'numeric', 'min:0'],
            'status' => ['nullable', 'string', Rule::in(['draft', 'published', 'closed'])],
        ]);

        $quiz->update([
            'total_points' => $validated['total_points'],
            'status' => $validated['status'] ?? $quiz->status ?? 'published',
        ]);

        return redirect()->route($quiz->type === 'exam' ? 'instructor.classes.exam' : 'instructor.classes.quiz', ["section" => $quiz->section_id])->with($this->modalFlash($quiz->type === 'exam' ? 'Exam' : 'Quiz', 'finalize', "{$quiz->title} was finalized successfully."));
    }

    private function indexFor(Request $request, Section $section, string $type, string $title): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/quizzes', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'sections' => $this->sectionsFor($instructor->instructor_id),
            'quizzes' => $section->quizzes()
                ->where('type', $type)
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('quiz_no')
                ->orderBy('created_at')
                ->get(),
            'assessmentType' => $type,
            'title' => $title,
        ]);
    }

    private function createFor(Request $request, Section $section, string $type, string $title): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/quiz-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'quiz' => null,
            'assessmentType' => $type,
            'title' => $title,
        ]);
    }

    private function editFor(Request $request, Section $section, Quiz $quiz, string $type, string $title): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);
        abort_unless((int) $quiz->section_id === (int) $section->section_id && $quiz->type === $type, 404);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/quiz-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'quiz' => $quiz,
            'assessmentType' => $type,
            'title' => $title,
        ]);
    }

    private function showFor(Request $request, Section $section, Quiz $quiz, string $type, string $title, LmsAnalyticsService $analytics): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureQuizBelongsToInstructor($quiz, $instructor->instructor_id);
        abort_unless((int) $quiz->section_id === (int) $section->section_id && $quiz->type === $type, 404);

        $section->load(['subject', 'course', 'enrollments.student']);
        $quiz->load('questions');

        $students = $section->enrollments->pluck('student')->filter()->values();
        $userIds = $students->pluck('user_id')->filter()->values();

        $responses = collect();

        if ($userIds->isNotEmpty()) {
            $allResponses = QuizResponse::query()
                ->where('quiz_id', $quiz->quiz_id)
                ->whereIn('user_id', $userIds)
                ->orderByDesc((new QuizResponse())->getKeyName())
                ->get();

            $attemptCounts = $allResponses
                ->groupBy('user_id')
                ->map(fn ($items) => $items->count());

            $responses = $allResponses
                ->unique('user_id')
                ->map(function (QuizResponse $response) use ($attemptCounts) {
                    $response->setAttribute('attempts_count', $attemptCounts->get($response->user_id, 1));

                    return $response;
                })
                ->values();
        }

        return Inertia::render('instructor/quiz-detail', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'quiz' => $quiz,
            'students' => $students,
            'responses' => $responses,
            'assessmentType' => $type,
            'title' => $title,
            'analytics' => $analytics->quizAnalytics($quiz),
        ]);
    }

    private function rules(bool $withSection = true): array
    {
        return [
            ...($withSection ? ['section_id' => ['required', 'integer', 'exists:sections,section_id']] : []),
            'type' => ['required', 'string', Rule::in(self::TYPES)],
            'term' => ['required', 'string', Rule::in(self::TERMS)],
            'quiz_no' => ['required', 'integer', 'min:1'],
            'show_results_after_days' => ['nullable', 'integer', 'min:0'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'instructions' => ['nullable', 'string'],
            'status' => ['required', 'string', Rule::in(['draft', 'published', 'closed'])],
            'opens_at' => ['nullable', 'date'],
            'closes_at' => ['nullable', 'date'],
            'time_limit_minutes' => ['nullable', 'integer', 'min:0'],
            'attempts_allowed' => ['nullable', 'integer', 'min:1'],
            'total_points' => ['nullable', 'numeric', 'min:0'],
            'randomize_questions' => ['boolean'],
            'show_results_immediately' => ['boolean'],
        ];
    }

    private function questionRules(): array
    {
        return [
            'question_type' => ['required', 'string', Rule::in(['multiple_choice', 'identification', 'enumeration', 'essay'])],
            'question_text' => ['required', 'string'],
            'points' => ['required', 'numeric', 'min:0'],
            'options' => ['nullable', 'array'],
            'options.*' => ['nullable', 'string'],
            'answer_key' => ['nullable', 'array'],
            'answer_key.*' => ['nullable', 'string'],
            'media_file' => ['nullable', 'file', 'mimes:jpg,jpeg,png,gif,webp,mp3,wav,ogg,m4a,mp4', 'max:20480'],
            'min_words' => ['nullable', 'integer', 'min:0'],
            'max_words' => ['nullable', 'integer', 'min:0'],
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

    private function ensureQuizBelongsToInstructor(Quiz $quiz, int $instructorId): void
    {
        $quiz->loadMissing('section');

        abort_unless(
            (int) $quiz->instructor_id === $instructorId
                || (int) $quiz->section?->instructor_id === $instructorId,
            403
        );
    }

    private function stringList(array $values): array
    {
        return array_values(array_filter(array_map(fn ($value) => trim((string) $value), $values), fn ($value) => $value !== ''));
    }

    private function syncTotalPoints(Quiz $quiz): void
    {
        $quiz->update([
            'total_points' => $quiz->questions()->sum('points'),
        ]);
    }

    private function storeQuestionMedia(Request $request, QuizQuestion $question): void
    {
        if (! $request->hasFile('media_file')) {
            return;
        }

        $file = $request->file('media_file');
        $path = $file->store('quiz-question-media', 'public');
        $this->deletePublicFile($question->media_url);

        $question->update([
            'media_url' => Storage::url($path),
            'media_original_name' => $file->getClientOriginalName(),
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
