<?php

use App\Http\Controllers\SectionController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator,instructor'])->prefix("academic/section")->name('section.')->group(function () {
    Route::match(['put', 'patch'], '/update_meeting/{section}', [SectionController::class, 'update_meeting'])->name('update_meeting');
    Route::get('/students/search', [SectionController::class, 'searchStudents'])->name('students.search');
});

Route::middleware(['auth', 'role:administrator'])->prefix("academic/section")->name('section.')->group(function () {
    Route::get('', [SectionController::class, 'index'])->name('index');
    Route::get('/create', [SectionController::class, 'create'])->name('create');
    Route::get('/instructors/search', [SectionController::class, 'searchInstructors'])->name('instructors.search');

    Route::post('', [SectionController::class, 'store'])->name('store');
    Route::post('/import', [SectionController::class, 'import'])->name('import');
    Route::get('/import/progress/{importId}', [SectionController::class, 'importProgress'])->name('import-progress');
    Route::get('/export', [SectionController::class, 'export'])->name('export');

    Route::get('/{section}/edit', [SectionController::class, 'edit'])->whereNumber('section')->name('edit');

    Route::get('/{code}', [SectionController::class, 'show'])->name('show');

    Route::match(['put', 'patch'], '/{section}', [SectionController::class, 'update'])->name('update');

    Route::delete('/{section}', [SectionController::class, 'destroy'])->name('destroy');

    Route::get('/{course_id}/{subject_id}/{section_id}/roster', [SectionController::class, 'roster'])->name('roster');

});
