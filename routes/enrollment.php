<?php

use App\Http\Controllers\EnrollmentController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator,instructor'])->prefix("academic/enrollment")->name('enrollment.')->group(function () {

    Route::post('', [EnrollmentController::class, 'store'])->name('store');

    Route::delete('bulk_delete', [EnrollmentController::class, 'bulk_delete'])->name('bulk_delete');

    Route::delete('/{enrollment}', [EnrollmentController::class, 'destroy'])->name('destroy');

});