<?php

namespace App\Http\Controllers;

use App\Models\Lesson;
use App\Models\LessonFile;
use App\Models\Section;
use App\Support\LmsNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class LessonController extends Controller
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
    private const TERM_ORDER_SQL = "CASE term WHEN 'Preliminaries' THEN 1 WHEN 'Midterm' THEN 2 WHEN 'Semi-finals' THEN 3 WHEN 'Finals' THEN 4 ELSE 5 END";

    public function index(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/lessons', [
            'section' => $section,
            'activeSection' => [
                'section_id' => $section->section_id,
                'code' => $section->code,
                'subject' => $section->subject,
            ],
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
            'lessons' => $section->lessons()
                ->with('files')
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('lesson_no')
                ->orderBy('created_at')
                ->get(),
        ]);
    }

    public function create(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/lesson-form-page', [
            'section' => $section,
            'activeSection' => [
                'section_id' => $section->section_id,
                'code' => $section->code,
                'subject' => $section->subject,
            ],
            'lesson' => null,
        ]);
    }

    public function edit(Request $request, Section $section, Lesson $lesson): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureLessonBelongsToInstructor($lesson, $instructor->instructor_id);
        abort_unless((int) $lesson->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course', 'enrollments']);
        $lesson->load('files');

        return Inertia::render('instructor/lesson-form-page', [
            'section' => $section,
            'activeSection' => [
                'section_id' => $section->section_id,
                'code' => $section->code,
                'subject' => $section->subject,
            ],
            'lesson' => $lesson,
        ]);
    }

    public function store(Request $request, LmsNotificationService $notifications): RedirectResponse
    {
        $validated = $request->validate([
            'section_id'       => ['required', 'integer', 'exists:sections,section_id'],
            'subject_id'       => ['nullable', 'integer', 'exists:subjects,subject_id'],
            'term'             => ['required', 'string', Rule::in(self::TERMS)],
            'lesson_no'        => ['nullable', 'integer', 'min:1'],
            'title'            => ['required', 'string', 'max:255'],
            'published_at'     => ['nullable', 'date'],
            'lesson_material'  => ['nullable', 'file', 'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,mp4,mov,avi,wmv', 'max:46080'],
            'embed_code'       => ['nullable', 'string'],
            'description'      => ['nullable', 'string'],
        ]);

        $instructor = $this->instructorFor($request);
        $section = Section::findOrFail($validated['section_id']);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        unset($validated['lesson_material']);

        $lesson = Lesson::create([
            ...$validated,
            'instructor_id' => $instructor->instructor_id,
        ]);

        $this->storeLessonMaterial($request, $lesson);
        $this->audit('lesson.created', $lesson);

        if ($lesson->published_at) {
            $notifications->createForSectionStudents(
                $section,
                'lesson.published',
                "New Lesson: {$lesson->title}",
                "A new lesson has been posted in {$section->code}.",
                "/lms/classes/{$section->section_id}/lessons"
            );
        }

        return redirect()->route('instructor.classes.lessons', ["section" => $section->section_id])->with($this->modalFlash('Lesson', 'create', "Lesson {$lesson->title} was created successfully."));
    }

    public function update(Request $request, Lesson $lesson): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureLessonBelongsToInstructor($lesson, $instructor->instructor_id);

        $validated = $request->validate([
            'subject_id'       => ['nullable', 'integer', 'exists:subjects,subject_id'],
            'term'             => ['required', 'string', Rule::in(self::TERMS)],
            'lesson_no'        => ['nullable', 'integer', 'min:1'],
            'title'            => ['required', 'string', 'max:255'],
            'published_at'     => ['nullable', 'date'],
            'lesson_material'  => ['nullable', 'file', 'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,mp4,mov,avi,wmv', 'max:46080'],
            'embed_code'       => ['nullable', 'string'],
            'description'      => ['nullable', 'string'],
        ]);

        unset($validated['lesson_material']);
        $lesson->update($validated);
        $this->storeLessonMaterial($request, $lesson);
        $this->audit('lesson.updated', $lesson);

        return redirect()->route('instructor.classes.lessons', ["section" => $lesson->section_id])->with($this->modalFlash('Lesson', 'update', "Lesson {$lesson->title} was updated successfully."));
    }

    public function destroy(Request $request, Lesson $lesson): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureLessonBelongsToInstructor($lesson, $instructor->instructor_id);

        $lessonTitle = $lesson->title;
        $lesson->loadMissing('files');

        foreach ($lesson->files as $file) {
            $this->deletePublicFile($file->url);
            $file->delete();
        }

        $lesson->delete();
        $this->audit('lesson.deleted', null, ['title' => $lessonTitle]);

        return back()->with($this->modalFlash('Lesson', 'delete', "Lesson {$lessonTitle} was deleted successfully."));
    }

    public function copy(Request $request, Lesson $lesson): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureLessonBelongsToInstructor($lesson, $instructor->instructor_id);

        $validated = $request->validate([
            'section_ids' => ['required', 'array', 'min:1'],
            'section_ids.*' => ['integer', 'exists:sections,section_id'],
        ]);

        $sections = Section::query()
            ->whereIn('section_id', $validated['section_ids'])
            ->where('instructor_id', $instructor->instructor_id)
            ->get();

        foreach ($sections as $section) {
            $copy = $lesson->replicate();
            $copy->section_id = $section->section_id;
            $copy->subject_id = $section->subject_id ?? $lesson->subject_id;
            $copy->instructor_id = $instructor->instructor_id;
            $copy->save();

            foreach ($lesson->files as $file) {
                LessonFile::create([
                    'lesson_id' => $copy->lesson_id,
                    'url' => $file->url,
                    'original_name' => $file->original_name,
                    'uploaded_by' => $request->user()->user_id,
                ]);
            }
        }

        $this->audit('lesson.copied', $lesson, ['target_sections' => $sections->pluck('section_id')->toArray()]);

        return back()->with($this->modalFlash('Lesson', 'copy', "Lesson {$lesson->title} was copied to {$sections->count()} section(s) successfully."));
    }

    private function instructorFor(Request $request)
    {
        $instructor = $request->user()->resolvedInstructorProfile();

        abort_unless($instructor, 403);

        return $instructor;
    }

    private function ensureSectionBelongsToInstructor(Section $section, int $instructorId): void
    {
        abort_unless((int) $section->instructor_id === $instructorId, 403);
    }

    private function ensureLessonBelongsToInstructor(Lesson $lesson, int $instructorId): void
    {
        abort_unless((int) $lesson->instructor_id === $instructorId, 403);
    }

    private function storeLessonMaterial(Request $request, Lesson $lesson): void
    {
        if (!$request->hasFile('lesson_material')) {
            return;
        }

        $file = $request->file('lesson_material');
        $path = $file->store('lesson-materials', 'public');

        $lesson->files()->create([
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
