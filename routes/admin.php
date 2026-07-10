<?php

use App\Http\Controllers\AdminController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix("user")->group(function () {
    Route::redirect('/', 'user/admin');

    Route::get('admin', [AdminController::class, 'index'])->name('admin.index');
    Route::post('admin', [AdminController::class, 'store'])->name('admin.store');
    Route::patch('admin/{admin}', [AdminController::class, 'update'])->name('admin.update');
    Route::patch('admin/{admin}/status', [AdminController::class, 'setStatus'])->name('admin.status');
    Route::patch('admin/{admin}/password', [AdminController::class, 'resetPassword'])->name('admin.password');
    Route::delete('admin/{admin}', [AdminController::class, 'destroy'])->name('admin.destroy');
});
