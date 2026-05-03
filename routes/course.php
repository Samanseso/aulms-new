<?php

use App\Http\Controllers\CourseController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix('academic/course')->name('course.')->group(function () {

    Route::get('/', [CourseController::class, 'index'])->name('index');
    Route::post('/', [CourseController::class, 'store'])->name('store');

    // MORE SPECIFIC FIRST
    Route::get('/{course_code}/{subject_code}', [CourseController::class, 'show_sections'])
        ->name('show_sections');

    Route::get('/{course_code}', [CourseController::class, 'show_subjects'])
        ->name('show_subjects');

    // LESS SPECIFIC LAST
    Route::match(['put', 'patch'], '/{course}', [CourseController::class, 'update'])
        ->name('update');

    Route::delete('/{course}', [CourseController::class, 'destroy'])
        ->name('destroy');
});
