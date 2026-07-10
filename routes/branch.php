<?php

use App\Http\Controllers\BranchController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix('utility')->group(function () {


    Route::get('branch', [BranchController::class, 'index'])->name('branch.index');
    Route::get('branch/create', [BranchController::class, 'create'])->name('branch.create');
    Route::post('branch', [BranchController::class, 'store'])->name('branch.store');
    Route::get('branch/{branch}/edit', [BranchController::class, 'edit'])->name('branch.edit');
    Route::match(['put', 'patch'], 'branch/{branch}', [BranchController::class, 'update'])->name('branch.update');
    Route::delete('branch/{branch}', [BranchController::class, 'destroy'])->name('branch.destroy');
});
