<?php

use App\Http\Controllers\CourseController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix('academic/course')->name('course.')->group(function () {

    Route::get('/', [CourseController::class, 'index'])->name('index');
    Route::get('/create', [CourseController::class, 'create'])->name('create');
    Route::post('/', [CourseController::class, 'store'])->name('store');
    Route::post('/import', [CourseController::class, 'import'])->name('import');
    Route::get('/import/progress/{importId}', [CourseController::class, 'importProgress'])->name('import-progress');
    Route::get('/export', [CourseController::class, 'export'])->name('export');
    Route::get('/{course}/edit', [CourseController::class, 'edit'])

        ->whereNumber('course')
        ->name('edit');



    // LESS SPECIFIC LAST
    Route::match(['put', 'patch'], '/{course}', [CourseController::class, 'update'])
        ->name('update');

    Route::delete('/{course}', [CourseController::class, 'destroy'])
        ->name('destroy');
});
