<?php

namespace App\Policies;

use App\Models\Attendance;
use App\Models\User;

class AttendancePolicy
{
    public function before(User $user): ?bool
    {
        return $user->isAdministrator() ? true : null;
    }

    public function view(User $user, Attendance $attendance): bool
    {
        return $this->manage($user, $attendance) || $this->studentCanView($user, $attendance);
    }

    public function manage(User $user, Attendance $attendance): bool
    {
        $attendance->loadMissing('section');
        $instructorId = $user->resolvedInstructorId();

        return $user->isInstructor()
            && $instructorId
            && ((int) $attendance->instructor_id === (int) $instructorId
                || (int) $attendance->section?->instructor_id === (int) $instructorId);
    }

    public function delete(User $user, Attendance $attendance): bool
    {
        return $this->manage($user, $attendance);
    }

    private function studentCanView(User $user, Attendance $attendance): bool
    {
        $attendance->loadMissing('section');
        $studentId = $user->resolvedStudentId();

        return $user->isStudent()
            && $studentId
            && $attendance->section
            && $attendance->section->enrollments()
                ->where('student_id', $studentId)
                ->where(function ($query) {
                    $query->whereNull('status')
                        ->orWhere('status', '!=', 'dropped');
                })
                ->exists();
    }
}
