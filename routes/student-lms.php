<?php

use App\Http\Controllers\StudentLmsController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:student'])->prefix('lms')->name('student.')->group(function () {
    Route::get('/my-classes', [StudentLmsController::class, 'myClasses'])->name('classes.index');
    Route::get('/grades', [StudentLmsController::class, 'grades'])->name('grades');

    Route::get('/classes/{section}/lessons', [StudentLmsController::class, 'lessons'])->name('classes.lessons');
    Route::get('/classes/{section}/activity', [StudentLmsController::class, 'activities'])->name('classes.activity');
    Route::get('/classes/{section}/activity/{activity}', [StudentLmsController::class, 'activityDetail'])->name('classes.activity.show');
    Route::post('/classes/{section}/activity/{activity}/submissions', [StudentLmsController::class, 'submitActivity'])->name('classes.activity.submit');
    Route::get('/classes/{section}/resources', [StudentLmsController::class, 'resources'])->name('classes.resources');
    Route::get('/classes/{section}/attendance', [StudentLmsController::class, 'attendance'])->name('classes.attendance');
    Route::get('/classes/{section}/forum', [StudentLmsController::class, 'forum'])->name('classes.forum');
    Route::get('/classes/{section}/forum/{forumTopic}/posts', [StudentLmsController::class, 'forumPosts'])->name('classes.forum.posts.index');
    Route::post('/classes/{section}/forum/{forumTopic}/posts', [StudentLmsController::class, 'storeForumPost'])->name('classes.forum.posts.store');
    Route::patch('/classes/{section}/forum/{forumTopic}/posts/{forumPost}', [StudentLmsController::class, 'updateForumPost'])->name('classes.forum.posts.update');
    Route::delete('/classes/{section}/forum/{forumTopic}/posts/{forumPost}', [StudentLmsController::class, 'destroyForumPost'])->name('classes.forum.posts.destroy');

    Route::get('/classes/{section}/performance-tasks', [StudentLmsController::class, 'performanceTasks'])->name('classes.performance-tasks');
    Route::get('/classes/{section}/performance-tasks/{performanceTask}', [StudentLmsController::class, 'performanceTaskDetail'])->name('classes.performance-tasks.show');
    Route::post('/classes/{section}/performance-tasks/{performanceTask}/submissions', [StudentLmsController::class, 'submitPerformanceTask'])->name('classes.performance-tasks.submit');
    Route::delete('/classes/{section}/performance-tasks/{performanceTask}/submissions', [StudentLmsController::class, 'cancelPerformanceTaskSubmission'])->name('classes.performance-tasks.cancel');

    Route::delete('/classes/{section}/activity/{activity}/submissions', [StudentLmsController::class, 'cancelActivitySubmission'])->name('classes.activity.cancel');

    Route::get('/classes/{section}/{assessmentType}', [StudentLmsController::class, 'quizzes'])
        ->whereIn('assessmentType', ['quiz', 'exam'])
        ->name('classes.assessments.index');
    Route::get('/classes/{section}/{assessmentType}/{quiz}', [StudentLmsController::class, 'quizDetail'])
        ->whereIn('assessmentType', ['quiz', 'exam'])
        ->name('classes.assessments.show');
    Route::post('/classes/{section}/{assessmentType}/{quiz}/start', [StudentLmsController::class, 'startAttempt'])
        ->whereIn('assessmentType', ['quiz', 'exam'])
        ->name('classes.assessments.start');
    Route::post('/classes/{section}/{assessmentType}/{quiz}/draft', [StudentLmsController::class, 'saveDraftAttempt'])
        ->whereIn('assessmentType', ['quiz', 'exam'])
        ->name('classes.assessments.draft');
    Route::post('/classes/{section}/{assessmentType}/{quiz}', [StudentLmsController::class, 'submitQuiz'])
        ->whereIn('assessmentType', ['quiz', 'exam'])
        ->name('classes.assessments.submit');
});
