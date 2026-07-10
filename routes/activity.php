<?php

use App\Http\Controllers\ActivityController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/activity', [ActivityController::class, 'index'])->name('instructor.classes.activity');
    Route::get('/instructor/classes/{section}/activity/create', [ActivityController::class, 'create'])->name('instructor.classes.activity.create');
    Route::get('/instructor/classes/{section}/activity/{activity}', [ActivityController::class, 'show'])->name('instructor.classes.activity.show');
    Route::get('/instructor/classes/{section}/activity/{activity}/edit', [ActivityController::class, 'edit'])->name('instructor.classes.activity.edit');
    Route::post('/activities', [ActivityController::class, 'store'])->name('activities.store');
    Route::patch('/activities/{activity}', [ActivityController::class, 'update'])->name('activities.update');
    Route::delete('/activities/{activity}', [ActivityController::class, 'destroy'])->name('activities.destroy');
    Route::post('/activities/{activity}/copy', [ActivityController::class, 'copy'])->name('activities.copy');
    Route::post('/activities/{activity}/grades', [ActivityController::class, 'postGrades'])->name('activities.grades');
});
