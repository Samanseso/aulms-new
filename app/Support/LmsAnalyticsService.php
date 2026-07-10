<?php

namespace App\Support;

use App\Models\Activity;
use App\Models\ActivitySubmission;
use App\Models\Attendance;
use App\Models\AttendanceRecord;
use App\Models\PerformanceTask;
use App\Models\PerformanceTaskSubmission;
use App\Models\Quiz;
use App\Models\Response as QuizResponse;
use App\Models\Section;
use App\Models\Student;
use Illuminate\Support\Collection;

class LmsAnalyticsService
{
    public function __construct(private readonly GradeComputationService $grades)
    {
    }

    public function sectionAnalytics(Section $section): array
    {
        $section->loadMissing(['enrollments.student']);

        $students = $section->enrollments
            ->pluck('student')
            ->filter()
            ->values();

        $studentIds = $students->pluck('student_id')->filter()->map(fn ($id) => (int) $id)->values();
        $userIds = $students->pluck('user_id')->filter()->map(fn ($id) => (int) $id)->values();

        $activities = Activity::query()
            ->where('section_id', $section->section_id)
            ->where('status', '!=', 'draft')
            ->get(['activity_id']);

        $activitySubmissions = $this->activitySubmissions($activities->pluck('activity_id'), $studentIds);

        $performanceTasks = PerformanceTask::query()
            ->where('section_id', $section->section_id)
            ->where('status', '!=', 'draft')
            ->get(['performance_task_id']);

        $performanceSubmissions = $this->performanceSubmissions($performanceTasks->pluck('performance_task_id'), $studentIds);

        $quizzes = Quiz::query()
            ->where('section_id', $section->section_id)
            ->where('status', '!=', 'draft')
            ->get(['quiz_id']);

        $quizResponses = $this->quizResponses($quizzes->pluck('quiz_id'), $userIds);

        $attendances = Attendance::query()
            ->where('section_id', $section->section_id)
            ->where('status', '!=', 'draft')
            ->get(['attendance_id']);

        $attendanceAbsences = $this->attendanceAbsences($attendances->pluck('attendance_id'), $studentIds);

        $gradebook = collect($this->grades->sectionGradebook($section)['students'] ?? [])
            ->keyBy(fn (array $row) => $row['student']['student_id'] ?? null);

        $studentRows = $students
            ->map(function (Student $student) use (
                $activities,
                $activitySubmissions,
                $performanceTasks,
                $performanceSubmissions,
                $quizzes,
                $quizResponses,
                $attendances,
                $attendanceAbsences,
                $gradebook
            ) {
                $gradeRow = $gradebook->get($student->student_id);
                $activityCompleted = $activitySubmissions->get($student->student_id, collect())->pluck('activity_id')->unique()->count();
                $performanceCompleted = $performanceSubmissions->get($student->student_id, collect())->pluck('performance_task_id')->unique()->count();
                $quizCompleted = $quizResponses->get($student->user_id, collect())->pluck('quiz_id')->unique()->count();
                $absentCount = $attendanceAbsences->get($student->student_id, 0);
                $attendancePresent = max(0, $attendances->count() - $absentCount);
                $overallGrade = $gradeRow['overall_grade'] ?? null;

                $completionAverage = $this->averagePercent([
                    $this->percent($activityCompleted, $activities->count()),
                    $this->percent($performanceCompleted, $performanceTasks->count()),
                    $this->percent($quizCompleted, $quizzes->count()),
                    $this->percent($attendancePresent, $attendances->count()),
                ]);

                return [
                    'student_id' => $student->student_id,
                    'activities_completed' => $activityCompleted,
                    'activities_count' => $activities->count(),
                    'performance_tasks_completed' => $performanceCompleted,
                    'performance_tasks_count' => $performanceTasks->count(),
                    'quizzes_completed' => $quizCompleted,
                    'quizzes_count' => $quizzes->count(),
                    'attendance_present' => $attendancePresent,
                    'attendance_count' => $attendances->count(),
                    'overall_grade' => $overallGrade,
                    'completion_percent' => $completionAverage,
                    'at_risk' => ($overallGrade !== null && $overallGrade < 75)
                        || ($completionAverage !== null && $completionAverage < 60),
                ];
            })
            ->values();

        return [
            'summary' => [
                'students_count' => $students->count(),
                'activities_count' => $activities->count(),
                'performance_tasks_count' => $performanceTasks->count(),
                'quizzes_count' => $quizzes->count(),
                'attendance_sessions_count' => $attendances->count(),
                'activity_completion_rate' => $this->possiblePercent($activitySubmissions->flatten(1)->pluck('activity_id')->count(), $students->count(), $activities->count()),
                'performance_task_completion_rate' => $this->possiblePercent($performanceSubmissions->flatten(1)->pluck('performance_task_id')->count(), $students->count(), $performanceTasks->count()),
                'quiz_completion_rate' => $this->possiblePercent($quizResponses->flatten(1)->pluck('quiz_id')->count(), $students->count(), $quizzes->count()),
                'attendance_rate' => $this->possiblePercent(
                    ($students->count() * $attendances->count()) - $attendanceAbsences->sum(),
                    $students->count(),
                    $attendances->count()
                ),
                'average_grade' => $this->averagePercent($studentRows->pluck('overall_grade')->all()),
                'at_risk_students_count' => $studentRows->where('at_risk', true)->count(),
            ],
            'students' => $studentRows,
        ];
    }

