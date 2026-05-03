<?php

use App\Http\Controllers\RubricController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/rubrics', [RubricController::class, 'index'])->name('instructor.rubrics');
    Route::get('/api/rubrics', [RubricController::class, 'apiIndex'])->name('api.rubrics.index');
    Route::post('/api/rubrics', [RubricController::class, 'apiStore'])->name('api.rubrics.store');
    Route::patch('/api/rubrics/{rubric}', [RubricController::class, 'apiUpdate'])->name('api.rubrics.update');
});
