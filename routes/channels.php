<?php

use App\Models\ForumTopic;
use Illuminate\Support\Facades\Broadcast;

// Private channel for per-user notifications
Broadcast::channel('users.{userId}', function ($user, $userId) {
    return (int) $user->user_id === (int) $userId;
});

// Presence channel for real-time forum posts in a topic
Broadcast::channel('forum-topic.{topicId}', function ($user, $topicId) {
    if (! $user) {
        return false;
    }

    $topic = ForumTopic::query()
        ->with(['section.enrollments'])
        ->find($topicId);

    if (! $topic?->section) {
        return false;
    }

    if ($user->isAdministrator()) {
        return [
            'id' => $user->user_id,
            'name' => $user->name,
        ];
    }

    $instructor = $user->resolvedInstructorProfile();

    if ($instructor && (int) $topic->section->instructor_id === (int) $instructor->instructor_id) {
        return [
            'id' => $user->user_id,
            'name' => $user->name,
        ];
    }

    $student = $user->resolvedStudentProfile();

    if ($student && $topic->section->enrollments->contains(function ($enrollment) use ($student) {
        return (int) $enrollment->student_id === (int) $student->student_id
            && ($enrollment->status ?? null) !== 'dropped';
    })) {
        return [
            'id' => $user->user_id,
            'name' => $user->name,
        ];
    }

    return false;
});
