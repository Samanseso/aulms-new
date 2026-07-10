<?php

namespace App\Policies;

use App\Models\Quiz;
use App\Models\User;

class QuizPolicy
{
    public function before(User $user): ?bool
    {
        return $user->isAdministrator() ? true : null;
    }

    public function view(User $user, Quiz $quiz): bool
    {
        return $this->manage($user, $quiz) || $this->studentCanView($user, $quiz);
    }

    public function manage(User $user, Quiz $quiz): bool
    {
        $quiz->loadMissing('section');
        $instructorId = $user->resolvedInstructorId();

        return $user->isInstructor()
            && $instructorId
            && ((int) $quiz->instructor_id === (int) $instructorId
                || (int) $quiz->section?->instructor_id === (int) $instructorId);
    }

    public function grade(User $user, Quiz $quiz): bool
    {
        return $this->manage($user, $quiz);
    }

    public function reorder(User $user, Quiz $quiz): bool
    {
        return $this->manage($user, $quiz);
    }

    private function studentCanView(User $user, Quiz $quiz): bool
    {
        if (! $user->isStudent() || $quiz->status !== 'published') {
            return false;
        }

        $quiz->loadMissing('section');
        $studentId = $user->resolvedStudentId();

        return $studentId
            && $quiz->section
            && $quiz->section->enrollments()
                ->where('student_id', $studentId)
                ->where(function ($query) {
                    $query->whereNull('status')
                        ->orWhere('status', '!=', 'dropped');
                })
                ->exists();
    }
}
