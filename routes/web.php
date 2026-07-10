<?php

use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::middleware(['auth'])->get('/admin', [HomeController::class, 'index'])->name('admin.home');
Route::middleware(['auth'])->get('/instructor', [HomeController::class, 'index'])->name('instructor.home');
Route::middleware(['auth'])->get('/my-classes', [HomeController::class, 'index'])->name('my-classes');
Route::middleware(['auth', 'role:instructor'])->get('/instructor/my-classes', [HomeController::class, 'index'])->name('instructor.my-classes');

Route::middleware(['auth', 'role:administrator'])->group(function () {
    Route::get('dashboard', [HomeController::class, 'index'])->name('dashboard');
    Route::get('/api/admin/dashboard', [HomeController::class, 'adminDashboard'])->name('api.admin.dashboard');
    Route::post('/api/admin/failed-jobs/{id}/retry', [HomeController::class, 'retryFailedJob'])->name('api.admin.failed-jobs.retry');
    Route::post('/api/admin/set-active-school-year', [HomeController::class, 'setActiveSchoolYear'])->name('api.admin.set-active-school-year');
});

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/dashboard', [HomeController::class, 'instructorDashboard'])->name('instructor.dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

require __DIR__.'/user.php';
require __DIR__.'/student.php';
require __DIR__.'/instructor.php';
require __DIR__.'/admin.php';

require __DIR__.'/section.php';
require __DIR__.'/subject.php';
require __DIR__.'/school-year.php';

require __DIR__.'/course.php';
require __DIR__.'/department.php';
require __DIR__.'/branch.php';

require __DIR__.'/enrollment.php';

require __DIR__.'/lesson.php';
require __DIR__.'/performance-task.php';
require __DIR__.'/rubric.php';
require __DIR__.'/activity.php';
require __DIR__.'/quiz.php';
require __DIR__.'/attendance.php';
require __DIR__.'/forum.php';
require __DIR__.'/class-resource.php';
require __DIR__.'/instructor-class-workflow.php';
require __DIR__.'/instructor-class-tabs.php';
require __DIR__.'/student-lms.php';
require __DIR__.'/notifications.php';
require __DIR__.'/export.php';
require __DIR__.'/audit.php';
