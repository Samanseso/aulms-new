<?php

use App\Http\Controllers\ClassResourceController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/resources', [ClassResourceController::class, 'index'])->name('instructor.classes.resources');
    Route::get('/instructor/classes/{section}/resources/create', [ClassResourceController::class, 'create'])->name('instructor.classes.resources.create');
    Route::get('/instructor/classes/{section}/resources/{resource}/edit', [ClassResourceController::class, 'edit'])->name('instructor.classes.resources.edit');
    Route::post('/class-resources', [ClassResourceController::class, 'store'])->name('class-resources.store');
    Route::patch('/class-resources/{resource}', [ClassResourceController::class, 'update'])->name('class-resources.update');
    Route::delete('/class-resources/{resource}', [ClassResourceController::class, 'destroy'])->name('class-resources.destroy');
    Route::post('/class-resources/{resource}/copy', [ClassResourceController::class, 'copy'])->name('class-resources.copy');
});
