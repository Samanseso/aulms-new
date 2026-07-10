<?php

use App\Http\Controllers\SchoolYearController;
use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix('academic')->name('school-year.')->group(function () {

    Route::get('school-year', [SchoolYearController::class, 'index'])->name('index');
    Route::get('school-year/create', [SchoolYearController::class, 'create'])->name('create');
    Route::post('school-year', [SchoolYearController::class, 'store'])->name('store');
    Route::get('school-year/{schoolYear}/edit', [SchoolYearController::class, 'edit'])->name('edit');
    Route::match(['put', 'patch'], 'school-year/{schoolYear}', [SchoolYearController::class, 'update'])->name('update');
    Route::delete('school-year/{schoolYear}', [SchoolYearController::class, 'destroy'])->name('destroy');

});
