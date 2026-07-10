<?php

use App\Http\Controllers\ExportController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/exports/roster', [ExportController::class, 'roster'])->name('instructor.classes.exports.roster');
    Route::get('/instructor/classes/{section}/exports/attendance', [ExportController::class, 'attendance'])->name('instructor.classes.exports.attendance');
    Route::get('/instructor/classes/{section}/exports/gradebook', [ExportController::class, 'gradebook'])->name('instructor.classes.exports.gradebook');
    Route::get('/instructor/classes/{section}/{assessmentType}/{quiz}/export', [ExportController::class, 'quizResults'])->name('instructor.classes.assessments.export');
});
