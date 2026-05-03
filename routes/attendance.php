<?php

use App\Http\Controllers\AttendanceController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/attendance', [AttendanceController::class, 'index'])->name('instructor.classes.attendance');
    Route::post('/instructor/classes/{section}/attendance/students', [AttendanceController::class, 'markScheduledStudent'])->name('instructor.classes.attendance.students.mark');
    Route::post('/instructor/classes/{section}/attendance/class-status', [AttendanceController::class, 'updateScheduledClassStatus'])->name('instructor.classes.attendance.class-status');
});
