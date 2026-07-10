<?php

use App\Http\Controllers\SubjectController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix("academic/subject")->name('subject.')->group(function () {
    Route::get('/', [SubjectController::class, 'index'])->name('index');
    Route::get('/create', [SubjectController::class, 'create'])->name('create');

    Route::post('/', [SubjectController::class, 'store'])->name('store');
    Route::post('/import', [SubjectController::class, 'import'])->name('import');
    Route::get('/import/progress/{importId}', [SubjectController::class, 'importProgress'])->name('import-progress');
    Route::get('/export', [SubjectController::class, 'export'])->name('export');

    Route::get('/{subject}/edit', [SubjectController::class, 'edit'])->name('edit');

    Route::match(['put', 'patch'], '/{subject}', [SubjectController::class, 'update'])->name('update');

    Route::delete('/{subject}', [SubjectController::class, 'destroy'])->name('destroy');
});
