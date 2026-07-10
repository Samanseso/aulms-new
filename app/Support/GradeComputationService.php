<?php

namespace App\Support;

use App\Models\Activity;
use App\Models\ActivitySubmission;
use App\Models\Attendance;
use App\Models\AttendanceRecord;
use App\Models\PerformanceTask;
use App\Models\PerformanceTaskGrade;
use App\Models\Quiz;
use App\Models\Response as QuizResponse;
use App\Models\Section;
use App\Models\Student;
use Illuminate\Support\Collection;

class GradeComputationService
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];

    private const WEIGHTS = [
        'activities' => 20,
        'quizzes' => 30,
        'performance_tasks' => 40,
        'attendance' => 10,
    ];

    public function studentSummary(Student $student): array
    {
        $sections = Section::query()
            ->whereHas('enrollments', function ($query) use ($student) {
                $query->where('student_id', $student->student_id)
                    ->where(function ($inner) {
                        $inner->whereNull('status')
                            ->orWhere('status', '!=', 'dropped');
                    });
            })
            ->with(['subject', 'course', 'enrollments.student'])
            ->orderBy('code')
            ->get();

        $records = $sections
            ->map(fn (Section $section) => $this->studentSectionSummary($section, $student))
            ->values();

        $gradedRecords = $records->filter(fn (array $record) => $record['overall_grade'] !== null);

        return [
            'weights' => self::WEIGHTS,
            'overall_grade' => $gradedRecords->isNotEmpty()
                ? round($gradedRecords->avg('overall_grade'), 2)
                : null,
            'sections' => $records,
        ];
    }

    public function sectionGradebook(Section $section): array
    {
        $section->loadMissing(['subject', 'course', 'enrollments.student']);

        return [
            'weights' => self::WEIGHTS,
            'students' => $section->enrollments
                ->pluck('student')
                ->filter()
                ->values()
                ->map(fn (Student $student) => $this->studentSectionSummary($section, $student))
                ->values(),
        ];
    }

    public function studentSectionSummary(Section $section, Student $student): array
    {
        $termRows = collect(self::TERMS)
            ->map(fn (string $term) => $this->termSummary($section, $student, $term))
            ->values();

        $gradedTerms = $termRows->filter(fn (array $term) => $term['grade'] !== null);

        return [
            'student' => [
                'student_id' => $student->student_id,
                'student_number' => $student->student_number,
                'name' => trim(implode(' ', array_filter([$student->first_name, $student->middle_name, $student->last_name]))),
                'first_name' => $student->first_name,
                'middle_name' => $student->middle_name,
                'last_name' => $student->last_name,
            ],
            'section' => [
                'section_id' => $section->section_id,
                'code' => $section->code,
                'subject' => $section->subject,
                'course' => $section->course,
            ],
            'terms' => $termRows,
            'overall_grade' => $gradedTerms->isNotEmpty() ? round($gradedTerms->avg('grade'), 2) : null,
        ];
    }

    private function termSummary(Section $section, Student $student, string $term): array
    {
        $components = [
            'activities' => $this->activityComponent($section, $student, $term),
            'quizzes' => $this->quizComponent($section, $student, $term),
            'performance_tasks' => $this->performanceTaskComponent($section, $student, $term),
            'attendance' => $this->attendanceComponent($section, $student, $term),
        ];

        $weighted = 0.0;
        $weightUsed = 0;

        foreach ($components as $key => $component) {
            if ($component['percent'] === null) {
                continue;
            }

            $weight = self::WEIGHTS[$key];
            $weighted += $component['percent'] * ($weight / 100);
            $weightUsed += $weight;
        }

        return [
            'term' => $term,
            'components' => $components,
            'grade' => $weightUsed > 0 ? round(($weighted / $weightUsed) * 100, 2) : null,
        ];
    }

    private function activityComponent(Section $section, Student $student, string $term): array
    {
        $activities = Activity::query()
            ->where('section_id', $section->section_id)
            ->where('term', $term)
            ->where('status', '!=', 'draft')
            ->get(['activity_id', 'max_points']);

        $total = (float) $activities->sum(fn (Activity $activity) => (float) ($activity->max_points ?? 0));

        if ($activities->isEmpty() || $total <= 0) {
            return $this->emptyComponent();
        }

        $scores = ActivitySubmission::query()
            ->whereIn('activity_id', $activities->pluck('activity_id'))
            ->where('student_id', $student->student_id)
            ->where('is_latest', true)
            ->whereNotNull('score')
            ->pluck('score', 'activity_id');

        $earned = $activities->sum(fn (Activity $activity) => min((float) ($scores[$activity->activity_id] ?? 0), (float) ($activity->max_points ?? 0)));

        return $this->component($earned, $total, $scores->count(), $activities->count());
    }

    private function quizComponent(Section $section, Student $student, string $term): array
    {
        $quizzes = Quiz::query()
            ->where('section_id', $section->section_id)
            ->where('term', $term)
            ->where('status', '!=', 'draft')
            ->get(['quiz_id', 'total_points']);

        $total = (float) $quizzes->sum(fn (Quiz $quiz) => (float) ($quiz->total_points ?? 0));

        if ($quizzes->isEmpty() || $total <= 0 || ! $student->user_id) {
            return $this->emptyComponent();
        }

        $responses = QuizResponse::query()
            ->whereIn('quiz_id', $quizzes->pluck('quiz_id'))
            ->where('user_id', $student->user_id)
            ->whereNotNull('score')
            ->orderByDesc('score')
            ->get()
            ->unique('quiz_id')
            ->keyBy('quiz_id');

        $earned = $quizzes->sum(fn (Quiz $quiz) => min((float) ($responses->get($quiz->quiz_id)?->score ?? 0), (float) ($quiz->total_points ?? 0)));

        return $this->component($earned, $total, $responses->count(), $quizzes->count());
    }

    private function performanceTaskComponent(Section $section, Student $student, string $term): array
    {
        $tasks = PerformanceTask::query()
            ->where('section_id', $section->section_id)
            ->where('term', $term)
            ->where('status', '!=', 'draft')
            ->get(['performance_task_id', 'max_points']);

        $total = (float) $tasks->sum(fn (PerformanceTask $task) => (float) ($task->max_points ?? 0));

        if ($tasks->isEmpty() || $total <= 0) {
            return $this->emptyComponent();
        }

        $grades = PerformanceTaskGrade::query()
            ->whereIn('performance_task_id', $tasks->pluck('performance_task_id'))
            ->where('student_id', $student->student_id)
            ->whereNotNull('score')
            ->pluck('score', 'performance_task_id');

        $earned = $tasks->sum(fn (PerformanceTask $task) => min((float) ($grades[$task->performance_task_id] ?? 0), (float) ($task->max_points ?? 0)));

        return $this->component($earned, $total, $grades->count(), $tasks->count());
    }

    private function attendanceComponent(Section $section, Student $student, string $term): array
    {
        $attendances = Attendance::query()
            ->where('section_id', $section->section_id)
            ->where('term', $term)
            ->get(['attendance_id']);

        if ($attendances->isEmpty()) {
            return $this->emptyComponent();
        }

        $records = AttendanceRecord::query()
            ->whereIn('attendance_id', $attendances->pluck('attendance_id'))
            ->where('student_id', $student->student_id)
            ->pluck('status', 'attendance_id');

        $earned = $attendances->sum(function (Attendance $attendance) use ($records) {
            $status = $records[$attendance->attendance_id] ?? 'present';

            return $status === 'absent' ? 0 : 1;
        });

        return $this->component($earned, $attendances->count(), $records->count(), $attendances->count());
    }

    private function emptyComponent(): array
    {
        return [
            'earned' => null,
            'total' => null,
            'percent' => null,
            'completed' => 0,
            'count' => 0,
        ];
    }

    private function component(float $earned, float $total, int $completed, int $count): array
    {
        return [
            'earned' => round($earned, 2),
            'total' => round($total, 2),
            'percent' => $total > 0 ? round(($earned / $total) * 100, 2) : null,
            'completed' => $completed,
            'count' => $count,
        ];
    }
}
