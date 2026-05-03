<?php

use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix("user")->name("student.")->group(function () {
    Route::redirect('/', 'user/student');

    Route::get('student', [StudentController::class, 'index'])->name('index');
    Route::post('student', [StudentController::class, 'store'])->name('store');
    Route::patch('student/{student}', [StudentController::class, 'update'])->name('update');

});
