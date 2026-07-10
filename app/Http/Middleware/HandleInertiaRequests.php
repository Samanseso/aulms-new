<?php

namespace App\Http\Middleware;

use App\Models\LmsNotification;
use App\Models\Section;
use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');

        $user = $request->user();
        $activeSchoolYearId = \App\Models\SchoolYear::activeId();

        return array_merge(parent::share($request), [
            'name' => config('app.name'),
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            'auth' => [
                'user' => $user,
            ],
            'modal' => [
                'status' => fn() => $request->session()->get('modal_status'),
                'action' => fn() => $request->session()->get('modal_action'),
                'title' => fn() => $request->session()->get('modal_title'),
                'message' => fn() => $request->session()->get('modal_message')
            ],
            'instructor_sections' => function () use ($user, $activeSchoolYearId) {
                if ($user && $user->isInstructor()) {
                    $instructor = $user->resolvedInstructorProfile();
                    if ($instructor) {
                        return Section::where('instructor_id', $instructor->instructor_id)
                            ->when($activeSchoolYearId, function ($query) use ($activeSchoolYearId) {
                                $query->where(function ($sub) use ($activeSchoolYearId) {
                                    $sub->where('school_year_id', $activeSchoolYearId)
                                        ->orWhereNull('school_year_id');
                                });
                            })
                            ->with(['subject', 'enrollments'])
                            ->orderBy('code')
                            ->get();
                    }
                }
                return collect();
            },
            'student_sections' => function () use ($user, $activeSchoolYearId) {
                if ($user && $user->isStudent()) {
                    $student = $user->resolvedStudentProfile();
                    if ($student) {
                        return Section::query()
                            ->whereHas('enrollments', function ($query) use ($student) {
                                $query->where('student_id', $student->student_id)
                                    ->where(function ($inner) {
                                        $inner->whereNull('status')
                                            ->orWhere('status', '!=', 'dropped');
                                    });
                            })
                            ->when($activeSchoolYearId, function ($query) use ($activeSchoolYearId) {
                                $query->where(function ($sub) use ($activeSchoolYearId) {
                                    $sub->where('school_year_id', $activeSchoolYearId)
                                        ->orWhereNull('school_year_id');
                                });
                            })
                            ->with(['subject', 'enrollments'])
                            ->orderBy('code')
                            ->get();
                    }
                }
                return collect();
            },
            'notifications' => function () use ($user) {
                if ($user) {
                    $unreadNotifications = LmsNotification::query()
                        ->where('user_id', $user->user_id)
                        ->whereNull('read_at')
                        ->count();

                    $notificationsList = LmsNotification::query()
                        ->where('user_id', $user->user_id)
                        ->orderBy('created_at', 'desc')
                        ->limit(25)
                        ->get();

                    return [
                        'unread_count' => $unreadNotifications,
                        'list' => $notificationsList,
                    ];
                }
                return [
                    'unread_count' => 0,
                    'list' => [],
                ];
            },
        ]);
    }
}
