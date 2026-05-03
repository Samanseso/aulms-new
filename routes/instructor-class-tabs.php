<?php

use App\Http\Controllers\InstructorClassTabController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
});
