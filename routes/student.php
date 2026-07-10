<?php

use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix("user")->name("student.")->group(function () {
    Route::redirect('/', 'user/student');

    Route::get('student', [StudentController::class, 'index'])->name('index');
    Route::get('student/create', [StudentController::class, 'create'])->name('create');
    Route::post('student', [StudentController::class, 'store'])->name('store');
    Route::post('student/import', [StudentController::class, 'import'])->name('import');
    Route::get('student/import/progress/{importId}', [StudentController::class, 'importProgress'])->name('import-progress');
    Route::get('student/export', [StudentController::class, 'export'])->name('export');
    Route::get('student/{student}/edit', [StudentController::class, 'edit'])->name('edit');
    Route::patch('student/{student}', [StudentController::class, 'update'])->name('update');

});

