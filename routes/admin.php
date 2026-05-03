<?php

use App\Http\Controllers\AdminController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix("user")->group(function () {
    Route::redirect('/', 'user/admin');

    Route::get('admin', [AdminController::class, 'index'])->name('admin.index');

});
