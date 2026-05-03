<?php

namespace App\Http\Middleware;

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

        $instructorSections = collect();
        $studentSections = collect();

        if ($user && $user->isInstructor()) {
            $instructor = $user->resolvedInstructorProfile();

            if ($instructor) {
                $instructorSections = Section::where('instructor_id', $instructor->instructor_id)
                    ->with(['subject', 'enrollments'])
                    ->orderBy('code')
                    ->get();
            }
        }

        if ($user && $user->isStudent()) {
            $student = $user->resolvedStudentProfile();

            if ($student) {
                $studentSections = Section::query()
                    ->whereHas('enrollments', function ($query) use ($student) {
                        $query->where('student_id', $student->student_id)
                            ->where(function ($inner) {
                                $inner->whereNull('status')
                                    ->orWhere('status', '!=', 'dropped');
                            });
                    })
                    ->with(['subject', 'enrollments'])
                    ->orderBy('code')
                    ->get();
            }
        }


        return array_merge(parent::share($request), [
            ...parent::share($request),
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
            'instructor_sections' => $instructorSections,
            'student_sections' => $studentSections,
        ]);
    }
}
