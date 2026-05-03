<?php

use App\Http\Controllers\SubjectController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix("academic/subject")->name('subject.')->group(function () {
    Route::get('/', [SubjectController::class, 'index'])->name('index');

    Route::post('/', [SubjectController::class, 'store'])->name('store');

    Route::match(['put', 'patch'], '/{subject}', [SubjectController::class, 'update'])->name('update');

    Route::delete('/{subject}', [SubjectController::class, 'destroy'])->name('destroy');
});
