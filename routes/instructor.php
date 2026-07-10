<?php

use App\Http\Controllers\InstructorController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix("user")->group(function () {
    Route::redirect('/', 'user/instructor');

    Route::get('instructor', [InstructorController::class, 'index'])->name('instructor.index');
    Route::get('instructor/create', [InstructorController::class, 'create'])->name('instructor.create');
    Route::post('instructor', [InstructorController::class, 'store'])->name('instructor.store');
    Route::post('instructor/import', [InstructorController::class, 'import'])->name('instructor.import');
    Route::get('instructor/import/progress/{importId}', [InstructorController::class, 'importProgress'])->name('instructor.import-progress');
    Route::get('instructor/export', [InstructorController::class, 'export'])->name('instructor.export');
    Route::get('instructor/{instructor}/edit', [InstructorController::class, 'edit'])->name('instructor.edit');
    Route::patch('instructor/{instructor}', [InstructorController::class, 'update'])->name('instructor.update');

});

