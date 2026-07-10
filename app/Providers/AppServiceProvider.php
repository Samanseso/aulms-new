<?php

namespace App\Providers;

use App\Models\Activity;
use App\Models\Attendance;
use App\Models\LmsNotification;
use App\Models\PerformanceTask;
use App\Models\Quiz;
use App\Models\Section;
use App\Observers\LmsNotificationObserver;
use App\Policies\ActivityPolicy;
use App\Policies\AttendancePolicy;
use App\Policies\PerformanceTaskPolicy;
use App\Policies\QuizPolicy;
use App\Policies\SectionPolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::policy(Section::class, SectionPolicy::class);
        Gate::policy(Quiz::class, QuizPolicy::class);
        Gate::policy(Activity::class, ActivityPolicy::class);
        Gate::policy(PerformanceTask::class, PerformanceTaskPolicy::class);
        Gate::policy(Attendance::class, AttendancePolicy::class);

        LmsNotification::observe(LmsNotificationObserver::class);
    }
}
