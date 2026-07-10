<?php

namespace App\Policies;

use App\Models\Activity;
use App\Models\User;

class ActivityPolicy
{
    public function before(User $user): ?bool
    {
        return $user->isAdministrator() ? true : null;
    }

    public function view(User $user, Activity $activity): bool
    {
        return $this->manage($user, $activity) || $this->studentCanView($user, $activity);
    }

    public function manage(User $user, Activity $activity): bool
    {
        $activity->loadMissing('section');
        $instructorId = $user->resolvedInstructorId();

        return $user->isInstructor()
            && $instructorId
            && ((int) $activity->instructor_id === (int) $instructorId
                || (int) $activity->section?->instructor_id === (int) $instructorId);
    }

    public function grade(User $user, Activity $activity): bool
    {
        return $this->manage($user, $activity);
    }

    private function studentCanView(User $user, Activity $activity): bool
    {
        $activity->loadMissing('section');
        $studentId = $user->resolvedStudentId();

        return $user->isStudent()
            && $activity->status !== 'draft'
            && $studentId
            && $activity->section
            && $activity->section->enrollments()
                ->where('student_id', $studentId)
                ->where(function ($query) {
                    $query->whereNull('status')
                        ->orWhere('status', '!=', 'dropped');
                })
                ->exists();
    }
}
