<?php

namespace App\Support;

use App\Models\LmsNotification;
use App\Models\Section;
use App\Models\User;

class LmsNotificationService
{
    public function createForUser(User|int|null $user, string $type, string $title, ?string $message = null, ?string $url = null): ?LmsNotification
    {
        $userId = $user instanceof User ? $user->user_id : $user;

        if (! $userId) {
            return null;
        }

        return LmsNotification::create([
            'user_id' => $userId,
            'type' => $type,
            'title' => $title,
            'message' => $message,
            'url' => $url,
        ]);
    }

    public function createForSectionStudents(Section $section, string $type, string $title, ?string $message = null, ?string $url = null, ?int $excludeUserId = null): int
    {
        $section->loadMissing('enrollments.student');

        $count = 0;

        foreach ($section->enrollments as $enrollment) {
            if (($enrollment->status ?? null) === 'dropped') {
                continue;
            }

            $student = $enrollment->student;

            if (! $student?->user_id) {
                continue;
            }

            if ($excludeUserId && (int) $student->user_id === (int) $excludeUserId) {
                continue;
            }

            $this->createForUser($student->user_id, $type, $title, $message, $url);
            $count++;
        }

        return $count;
    }
}
