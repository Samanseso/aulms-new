<?php

use App\Http\Controllers\InstructorClassWorkflowController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/class-list', [InstructorClassWorkflowController::class, 'classList'])->name('instructor.classes.class-list');
    Route::get('/instructor/classes/{section}/student-progress', [InstructorClassWorkflowController::class, 'studentProgress'])->name('instructor.classes.student-progress');
    Route::get('/instructor/classes/{section}/class-record', [InstructorClassWorkflowController::class, 'classRecord'])->name('instructor.classes.class-record');
    Route::get('/instructor/classes/{section}/support', [InstructorClassWorkflowController::class, 'support'])->name('instructor.classes.support');
});
