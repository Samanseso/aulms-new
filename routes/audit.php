<?php

use App\Http\Controllers\AuditLogController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:administrator'])->prefix('utility')->name('utility.')->group(function () {
    Route::get('system-logs', [AuditLogController::class, 'index'])->name('system-logs');
});
