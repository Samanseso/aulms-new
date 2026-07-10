<?php

namespace App\Policies;

use App\Models\PerformanceTask;
use App\Models\User;

class PerformanceTaskPolicy
{
    public function before(User $user): ?bool
    {
        return $user->isAdministrator() ? true : null;
    }

    public function view(User $user, PerformanceTask $performanceTask): bool
    {
        return $this->manage($user, $performanceTask) || $this->studentCanView($user, $performanceTask);
    }

    public function manage(User $user, PerformanceTask $performanceTask): bool
    {
        $performanceTask->loadMissing('section');
        $instructorId = $user->resolvedInstructorId();

        return $user->isInstructor()
            && $instructorId
            && ((int) $performanceTask->instructor_id === (int) $instructorId
                || (int) $performanceTask->section?->instructor_id === (int) $instructorId);
    }

    public function grade(User $user, PerformanceTask $performanceTask): bool
    {
        return $this->manage($user, $performanceTask);
    }

    private function studentCanView(User $user, PerformanceTask $performanceTask): bool
    {
        $performanceTask->loadMissing('section');
        $studentId = $user->resolvedStudentId();

        return $user->isStudent()
            && $performanceTask->status !== 'draft'
            && $studentId
            && $performanceTask->section
            && $performanceTask->section->enrollments()
                ->where('student_id', $studentId)
                ->where(function ($query) {
                    $query->whereNull('status')
                        ->orWhere('status', '!=', 'dropped');
                })
                ->exists();
    }
}
