<?php

use App\Http\Controllers\InstructorController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix("user")->group(function () {
    Route::redirect('/', 'user/instructor');

    Route::get('instructor', [InstructorController::class, 'index'])->name('instructor.index');
    Route::post('instructor', [InstructorController::class, 'store'])->name('instructor.store');
    Route::patch('instructor/{instructor}', [InstructorController::class, 'update'])->name('instructor.update');

});
