<?php

use App\Http\Controllers\StudentLmsController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:student'])->prefix('lms')->name('student.')->group(function () {
    Route::get('/my-classes', [StudentLmsController::class, 'myClasses'])->name('classes.index');
    Route::get('/grades', [StudentLmsController::class, 'grades'])->name('grades');

    Route::get('/classes/{section}/lessons', [StudentLmsController::class, 'lessons'])->name('classes.lessons');
    Route::get('/classes/{section}/resources', [StudentLmsController::class, 'resources'])->name('classes.resources');
    Route::get('/classes/{section}/forum', [StudentLmsController::class, 'forum'])->name('classes.forum');
    Route::post('/classes/{section}/forum/{forumTopic}/posts', [StudentLmsController::class, 'storeForumPost'])->name('classes.forum.posts.store');

    Route::get('/classes/{section}/performance-tasks', [StudentLmsController::class, 'performanceTasks'])->name('classes.performance-tasks');
    Route::get('/classes/{section}/performance-tasks/{performanceTask}', [StudentLmsController::class, 'performanceTaskDetail'])->name('classes.performance-tasks.show');
    Route::post('/classes/{section}/performance-tasks/{performanceTask}/submissions', [StudentLmsController::class, 'submitPerformanceTask'])->name('classes.performance-tasks.submit');

    Route::get('/classes/{section}/{assessmentType}', [StudentLmsController::class, 'quizzes'])
        ->whereIn('assessmentType', ['quiz', 'exam'])
        ->name('classes.assessments.index');
    Route::get('/classes/{section}/{assessmentType}/{quiz}', [StudentLmsController::class, 'quizDetail'])
        ->whereIn('assessmentType', ['quiz', 'exam'])
        ->name('classes.assessments.show');
    Route::post('/classes/{section}/{assessmentType}/{quiz}', [StudentLmsController::class, 'submitQuiz'])
        ->whereIn('assessmentType', ['quiz', 'exam'])
        ->name('classes.assessments.submit');
});
