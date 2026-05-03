<?php

use App\Http\Controllers\LessonController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/lessons', [LessonController::class, 'index'])->name('instructor.classes.lessons');
    Route::get('/instructor/classes/{section}/lessons/create', [LessonController::class, 'create'])->name('instructor.classes.lessons.create');
    Route::get('/instructor/classes/{section}/lessons/{lesson}/edit', [LessonController::class, 'edit'])->name('instructor.classes.lessons.edit');
    Route::post('/lessons', [LessonController::class, 'store'])->name('lessons.store');
    Route::patch('/lessons/{lesson}', [LessonController::class, 'update'])->name('lessons.update');
    Route::delete('/lessons/{lesson}', [LessonController::class, 'destroy'])->name('lessons.destroy');
    Route::post('/lessons/{lesson}/copy', [LessonController::class, 'copy'])->name('lessons.copy');
});
