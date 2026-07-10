<?php

namespace App\Http\Controllers;

use App\Models\ForumTopic;
use App\Models\ForumPost;
use App\Models\Section;
use App\Support\LmsNotificationService;
use App\Events\NewForumPost;
use Illuminate\Support\Str;
use Illuminate\Http\JsonResponse;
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
                ->with(['posts.user'])
                ->orderByDesc('is_pinned')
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

    public function store(Request $request, LmsNotificationService $notifications): RedirectResponse
    {
        $validated = $request->validate($this->rules());

        $instructor = $this->instructorFor($request);
        $section = Section::findOrFail($validated['section_id']);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $forumTopic = ForumTopic::create([
            ...$validated,
            'instructor_id' => $instructor->instructor_id,
        ]);
        $this->audit('forum_topic.created', $forumTopic, ['title' => $forumTopic->title]);

        $notifications->createForSectionStudents(
            $section,
            'forum_topic_created',
            "New Forum Topic: {$forumTopic->title}",
            "A new forum topic has been posted in {$section->code}.",
            "/lms/classes/{$section->section_id}/forum"
        );

        return redirect()->route('instructor.classes.forum', ["section" => $section->section_id])->with($this->modalFlash('Forum topic', 'create', "Forum topic {$forumTopic->title} was created successfully."));
    }

    public function update(Request $request, ForumTopic $forumTopic): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);

        $forumTopic->update($request->validate($this->rules(false)));
        $this->audit('forum_topic.updated', $forumTopic, ['title' => $forumTopic->title]);

        return redirect()->route('instructor.classes.forum', ["section" => $forumTopic->section_id])->with($this->modalFlash('Forum topic', 'update', "Forum topic {$forumTopic->title} was updated successfully."));
    }

    public function destroy(Request $request, ForumTopic $forumTopic): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);

        $forumTopicTitle = $forumTopic->title;
        $forumTopic->delete();
        $this->audit('forum_topic.deleted', $forumTopic, ['title' => $forumTopicTitle]);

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

    public function posts(Request $request, Section $section, ForumTopic $forumTopic): JsonResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);
        abort_unless((int) $forumTopic->section_id === (int) $section->section_id, 404);

        return response()->json([
            'posts' => $this->forumPostRows($forumTopic),
        ]);
    }

    public function storePost(Request $request, Section $section, ForumTopic $forumTopic, LmsNotificationService $notifications): RedirectResponse|JsonResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);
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
            return back()->with($this->modalFlash('Forum message', 'create', 'Message was posted successfully.'));
        }

        $post = ForumPost::create([
            'forum_topic_id' => $forumTopic->forum_topic_id,
            'user_id' => $request->user()->user_id,
            'message' => $validated['message'],
        ]);
        $post->load('user');
        $this->audit('forum_post.created_by_instructor', $post, ['forum_topic_id' => $forumTopic->forum_topic_id]);

        broadcast(new NewForumPost($forumTopic->forum_topic_id, $post->toArray()))->toOthers();

        // Notify all students in the section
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

        return back()->with($this->modalFlash('Forum message', 'create', 'Message was posted successfully.'));
    }

    public function updatePost(Request $request, Section $section, ForumTopic $forumTopic, ForumPost $forumPost): RedirectResponse|JsonResponse
    {
        $this->ensureInstructorCanManagePost($request, $section, $forumTopic, $forumPost);

        $validated = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $forumPost->update(['message' => $validated['message']]);
        $forumPost->load('user');
        $this->audit('forum_post.updated_by_instructor', $forumPost, ['forum_topic_id' => $forumTopic->forum_topic_id]);

        if ($request->expectsJson()) {
            return response()->json($forumPost);
        }

        return back()->with($this->modalFlash('Forum message', 'update', 'Message was updated successfully.'));
    }

    public function destroyPost(Request $request, Section $section, ForumTopic $forumTopic, ForumPost $forumPost): RedirectResponse|JsonResponse
    {
        $this->ensureInstructorCanManagePost($request, $section, $forumTopic, $forumPost);

        $forumPost->delete();
        $this->audit('forum_post.deleted_by_instructor', $forumPost, ['forum_topic_id' => $forumTopic->forum_topic_id]);

        if ($request->expectsJson()) {
            return response()->json(['deleted' => true, 'id' => $forumPost->id]);
        }

        return back()->with($this->modalFlash('Forum message', 'delete', 'Message was deleted successfully.'));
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

    private function ensureTopicBelongsToInstructor(ForumTopic $forumTopic, int $instructorId): void
    {
        $forumTopic->loadMissing('section');

        abort_unless(
            (int) $forumTopic->instructor_id === $instructorId
                || (int) $forumTopic->section?->instructor_id === $instructorId,
            403
        );
    }

    private function ensureInstructorCanManagePost(Request $request, Section $section, ForumTopic $forumTopic, ForumPost $forumPost): void
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);
        abort_unless((int) $forumTopic->section_id === (int) $section->section_id, 404);
        abort_unless((int) $forumPost->forum_topic_id === (int) $forumTopic->forum_topic_id, 404);
    }

    private function forumPostRows(ForumTopic $forumTopic)
    {
        return $forumTopic->posts()
            ->with('user')
            ->orderBy('created_at')
            ->orderBy('id')
            ->get();
    }

    public function pin(Request $request, Section $section, ForumTopic $forumTopic): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureTopicBelongsToInstructor($forumTopic, $instructor->instructor_id);
        abort_unless((int) $forumTopic->section_id === (int) $section->section_id, 404);

        $forumTopic->update([
            'is_pinned' => ! $forumTopic->is_pinned,
        ]);

        $action = $forumTopic->is_pinned ? 'forum_topic.pinned' : 'forum_topic.unpinned';
        $message = $forumTopic->is_pinned ? 'Forum topic pinned successfully.' : 'Forum topic unpinned successfully.';

        $this->audit($action, $forumTopic, ['title' => $forumTopic->title]);

        return back()->with($this->modalFlash('Forum topic', 'save', $message));
    }
}
