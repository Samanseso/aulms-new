<?php

namespace App\Http\Controllers;

use App\Models\Section;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class InstructorClassTabController extends Controller
{
    public function attendance(Request $request, Section $section): Response
    {
        return $this->renderTab($request, $section, 'Attendance', 'attendance', $this->attendanceItems($section));
    }

    public function writtenWorks(Request $request, Section $section): Response
    {
        return $this->renderTab($request, $section, 'Written Works', 'written-works', $this->activityItems($section));
    }

    public function quiz(Request $request, Section $section): Response
    {
        return $this->renderTab($request, $section, 'Quiz', 'quiz', $this->quizItems($section, false));
    }

    public function exam(Request $request, Section $section): Response
    {
        return $this->renderTab($request, $section, 'Exam', 'exam', $this->quizItems($section, true));
    }

    public function forum(Request $request, Section $section): Response
    {
        return $this->renderTab($request, $section, 'Forum', 'forum', []);
    }

    private function renderTab(Request $request, Section $section, string $title, string $tab, array $items): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments']);

        return Inertia::render('instructor/class-tab', [
            'section' => $section,
            'activeSection' => [
                'section_id' => $section->section_id,
                'code' => $section->code,
                'subject' => $section->subject,
            ],
            'title' => $title,
            'tab' => $tab,
            'items' => $items,
        ]);
    }

    private function activityItems(Section $section): array
    {
        if (! Schema::hasTable('activities')) {
            return [];
        }

        $query = DB::table('activities');

        if (Schema::hasColumn('activities', 'section_subject_id')) {
            $sectionSubjectIds = $this->sectionSubjectIds($section);

            if ($sectionSubjectIds->isEmpty()) {
                return [];
            }

            $query->whereIn('section_subject_id', $sectionSubjectIds);
        }

        return $query
            ->orderBy($this->columnOrFallback('activities', 'due_date', 'created_at'))
            ->limit(100)
            ->get()
            ->map(fn ($activity) => [
                'id' => $activity->id ?? null,
                'title' => $activity->title ?? 'Activity',
                'description' => $activity->description ?? null,
                'meta' => $this->formatDate($activity->due_date ?? null, 'Due'),
                'badge' => $activity->grading_period ?? $activity->classwork_type ?? 'Activity',
            ])
            ->all();
    }

    private function attendanceItems(Section $section): array
    {
        if (! Schema::hasTable('attendance_records')) {
            return [];
        }

        return DB::table('attendance_records')
            ->where('section_id', $section->section_id)
            ->select('meeting_at', 'term', 'title')
            ->groupBy('meeting_at', 'term', 'title')
            ->orderBy('meeting_at')
            ->limit(100)
            ->get()
            ->map(fn ($attendance, $index) => [
                'id' => $index + 1,
                'title' => $attendance->title ?? 'Attendance',
                'description' => null,
                'meta' => $this->formatDate($attendance->meeting_at ?? null, 'Date'),
                'badge' => $attendance->term ?? 'Attendance',
            ])
            ->all();
    }

    private function quizItems(Section $section, bool $examOnly): array
    {
        if (! Schema::hasTable('quizzes')) {
            return [];
        }

        $query = DB::table('quizzes');

        if (Schema::hasColumn('quizzes', 'section_model_id')) {
            $query->where('section_model_id', $section->section_id);
        }

        if (Schema::hasColumn('quizzes', 'classwork_type')) {
            $examOnly
                ? $query->where('classwork_type', 'exam')
                : $query->where(function ($query) {
                    $query->whereNull('classwork_type')->orWhere('classwork_type', '!=', 'exam');
                });
        }

        return $query
            ->orderBy($this->columnOrFallback('quizzes', 'due_date', 'created_at'))
            ->limit(100)
            ->get()
            ->map(fn ($quiz) => [
                'id' => $quiz->id ?? null,
                'title' => $quiz->title ?? ($examOnly ? 'Exam' : 'Quiz'),
                'description' => $quiz->description ?? null,
                'meta' => $this->formatDate($quiz->due_date ?? null, 'Due'),
                'badge' => isset($quiz->status) ? (string) $quiz->status : ($examOnly ? 'Exam' : 'Quiz'),
            ])
            ->all();
    }

    private function sectionSubjectIds(Section $section)
    {
        if (! Schema::hasTable('section_subject') || ! Schema::hasColumn('section_subject', 'section_model_id')) {
            return collect();
        }

        $idColumn = Schema::hasColumn('section_subject', 'id')
            ? 'id'
            : (Schema::hasColumn('section_subject', 'section_subject_id') ? 'section_subject_id' : null);

        if (! $idColumn) {
            return collect();
        }

        return DB::table('section_subject')
            ->where('section_model_id', $section->section_id)
            ->pluck($idColumn);
    }

    private function columnOrFallback(string $table, string $column, string $fallback): string
    {
        if (Schema::hasColumn($table, $column)) {
            return $column;
        }

        if (Schema::hasColumn($table, $fallback)) {
            return $fallback;
        }

        return 'id';
    }

    private function formatDate(?string $value, string $label): ?string
    {
        if (! $value) {
            return null;
        }

        return "{$label}: ".date('M j, Y', strtotime($value));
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
}
