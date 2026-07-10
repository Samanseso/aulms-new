<?php

namespace App\Console\Commands;

use App\Models\Activity;
use App\Models\PerformanceTask;
use App\Models\Quiz;
use App\Support\LmsNotificationService;
use App\Models\LmsNotification;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;

class CheckOpenings extends Command
{
    protected $signature = 'lms:check-openings';
    protected $description = 'Send notifications for quizzes, activities, and performance tasks about to open or just opened';

    public function handle(LmsNotificationService $notifications)
    {
        $now = Carbon::now();

        // 1. Quizzes
        // Just opened
        $quizzesOpened = Quiz::where('status', 'published')
            ->whereBetween('opens_at', [$now->copy()->subMinutes(2), $now->copy()->addMinutes(1)])
            ->with('section')
            ->get();

        foreach ($quizzesOpened as $quiz) {
            $url = "/lms/classes/{$quiz->section_id}/{$quiz->type}/{$quiz->quiz_id}";
            $title = "Assessment Open: {$quiz->title}";
            $message = "The " . ($quiz->type === 'exam' ? 'Exam' : 'Quiz') . " \"{$quiz->title}\" is now open for submissions.";

            if ($quiz->section) {
                if (!LmsNotification::where('type', 'assessment_just_opened')->where('url', $url)->exists()) {
                    $notifications->createForSectionStudents($quiz->section, 'assessment_just_opened', $title, $message, $url);
                }
            }
        }

        // Opening in 15 minutes
        $quizzesSoon = Quiz::where('status', 'published')
            ->whereBetween('opens_at', [$now->copy()->addMinutes(13), $now->copy()->addMinutes(17)])
            ->with('section')
            ->get();

        foreach ($quizzesSoon as $quiz) {
            $url = "/lms/classes/{$quiz->section_id}/{$quiz->type}/{$quiz->quiz_id}";
            $title = "Assessment Opening Soon: {$quiz->title}";
            $message = "The " . ($quiz->type === 'exam' ? 'Exam' : 'Quiz') . " \"{$quiz->title}\" will open in 15 minutes.";

            if ($quiz->section) {
                if (!LmsNotification::where('type', 'assessment_opening_soon')->where('url', $url)->exists()) {
                    $notifications->createForSectionStudents($quiz->section, 'assessment_opening_soon', $title, $message, $url);
                }
            }
        }

        // 2. Activities
        // Just opened
        $activitiesOpened = Activity::where('status', 'published')
            ->whereBetween('release_at', [$now->copy()->subMinutes(2), $now->copy()->addMinutes(1)])
            ->with('section')
            ->get();

        foreach ($activitiesOpened as $activity) {
            $url = "/lms/classes/{$activity->section_id}/activities";
            $title = "Activity Open: {$activity->title}";
            $message = "The activity \"{$activity->title}\" is now open for submissions.";

            if ($activity->section) {
                if (!LmsNotification::where('type', 'activity_just_opened')->where('url', 'like', "%activities%")->where('message', 'like', "%{$activity->title}%")->exists()) {
                    $notifications->createForSectionStudents($activity->section, 'activity_just_opened', $title, $message, $url);
                }
            }
        }

        // Opening in 15 minutes
        $activitiesSoon = Activity::where('status', 'published')
            ->whereBetween('release_at', [$now->copy()->addMinutes(13), $now->copy()->addMinutes(17)])
            ->with('section')
            ->get();

        foreach ($activitiesSoon as $activity) {
            $url = "/lms/classes/{$activity->section_id}/activities";
            $title = "Activity Opening Soon: {$activity->title}";
            $message = "The activity \"{$activity->title}\" will open in 15 minutes.";

            if ($activity->section) {
                if (!LmsNotification::where('type', 'activity_opening_soon')->where('url', 'like', "%activities%")->where('message', 'like', "%{$activity->title}%")->exists()) {
                    $notifications->createForSectionStudents($activity->section, 'activity_opening_soon', $title, $message, $url);
                }
            }
        }

        // 3. Performance Tasks
        // Just opened
        $tasksOpened = PerformanceTask::where('status', 'published')
            ->whereBetween('release_at', [$now->copy()->subMinutes(2), $now->copy()->addMinutes(1)])
            ->with('section')
            ->get();

        foreach ($tasksOpened as $task) {
            $url = "/lms/classes/{$task->section_id}/performance-tasks";
            $title = "Performance Task Open: {$task->title}";
            $message = "The performance task \"{$task->title}\" is now open for submissions.";

            if ($task->section) {
                if (!LmsNotification::where('type', 'performance_task_just_opened')->where('url', 'like', "%performance-tasks%")->where('message', 'like', "%{$task->title}%")->exists()) {
                    $notifications->createForSectionStudents($task->section, 'performance_task_just_opened', $title, $message, $url);
                }
            }
        }

        // Opening in 15 minutes
        $tasksSoon = PerformanceTask::where('status', 'published')
            ->whereBetween('release_at', [$now->copy()->addMinutes(13), $now->copy()->addMinutes(17)])
            ->with('section')
            ->get();

        foreach ($tasksSoon as $task) {
            $url = "/lms/classes/{$task->section_id}/performance-tasks";
            $title = "Performance Task Opening Soon: {$task->title}";
            $message = "The performance task \"{$task->title}\" will open in 15 minutes.";

            if ($task->section) {
                if (!LmsNotification::where('type', 'performance_task_opening_soon')->where('url', 'like', "%performance-tasks%")->where('message', 'like', "%{$task->title}%")->exists()) {
                    $notifications->createForSectionStudents($task->section, 'performance_task_opening_soon', $title, $message, $url);
                }
            }
        }

        $this->info('LMS opening notifications processed successfully.');
    }
}
