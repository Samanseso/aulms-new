<?php

namespace App\Policies;

use App\Models\Section;
use App\Models\User;

class SectionPolicy
{
    public function before(User $user): ?bool
    {
        return $user->isAdministrator() ? true : null;
    }

    public function view(User $user, Section $section): bool
    {
        return $this->instructorOwns($user, $section) || $this->studentEnrolled($user, $section);
    }

    public function manage(User $user, Section $section): bool
    {
        return $this->instructorOwns($user, $section);
    }

    public function update(User $user, Section $section): bool
    {
        return $this->manage($user, $section);
    }

    public function delete(User $user, Section $section): bool
    {
        return $this->manage($user, $section);
    }

    private function instructorOwns(User $user, Section $section): bool
    {
        return $user->isInstructor()
            && $user->resolvedInstructorId()
            && (int) $section->instructor_id === (int) $user->resolvedInstructorId();
    }

    private function studentEnrolled(User $user, Section $section): bool
    {
        $studentId = $user->resolvedStudentId();

        if (! $user->isStudent() || ! $studentId) {
            return false;
        }

        return $section->enrollments()
            ->where('student_id', $studentId)
            ->where(function ($query) {
                $query->whereNull('status')
                    ->orWhere('status', '!=', 'dropped');
            })
            ->exists();
    }
}
