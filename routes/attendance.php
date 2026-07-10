<?php

use App\Http\Controllers\AttendanceController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/attendance', [AttendanceController::class, 'index'])->name('instructor.classes.attendance');
    Route::get('/instructor/classes/{section}/attendance/create', [AttendanceController::class, 'create'])->name('instructor.classes.attendance.create');
    Route::post('/instructor/classes/{section}/attendance', [AttendanceController::class, 'store'])->name('instructor.classes.attendance.store');
    Route::get('/instructor/classes/{section}/attendance/{attendance}/edit', [AttendanceController::class, 'edit'])->name('instructor.classes.attendance.edit');
    Route::put('/instructor/classes/{section}/attendance/{attendance}', [AttendanceController::class, 'update'])->name('instructor.classes.attendance.update');
    Route::delete('/instructor/classes/{section}/attendance/{attendance}', [AttendanceController::class, 'destroy'])->name('instructor.classes.attendance.destroy');
});
