<?php

namespace App\Http\Controllers;

use App\Models\Section;
use App\Support\GradeComputationService;
use App\Support\LmsAnalyticsService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InstructorClassWorkflowController extends Controller
{
    public function classList(Request $request, Section $section): Response
    {
        $this->prepare($request, $section);

        return Inertia::render('instructor/class-list', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'students' => $section->enrollments->pluck('student')->filter()->values(),
        ]);
    }

    public function studentProgress(Request $request, Section $section, LmsAnalyticsService $analytics): Response
    {
        $this->prepare($request, $section);
        $section->loadCount(['lessons', 'activities', 'performanceTasks', 'quizzes']);

        return Inertia::render('instructor/student-progress', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'students' => $section->enrollments->pluck('student')->filter()->values(),
            'counts' => [
                'lessons' => $section->lessons_count,
                'activities' => $section->activities_count,
                'performanceTasks' => $section->performance_tasks_count,
                'quizzes' => $section->quizzes_count,
            ],
            'analytics' => $analytics->sectionAnalytics($section),
        ]);
    }

    public function classRecord(Request $request, Section $section, GradeComputationService $grades): Response
    {
        $this->prepare($request, $section);

        $section->load([
            'activities',
            'performanceTasks.grades',
            'quizzes',
        ]);

        return Inertia::render('instructor/class-record', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'students' => $section->enrollments->pluck('student')->filter()->values(),
            'activities' => $section->activities,
            'performanceTasks' => $section->performanceTasks,
            'quizzes' => $section->quizzes,
            'gradebook' => $grades->sectionGradebook($section),
        ]);
    }

    public function support(Request $request, Section $section): Response
    {
        $this->prepare($request, $section);

        return Inertia::render('instructor/support', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
        ]);
    }

    private function prepare(Request $request, Section $section): void
    {
        $instructor = $request->user()->resolvedInstructorProfile();

        abort_unless($instructor, 403);
        abort_unless((int) $section->instructor_id === (int) $instructor->instructor_id, 403);

        $section->load(['subject', 'course', 'enrollments.student']);
    }

    private function activeSection(Section $section): array
    {
        return [
            'section_id' => $section->section_id,
            'code' => $section->code,
            'subject' => $section->subject,
        ];
    }
}
