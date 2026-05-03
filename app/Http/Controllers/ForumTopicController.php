<?php

namespace App\Http\Controllers;

use App\Models\ForumTopic;
use App\Models\Section;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ForumTopicController extends Controller
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
    private const TERM_ORDER_SQL = "CASE term WHEN 'Preliminaries' THEN 1 WHEN 'Midterm' THEN 2 WHEN 'Semi-finals' THEN 3 WHEN 'Finals' THEN 4 ELSE 5 END";

    public function index(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/forum', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'sections' => $this->sectionsFor($instructor->instructor_id),
            'forumTopics' => $section->forumTopics()
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('topic_no')
                ->orderBy('created_at')
                ->get(),
        ]);
    }

    public function create(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/forum-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'forumTopic' => null,
        ]);
    }

    public function edit(Request $request, Section $section, ForumTopic $forumTopic): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);
        abort_unless((int) $forumTopic->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/forum-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'forumTopic' => $forumTopic,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate($this->rules());

        $instructor = $this->instructorFor($request);
        $section = Section::findOrFail($validated['section_id']);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $forumTopic = ForumTopic::create([
            ...$validated,
            'instructor_id' => $instructor->instructor_id,
        ]);

        return redirect()->route('instructor.classes.forum', ["section" => $section->section_id])->with($this->modalFlash('Forum topic', 'create', "Forum topic {$forumTopic->title} was created successfully."));
    }

    public function update(Request $request, ForumTopic $forumTopic): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);

        $forumTopic->update($request->validate($this->rules(false)));

        return redirect()->route('instructor.classes.forum', ["section" => $forumTopic->section_id])->with($this->modalFlash('Forum topic', 'update', "Forum topic {$forumTopic->title} was updated successfully."));
    }

    public function destroy(Request $request, ForumTopic $forumTopic): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);

        $forumTopicTitle = $forumTopic->title;
        $forumTopic->delete();

        return back()->with($this->modalFlash('Forum topic', 'delete', "Forum topic {$forumTopicTitle} was deleted successfully."));
    }

    public function copy(Request $request, ForumTopic $forumTopic): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);

        $validated = $request->validate([
            'section_ids' => ['required', 'array', 'min:1'],
            'section_ids.*' => ['integer', 'exists:sections,section_id'],
        ]);

        $sections = Section::query()
            ->whereIn('section_id', $validated['section_ids'])
            ->where('instructor_id', $instructor->instructor_id)
            ->get();

        foreach ($sections as $section) {
            $copy = $forumTopic->replicate();
            $copy->section_id = $section->section_id;
            $copy->subject_id = $section->subject_id ?? $forumTopic->subject_id;
            $copy->instructor_id = $instructor->instructor_id;
            $copy->save();
        }

        return back()->with($this->modalFlash('Forum topic', 'copy', "Forum topic {$forumTopic->title} was copied to {$sections->count()} section(s) successfully."));
    }

    private function rules(bool $withSection = true): array
    {
        return [
            ...($withSection ? ['section_id' => ['required', 'integer', 'exists:sections,section_id']] : []),
            'subject_id' => ['required', 'integer', 'exists:subjects,subject_id'],
            'term' => ['required', 'string', Rule::in(self::TERMS)],
            'topic_no' => ['required', 'integer', 'min:1'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'posted_at' => ['nullable', 'date'],
            'closes_at' => ['nullable', 'date'],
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
            ->with(['subject', 'course'])
            ->orderBy('code')
            ->get();
    }

    private function ensureSectionBelongsToInstructor(Section $section, int $instructorId): void
    {
        abort_unless((int) $section->instructor_id === $instructorId, 403);
    }

    private function ensureTopicBelongsToInstructor(ForumTopic $forumTopic, int $instructorId): void
    {
        $forumTopic->loadMissing('section');

        abort_unless(
            (int) $forumTopic->instructor_id === $instructorId
                || (int) $forumTopic->section?->instructor_id === $instructorId,
            403
        );
    }
}