    public function quizAnalytics(Quiz $quiz): array
    {
        $quiz->loadMissing(['section.enrollments.student']);

        $students = $quiz->section?->enrollments
            ->pluck('student')
            ->filter()
            ->values() ?? collect();

        $userIds = $students->pluck('user_id')->filter()->map(fn ($id) => (int) $id)->values();
        $responses = $userIds->isEmpty()
            ? collect()
            : QuizResponse::query()
                ->where('quiz_id', $quiz->quiz_id)
                ->whereIn('user_id', $userIds)
                ->orderByDesc((new QuizResponse())->getKeyName())
                ->get();

        $latestResponses = $responses->unique('user_id')->values();
        $scores = $latestResponses
            ->pluck('score')
            ->filter(fn ($score) => $score !== null && $score !== '')
            ->map(fn ($score) => (float) $score)
            ->values();

        $totalPoints = (float) ($quiz->total_points ?? 0);
        $passingScores = $totalPoints > 0
            ? $scores->filter(fn (float $score) => ($score / $totalPoints) * 100 >= 75)->count()
            : 0;

        return [
            'students_count' => $students->count(),
            'submitted_count' => $latestResponses->count(),
            'pending_count' => max(0, $students->count() - $latestResponses->count()),
            'attempts_count' => $responses->count(),
            'needs_manual_review_count' => $latestResponses
                ->filter(fn (QuizResponse $response) => (bool) ($response->meta['manual_review_required'] ?? false))
                ->count(),
            'average_score' => $scores->isNotEmpty() ? round($scores->avg(), 2) : null,
            'highest_score' => $scores->isNotEmpty() ? round($scores->max(), 2) : null,
            'lowest_score' => $scores->isNotEmpty() ? round($scores->min(), 2) : null,
            'pass_rate' => $this->percent($passingScores, $scores->count()),
            'score_distribution' => $this->scoreDistribution($scores, $totalPoints),
        ];
    }

    private function activitySubmissions(Collection $activityIds, Collection $studentIds): Collection
    {
        if ($activityIds->isEmpty() || $studentIds->isEmpty()) {
            return collect();
        }

        return ActivitySubmission::query()
            ->whereIn('activity_id', $activityIds)
            ->whereIn('student_id', $studentIds)
            ->where('is_latest', true)
            ->get(['activity_id', 'student_id'])
            ->groupBy('student_id');
    }

    private function performanceSubmissions(Collection $taskIds, Collection $studentIds): Collection
    {
        if ($taskIds->isEmpty() || $studentIds->isEmpty()) {
            return collect();
        }

        return PerformanceTaskSubmission::query()
            ->whereIn('performance_task_id', $taskIds)
            ->whereIn('student_id', $studentIds)
            ->get(['performance_task_id', 'student_id'])
            ->groupBy('student_id');
    }

    private function quizResponses(Collection $quizIds, Collection $userIds): Collection
    {
        if ($quizIds->isEmpty() || $userIds->isEmpty()) {
            return collect();
        }

        return QuizResponse::query()
            ->whereIn('quiz_id', $quizIds)
            ->whereIn('user_id', $userIds)
            ->orderByDesc((new QuizResponse())->getKeyName())
            ->get(['quiz_id', 'user_id'])
            ->unique(fn (QuizResponse $response) => $response->quiz_id.'-'.$response->user_id)
            ->groupBy('user_id');
    }

    private function attendanceAbsences(Collection $attendanceIds, Collection $studentIds): Collection
    {
        if ($attendanceIds->isEmpty() || $studentIds->isEmpty()) {
            return collect();
        }

        return AttendanceRecord::query()
            ->whereIn('attendance_id', $attendanceIds)
            ->whereIn('student_id', $studentIds)
            ->where('status', 'absent')
            ->get(['student_id'])
            ->countBy('student_id');
    }

    private function possiblePercent(int $completed, int $studentsCount, int $itemsCount): ?float
    {
        return $this->percent($completed, $studentsCount * $itemsCount);
    }

    private function percent(int|float $value, int|float $total): ?float
    {
        if ($total <= 0) {
            return null;
        }

        return round(($value / $total) * 100, 2);
    }

    private function averagePercent(array $values): ?float
    {
        $values = collect($values)
            ->filter(fn ($value) => $value !== null && $value !== '')
            ->map(fn ($value) => (float) $value);

        return $values->isNotEmpty() ? round($values->avg(), 2) : null;
    }

    private function scoreDistribution(Collection $scores, float $totalPoints): array
    {
        $buckets = [
            ['label' => '0-59%', 'count' => 0],
            ['label' => '60-69%', 'count' => 0],
            ['label' => '70-79%', 'count' => 0],
            ['label' => '80-89%', 'count' => 0],
            ['label' => '90-100%', 'count' => 0],
        ];

        if ($totalPoints <= 0) {
            return $buckets;
        }

        foreach ($scores as $score) {
            $percent = ($score / $totalPoints) * 100;

            if ($percent >= 90) {
                $buckets[4]['count']++;
            } elseif ($percent >= 80) {
                $buckets[3]['count']++;
            } elseif ($percent >= 70) {
                $buckets[2]['count']++;
            } elseif ($percent >= 60) {
                $buckets[1]['count']++;
            } else {
                $buckets[0]['count']++;
            }
        }

        return $buckets;
    }
}
