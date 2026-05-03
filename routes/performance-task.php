<?php

use App\Http\Controllers\PerformanceTaskController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/performance-tasks', [PerformanceTaskController::class, 'index'])->name('instructor.classes.performance-tasks');
    Route::get('/instructor/classes/{section}/performance-tasks/create', [PerformanceTaskController::class, 'create'])->name('instructor.classes.performance-tasks.create');
    Route::get('/instructor/classes/{section}/performance-tasks/{performanceTask}', [PerformanceTaskController::class, 'show'])->name('instructor.classes.performance-tasks.show');
    Route::get('/instructor/classes/{section}/performance-tasks/{performanceTask}/edit', [PerformanceTaskController::class, 'edit'])->name('instructor.classes.performance-tasks.edit');
    Route::post('/performance-tasks', [PerformanceTaskController::class, 'store'])->name('performance-tasks.store');
    Route::patch('/performance-tasks/{performanceTask}', [PerformanceTaskController::class, 'update'])->name('performance-tasks.update');
    Route::delete('/performance-tasks/{performanceTask}', [PerformanceTaskController::class, 'destroy'])->name('performance-tasks.destroy');
    Route::post('/performance-tasks/{performanceTask}/copy', [PerformanceTaskController::class, 'copy'])->name('performance-tasks.copy');
    Route::post('/performance-tasks/{performanceTask}/grades', [PerformanceTaskController::class, 'postGrades'])->name('performance-tasks.grades');
});
