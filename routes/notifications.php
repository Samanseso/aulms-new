<?php

use App\Http\Controllers\NotificationController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->group(function () {
    Route::get('/lms/notifications', [NotificationController::class, 'index'])->name('notifications.index');
    Route::get('/lms/notifications/latest', [NotificationController::class, 'latest'])->name('notifications.latest');
    Route::patch('/lms/notifications/{notification}/read', [NotificationController::class, 'markRead'])->name('notifications.read');
    Route::patch('/lms/notifications/read-all', [NotificationController::class, 'markAllRead'])->name('notifications.read-all');
});
