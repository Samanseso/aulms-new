<?php

use App\Http\Controllers\ActivityController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/written-works', [ActivityController::class, 'index'])->name('instructor.classes.written-works');
    Route::get('/instructor/classes/{section}/written-works/create', [ActivityController::class, 'create'])->name('instructor.classes.written-works.create');
    Route::get('/instructor/classes/{section}/written-works/{activity}', [ActivityController::class, 'show'])->name('instructor.classes.written-works.show');
    Route::get('/instructor/classes/{section}/written-works/{activity}/edit', [ActivityController::class, 'edit'])->name('instructor.classes.written-works.edit');
    Route::post('/activities', [ActivityController::class, 'store'])->name('activities.store');
    Route::patch('/activities/{activity}', [ActivityController::class, 'update'])->name('activities.update');
    Route::delete('/activities/{activity}', [ActivityController::class, 'destroy'])->name('activities.destroy');
    Route::post('/activities/{activity}/copy', [ActivityController::class, 'copy'])->name('activities.copy');
    Route::post('/activities/{activity}/grades', [ActivityController::class, 'postGrades'])->name('activities.grades');
});
