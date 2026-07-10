<?php

namespace App\Http\Controllers;

use App\Models\ClassResource;
use App\Models\Section;
use App\Support\LmsNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ClassResourceController extends Controller
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
    private const RESOURCE_TYPES = ['file', 'link', 'pdf', 'video'];
    private const TERM_ORDER_SQL = "CASE term WHEN 'Preliminaries' THEN 1 WHEN 'Midterm' THEN 2 WHEN 'Semi-finals' THEN 3 WHEN 'Finals' THEN 4 ELSE 5 END";

    public function index(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/resources', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'sections' => $this->sectionsFor($instructor->instructor_id),
            'resources' => $section->classResources()
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('resource_no')
                ->orderBy('created_at')
                ->get(),
        ]);
    }

    public function create(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/resource-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'resource' => null,
        ]);
    }

    public function edit(Request $request, Section $section, ClassResource $resource): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        $this->ensureResourceBelongsToInstructor($resource, $instructor->instructor_id);
        abort_unless((int) $resource->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/resource-form-page', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'resource' => $resource,
        ]);
    }

    public function store(Request $request, LmsNotificationService $notifications): RedirectResponse
    {
        $validated = $request->validate($this->rules());

        $instructor = $this->instructorFor($request);
        $section = Section::findOrFail($validated['section_id']);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        unset($validated['resource_file']);

        $resource = ClassResource::create([
            ...$validated,
            'instructor_id' => $instructor->instructor_id,
        ]);

        $this->storeFile($request, $resource);
        $this->audit('resource.created', $resource);

        if ($resource->status === 'published') {
            $notifications->createForSectionStudents(
                $section,
                'resource.published',
                "New Resource: {$resource->title}",
                "A new resource has been posted in {$section->code}.",
                "/lms/classes/{$section->section_id}/resources"
            );
        }

        return redirect()->route('instructor.classes.resources', ["section" => $section->section_id])->with($this->modalFlash('Resource', 'create', "Resource {$resource->title} was created successfully."));
    }

    public function update(Request $request, ClassResource $resource): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureResourceBelongsToInstructor($resource, $instructor->instructor_id);

        $validated = $request->validate($this->rules(false));
        unset($validated['resource_file']);

        $resource->update($validated);
        $this->storeFile($request, $resource);
        $this->audit('resource.updated', $resource);

        return redirect()->route('instructor.classes.resources', ["section" => $resource->section_id])->with($this->modalFlash('Resource', 'update', "Resource {$resource->title} was updated successfully."));
    }

    public function destroy(Request $request, ClassResource $resource): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureResourceBelongsToInstructor($resource, $instructor->instructor_id);

        $resourceTitle = $resource->title;
        $resource->delete();
        $this->audit('resource.deleted', null, ['title' => $resourceTitle]);

        return back()->with($this->modalFlash('Resource', 'delete', "Resource {$resourceTitle} was deleted successfully."));
    }

    public function copy(Request $request, ClassResource $resource): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureResourceBelongsToInstructor($resource, $instructor->instructor_id);

        $validated = $request->validate([
            'section_ids' => ['required', 'array', 'min:1'],
            'section_ids.*' => ['integer', 'exists:sections,section_id'],
        ]);

        $sections = Section::query()
            ->whereIn('section_id', $validated['section_ids'])
            ->where('instructor_id', $instructor->instructor_id)
            ->get();

        foreach ($sections as $section) {
            $copy = $resource->replicate();
            $copy->section_id = $section->section_id;
            $copy->subject_id = $section->subject_id ?? $resource->subject_id;
            $copy->instructor_id = $instructor->instructor_id;
            $copy->save();
        }

        $this->audit('resource.copied', $resource, ['target_sections' => $sections->pluck('section_id')->toArray()]);

        return back()->with($this->modalFlash('Resource', 'copy', "Resource {$resource->title} was copied to {$sections->count()} section(s) successfully."));
    }

    private function rules(bool $withSection = true): array
    {
        return [
            ...($withSection ? ['section_id' => ['required', 'integer', 'exists:sections,section_id']] : []),
            'subject_id' => ['required', 'integer', 'exists:subjects,subject_id'],
            'term' => ['required', 'string', Rule::in(self::TERMS)],
            'resource_no' => ['required', 'integer', 'min:1'],
            'title' => ['required', 'string', 'max:255'],
            'resource_type' => ['required', 'string', Rule::in(self::RESOURCE_TYPES)],
            'description' => ['nullable', 'string'],
            'url' => ['nullable', 'url', 'max:2048'],
            'published_at' => ['nullable', 'date'],
            'status' => ['required', 'string', Rule::in(['draft', 'published'])],
            'resource_file' => ['nullable', 'file', 'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,jpg,jpeg,png,mp4,mov,avi,wmv', 'max:46080'],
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

    private function ensureResourceBelongsToInstructor(ClassResource $resource, int $instructorId): void
    {
        $resource->loadMissing('section');

        abort_unless(
            (int) $resource->instructor_id === $instructorId
                || (int) $resource->section?->instructor_id === $instructorId,
            403
        );
    }

    private function storeFile(Request $request, ClassResource $resource): void
    {
        if (! $request->hasFile('resource_file')) {
            return;
        }

        $file = $request->file('resource_file');
        $path = $file->store('class-resources', 'public');

        $resource->update([
            'url' => Storage::url($path),
            'original_name' => $file->getClientOriginalName(),
        ]);
    }
}
