<?php

namespace App\Http\Controllers;

use App\Models\AcademicTerm;
use App\Models\Activity;
use App\Models\Attendance;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Instructor;
use App\Models\PerformanceTask;
use App\Models\Post;
use App\Models\Quiz;
use App\Models\SchoolYear;
use App\Models\Section;
use App\Models\Student;
use App\Models\User;
use App\Models\ActivitySubmission;
use App\Models\PerformanceTaskSubmission;
use App\Models\ForumPost;
use App\Models\Response;
use App\Support\AdminDashboardReportService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index(Request $request)
    {
        if (Auth::check()) {
            // Redirect to email verification if not verified
            $user = Auth::user();

            switch ($user->role) {
                case 'administrator':
                    return Inertia::render('admin/lms-dashboard', [
                        'dashboard' => $this->adminLmsDashboard(),
                    ]);
                case 'instructor':
                    return redirect()->route('instructor.dashboard');
                case 'student':
                    return redirect()->route('student.classes.index');
                default:
                    abort(403, 'Unauthorized');
            }
        }

        return redirect()->route('login');
    }

    public function adminDashboard(Request $request): \Illuminate\Http\JsonResponse
    {
        abort_unless($request->user()?->isAdministrator(), 403);

        return response()->json([
            'data' => $this->adminLmsDashboard(),
        ]);
    }

    public function retryFailedJob(Request $request, $id): \Illuminate\Http\JsonResponse
    {
        abort_unless($request->user()?->isAdministrator(), 403);

        try {
            \Illuminate\Support\Facades\Artisan::call('queue:retry', ['id' => $id]);
            return response()->json([
                'success' => true,
                'message' => "Job #{$id} has been pushed back to the queue.",
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => "Failed to retry job: " . $e->getMessage(),
            ], 500);
        }
    }

    public function setActiveSchoolYear(Request $request): \Illuminate\Http\JsonResponse
    {
        abort_unless($request->user()?->isAdministrator(), 403);

        $validated = $request->validate([
            'school_year_id' => 'required|exists:school_year,school_year_id',
        ]);

        $request->session()->put('selected_school_year_id', (int) $validated['school_year_id']);

        return response()->json([
            'success' => true,
            'message' => 'School year changed successfully.',
        ]);
    }

    private function instructorSubjectDashboard($sections): array
    {
        $sectionIds = $sections->pluck('section_id');
        $attendances = Attendance::query()
            ->whereIn('section_id', $sectionIds)
            ->with('records')
            ->get(['attendance_id', 'section_id', 'meeting_at', 'term']);

        $attendanceBySection = $attendances->groupBy('section_id');
        $subjects = $sections
            ->groupBy(fn (Section $section) => $section->subject_id ?: 'unassigned')
            ->map(function ($subjectSections) use ($attendanceBySection) {
                $first = $subjectSections->first();
                $subjectAttendances = $subjectSections->flatMap(
                    fn (Section $section) => $attendanceBySection->get($section->section_id, collect())
                );
                $subjectStats = $this->attendanceStats($subjectSections, $attendanceBySection);
                $sessionCount = $subjectAttendances->count();

                return [
                    'subject_id' => $first?->subject_id,
                    'subject_code' => $first?->subject?->code,
                    'subject_name' => $first?->subject?->name ?? 'Unassigned Subject',
                    'sections_count' => $subjectSections->count(),
                    'students_count' => $subjectSections->sum('enrollments_count'),
                    'lessons_count' => $subjectSections->sum('lessons_count'),
                    'activities_count' => $subjectSections->sum('activities_count'),
                    'performance_tasks_count' => $subjectSections->sum('performance_tasks_count'),
                    'quizzes_count' => $subjectSections->sum('quizzes_count'),
                    'attendance_sessions_count' => $sessionCount,
                    'attendance_rate' => $subjectStats['rate'],
                    'sections_needing_attendance' => $subjectSections
                        ->filter(function (Section $section) use ($attendanceBySection) {
                            $lastAttendance = $attendanceBySection
                                ->get($section->section_id, collect())
                                ->whereNotNull('meeting_at')
                                ->sortByDesc('meeting_at')
                                ->first()
                                ?->meeting_at;

                            return ! $lastAttendance || $lastAttendance->lt(now()->subDays(7));
                        })
                        ->count(),
                    'sections' => $subjectSections->map(function (Section $section) use ($attendanceBySection) {
                        $sectionAttendances = $attendanceBySection->get($section->section_id, collect());
                        $lastAttendance = $sectionAttendances
                            ->whereNotNull('meeting_at')
                            ->sortByDesc('meeting_at')
                            ->first()
                            ?->meeting_at;
                        $sectionStats = $this->attendanceStats(collect([$section]), collect([$section->section_id => $sectionAttendances]));

                        return [
                            'section_id' => $section->section_id,
                            'code' => $section->code,
                            'course_code' => $section->course?->code,
                            'students_count' => $section->enrollments_count,
                            'lessons_count' => $section->lessons_count,
                            'activities_count' => $section->activities_count,
                            'performance_tasks_count' => $section->performance_tasks_count,
                            'quizzes_count' => $section->quizzes_count,
                            'attendance_sessions_count' => $sectionAttendances->count(),
                            'attendance_rate' => $sectionStats['rate'],
                            'last_attendance_at' => $lastAttendance?->toDateTimeString(),
                            'needs_attendance' => ! $lastAttendance || $lastAttendance->lt(now()->subDays(7)),
                        ];
                    })->values(),
                ];
            })
            ->values();

        $overallStats = $this->attendanceStats($sections, $attendanceBySection);

        return [
            'totals' => [
                'subjects' => $subjects->count(),
                'sections' => $sections->count(),
                'students' => $sections->sum('enrollments_count'),
                'activities' => $sections->sum('activities_count'),
                'assessments' => $sections->sum('performance_tasks_count') + $sections->sum('quizzes_count'),
                'attendance_sessions' => $attendances->count(),
                'attendance_rate' => $overallStats['rate'],
                'sections_needing_attendance' => $subjects->sum('sections_needing_attendance'),
            ],
            'subjects' => $subjects,
        ];
    }

    private function adminLmsDashboard(): array
    {
        $selectedSchoolYearId = request()->session()->get('selected_school_year_id') ?: \App\Models\SchoolYear::activeId();

        $activeSections = Section::query()
            ->when($selectedSchoolYearId, fn ($q) => $q->where('school_year_id', $selectedSchoolYearId))
            ->count();
        $studentCount = Student::query()->count();
        $instructorCount = Instructor::query()->count();
        $enrollmentCount = Enrollment::query()
            ->where(function ($query) {
                $query->whereNull('status')
                    ->orWhere('status', '!=', 'dropped');
            })
            ->when($selectedSchoolYearId, function ($q) use ($selectedSchoolYearId) {
                $q->whereHas('section', fn ($sq) => $sq->where('school_year_id', $selectedSchoolYearId));
            })
            ->count();
        $attendanceSessions = Attendance::query()
            ->when($selectedSchoolYearId, function ($q) use ($selectedSchoolYearId) {
                $q->whereHas('section', fn ($sq) => $sq->where('school_year_id', $selectedSchoolYearId));
            })
            ->count();

        $studentsByCourse = Student::query()
            ->join('courses', 'students.course_id', '=', 'courses.course_id')
            ->select('courses.code', 'courses.name', \Illuminate\Support\Facades\DB::raw('count(*) as count'))
            ->groupBy('students.course_id', 'courses.course_id', 'courses.code', 'courses.name')
            ->orderByDesc('count')
            ->limit(5)
            ->get()
            ->toArray();

        $studentsByBranch = Student::query()
            ->join('branches', 'students.branch_id', '=', 'branches.branch_id')
            ->select('branches.name', \Illuminate\Support\Facades\DB::raw('count(*) as count'))
            ->groupBy('students.branch_id', 'branches.branch_id', 'branches.name')
            ->orderByDesc('count')
            ->limit(5)
            ->get()
            ->toArray();

        $totalMaxStudents = Section::query()
            ->when($selectedSchoolYearId, fn ($q) => $q->where('school_year_id', $selectedSchoolYearId))
            ->sum('max_students');
        $avgOccupancy = $totalMaxStudents > 0 ? round(($enrollmentCount / $totalMaxStudents) * 100) : 0;

        $sectionOccupancy = Section::query()
            ->when($selectedSchoolYearId, fn ($q) => $q->where('school_year_id', $selectedSchoolYearId))
            ->with(['course', 'subject', 'instructor'])
            ->withCount('enrollments')
            ->orderByDesc('enrollments_count')
            ->limit(5)
            ->get()
            ->map(function ($section) {
                return [
                    'code' => $section->code,
                    'course_code' => $section->course?->code ?? 'N/A',
                    'subject_name' => $section->subject?->name ?? 'N/A',
                    'instructor_name' => $section->instructor ? ($section->instructor->first_name . ' ' . $section->instructor->last_name) : 'Unassigned',
                    'max_students' => $section->max_students ?? 40,
                    'enrolled_count' => $section->enrollments_count,
                    'occupancy_rate' => ($section->max_students ?? 40) > 0 ? round(($section->enrollments_count / ($section->max_students ?? 40)) * 100) : 0,
                ];
            })
            ->toArray();

        $recentActivity = collect()
            ->merge(Activity::query()
                ->latest()
                ->limit(5)
                ->get(['activity_id', 'title', 'section_id', 'created_at'])
                ->map(fn (Activity $activity) => [
                    'id' => 'activity-'.$activity->activity_id,
                    'title' => 'Activity: '.$activity->title,
                    'description' => 'Posted in section #'.$activity->section_id,
                    'created_at' => $activity->created_at?->toDateTimeString(),
                ]))
            ->merge(Quiz::query()
                ->latest()
                ->limit(5)
                ->get(['quiz_id', 'title', 'type', 'section_id', 'created_at'])
                ->map(fn (Quiz $quiz) => [
                    'id' => 'quiz-'.$quiz->quiz_id,
                    'title' => ucfirst($quiz->type).': '.$quiz->title,
                    'description' => 'Assessment in section #'.$quiz->section_id,
                    'created_at' => $quiz->created_at?->toDateTimeString(),
                ]))
            ->merge(PerformanceTask::query()
                ->latest()
                ->limit(5)
                ->get(['performance_task_id', 'title', 'section_id', 'created_at'])
                ->map(fn (PerformanceTask $task) => [
                    'id' => 'performance-task-'.$task->performance_task_id,
                    'title' => 'Performance task: '.$task->title,
                    'description' => 'Posted in section #'.$task->section_id,
                    'created_at' => $task->created_at?->toDateTimeString(),
                ]))
            ->sortByDesc('created_at')
            ->take(8)
            ->values();

        $courseCount = Course::query()->count();

        // 7 days system interactions chart data
        $last7Days = collect(range(6, 0))->mapWithKeys(function ($daysAgo) {
            $date = now()->subDays($daysAgo)->toDateString();
            $dayName = now()->subDays($daysAgo)->format('D'); // e.g. "Mon"
            return [$date => ['day' => $dayName, 'count' => 0]];
        })->toArray();

        $interactions = \App\Models\AuditLog::query()
            ->where('created_at', '>=', now()->subDays(6)->startOfDay())
            ->select(\Illuminate\Support\Facades\DB::raw('DATE(created_at) as date'), \Illuminate\Support\Facades\DB::raw('count(*) as count'))
            ->groupBy(\Illuminate\Support\Facades\DB::raw('DATE(created_at)'))
            ->get();

        foreach ($interactions as $item) {
            if (isset($last7Days[$item->date])) {
                $last7Days[$item->date]['count'] = $item->count;
            }
        }
        $systemInteractions = array_values($last7Days);

        // Failed jobs with Retry action support
        $failedJobs = \Illuminate\Support\Facades\DB::table('failed_jobs')
            ->select('id', 'connection', 'queue', 'exception', 'failed_at')
            ->orderByDesc('id')
            ->limit(5)
            ->get()
            ->map(function ($job) {
                return [
                    'id' => $job->id,
                    'queue' => $job->queue,
                    'failed_at' => $job->failed_at,
                    'error' => Str::limit($job->exception, 150),
                ];
            })
            ->toArray();

        // Recent user activity (detailed audit log table)
        $recentUserActivity = \App\Models\AuditLog::query()
            ->with('user')
            ->latest('audit_log_id')
            ->limit(10)
            ->get()
            ->map(function ($log) {
                return [
                    'id' => $log->audit_log_id,
                    'user_name' => $log->user ? ($log->user->name ?? $log->user->email) : 'System',
                    'user_email' => $log->user?->email,
                    'user_avatar' => $log->user?->avatar ? Storage::url($log->user->avatar) : null,
                    'action' => $log->action,
                    'ip_address' => $log->ip_address,
                    'timestamp' => $log->created_at?->toDateTimeString(),
                ];
            })
            ->toArray();

        $schoolYears = \App\Models\SchoolYear::with('academicTerms')
            ->orderByDesc('start_year')
            ->get()
            ->map(function ($sy) {
                return [
                    'school_year_id' => $sy->school_year_id,
                    'label' => "SY {$sy->start_year}-{$sy->end_year}",
                    'is_active' => $sy->is_active,
                    'terms' => $sy->academicTerms->map(function ($term) {
                        return [
                            'academic_term_id' => $term->academic_term_id,
                            'name' => $term->name,
                            'code' => $term->code,
                            'is_active' => $term->is_active,
                        ];
                    })->toArray(),
                ];
            })
            ->toArray();

        return [
            'metrics' => [
                ['label' => 'Total Students', 'value' => $studentCount, 'description' => 'Registered student profiles'],
                ['label' => 'Total Instructors', 'value' => $instructorCount, 'description' => 'Registered instructor profiles'],
                ['label' => 'Class Sections', 'value' => $activeSections, 'description' => 'Active LMS class sections'],
                ['label' => 'Average Occupancy', 'value' => $avgOccupancy . '%', 'description' => 'Fill rate across all sections'],
            ],
            'total_students' => $studentCount,
            'active_sections' => $activeSections,
            'total_instructors' => $instructorCount,
            'total_courses' => $courseCount,
            'students_by_course' => $studentsByCourse,
            'students_by_branch' => $studentsByBranch,
            'section_occupancy' => $sectionOccupancy,
            'recent_activity' => $recentActivity,
            'system_interactions' => $systemInteractions,
            'failed_jobs' => $failedJobs,
            'recent_user_activity' => $recentUserActivity,
            'school_years' => $schoolYears,
            'selected_school_year_id' => $selectedSchoolYearId,
        ];
    }

    private function attendanceStats($sections, $attendanceBySection): array
    {
        $total = 0;
        $counted = 0;

        foreach ($sections as $section) {
            $attendances = $attendanceBySection->get($section->section_id, collect());

            foreach ($attendances as $attendance) {
                $meetingAt = $attendance->meeting_at ? Carbon::parse($attendance->meeting_at) : null;
                $eligibleEnrollments = $section->enrollments->filter(
                    fn (Enrollment $enrollment) => $this->enrollmentActiveOn($enrollment, $meetingAt)
                );
                $absentCount = $attendance->records->where('status', 'absent')->count();

                $total += $eligibleEnrollments->count();
                $counted += max($eligibleEnrollments->count() - $absentCount, 0);
            }
        }

        return [
            'counted' => $counted,
            'total' => $total,
            'rate' => $total > 0 ? round(($counted / $total) * 100) : null,
        ];
    }

    private function enrollmentActiveOn(Enrollment $enrollment, ?Carbon $meetingAt): bool
    {
        if (! $meetingAt) {
            return true;
        }

        $enrolledAt = $enrollment->enrolled_at
            ? Carbon::parse($enrollment->enrolled_at)->startOfDay()
            : null;
        $droppedAt = $enrollment->dropped_at
            ? Carbon::parse($enrollment->dropped_at)->endOfDay()
            : null;

        return (! $enrolledAt || $enrolledAt->lte($meetingAt))
            && (! $droppedAt || $droppedAt->gte($meetingAt));
    }

    public function instructorDashboard(Request $request)
    {
        abort_unless($request->user()?->isInstructor(), 403);
        $user = $request->user();
        
        $instructor = Instructor::where('user_id', $user->user_id)->firstOrFail();
        
        // Active sections this term
        $selectedSchoolYearId = $request->session()->get('selected_school_year_id') ?: \App\Models\SchoolYear::activeId();
        $sections = Section::query()
            ->where('instructor_id', $instructor->instructor_id)
            ->when($selectedSchoolYearId, fn ($q) => $q->where('school_year_id', $selectedSchoolYearId))
            ->get();
            
        $activeClassesCount = $sections->count();
        $instructorSections = $sections->pluck('section_id');
        
        // Ungraded activities
        $ungradedActivitiesCount = ActivitySubmission::whereIn('activity_id', function ($query) use ($instructorSections) {
            $query->select('activity_id')->from('activities')->whereIn('section_id', $instructorSections);
        })
        ->where('status', 'pending')
        ->where('is_latest', true)
        ->count();
        
        // Ungraded performance tasks
        $ungradedTasksCount = PerformanceTaskSubmission::whereIn('performance_task_id', function ($query) use ($instructorSections) {
            $query->select('performance_task_id')->from('performance_tasks')->whereIn('section_id', $instructorSections);
        })
        ->where('status', 'pending')
        ->count();
        
        // Forum engagement
        $forumEngagementCount = ForumPost::whereHas('topic', function ($query) use ($instructor) {
            $query->where('instructor_id', $instructor->instructor_id);
        })->count();
        
        // Doughnut Chart data (Submission Rates)
        $totalExpectedSubmissions = 0;
        $totalActualSubmissions = 0;
        
        foreach ($sections as $section) {
            $studentCount = Enrollment::where('section_id', $section->section_id)
                ->where(function ($query) {
                    $query->whereNull('status')
                        ->orWhere('status', '!=', 'dropped');
                })
                ->count();
                
            $activitiesCount = Activity::where('section_id', $section->section_id)->count();
            $tasksCount = PerformanceTask::where('section_id', $section->section_id)->count();
            
            $totalExpectedSubmissions += ($activitiesCount + $tasksCount) * $studentCount;
            
            $activityIds = Activity::where('section_id', $section->section_id)->pluck('activity_id');
            $taskIds = PerformanceTask::where('section_id', $section->section_id)->pluck('performance_task_id');
            
            if ($activityIds->isNotEmpty()) {
                $totalActualSubmissions += ActivitySubmission::whereIn('activity_id', $activityIds)
                    ->where('is_latest', true)
                    ->count();
            }
            if ($taskIds->isNotEmpty()) {
                $totalActualSubmissions += PerformanceTaskSubmission::whereIn('performance_task_id', $taskIds)->count();
            }
        }
        
        $submissionRate = $totalExpectedSubmissions > 0 
            ? round(($totalActualSubmissions / $totalExpectedSubmissions) * 100) 
            : 100;
            
        // Area Chart data (Attendance Trends)
        $recentAttendance = Attendance::where('instructor_id', $instructor->instructor_id)
            ->whereNotNull('meeting_at')
            ->orderBy('meeting_at', 'asc')
            ->limit(8)
            ->get()
            ->map(function ($attendance) {
                $totalCount = $attendance->records()->count();
                $presentCount = $attendance->records()->whereIn('status', ['present', 'late'])->count();
                $rate = $totalCount > 0 ? round(($presentCount / $totalCount) * 100) : 0;
                return [
                    'date' => $attendance->meeting_at->format('M d'),
                    'rate' => $rate,
                ];
            })
            ->toArray();
            
        // Today's schedule
        $todayDayName = strtoupper(now()->format('D'));
        $todaySchedule = $sections->filter(function ($section) use ($todayDayName) {
            return is_array($section->schedule) && in_array($todayDayName, $section->schedule);
        })
        ->map(function ($section) {
            return [
                'section_id' => $section->section_id,
                'code' => $section->code,
                'subject_name' => $section->subject?->name ?? 'N/A',
                'subject_code' => $section->subject?->code ?? 'N/A',
                'meeting_starts_at' => $section->meeting_starts_at,
                'meeting_ends_at' => $section->meeting_ends_at,
                'meeting_url' => $section->meeting_url,
            ];
        })
        ->values()
        ->toArray();
        
        // Recent submissions table
        $recentActivitySubmissions = ActivitySubmission::whereIn('activity_id', function ($query) use ($instructorSections) {
            $query->select('activity_id')->from('activities')->whereIn('section_id', $instructorSections);
        })
        ->where('is_latest', true)
        ->with(['student.user', 'activity'])
        ->orderByDesc('submitted_at')
        ->limit(10)
        ->get()
        ->map(function ($sub) {
            return [
                'id' => 'activity-' . $sub->id,
                'student_name' => $sub->student ? ($sub->student->first_name . ' ' . $sub->student->last_name) : 'Student',
                'student_avatar' => $sub->student?->user?->avatar ? \Illuminate\Support\Facades\Storage::url($sub->student->user->avatar) : null,
                'title' => $sub->activity->title ?? 'Untitled Activity',
                'type' => 'Activity',
                'submitted_at' => $sub->submitted_at?->toDateTimeString(),
                'grade_url' => "/instructor/classes/{$sub->activity->section_id}/activity",
            ];
        });

        $recentTaskSubmissions = PerformanceTaskSubmission::whereIn('performance_task_id', function ($query) use ($instructorSections) {
            $query->select('performance_task_id')->from('performance_tasks')->whereIn('section_id', $instructorSections);
        })
        ->with(['student.user', 'performanceTask'])
        ->orderByDesc('submitted_at')
        ->limit(10)
        ->get()
        ->map(function ($sub) {
            return [
                'id' => 'task-' . $sub->id,
                'student_name' => $sub->student ? ($sub->student->first_name . ' ' . $sub->student->last_name) : 'Student',
                'student_avatar' => $sub->student?->user?->avatar ? \Illuminate\Support\Facades\Storage::url($sub->student->user->avatar) : null,
                'title' => $sub->performanceTask->title ?? 'Untitled Task',
                'type' => 'Performance Task',
                'submitted_at' => $sub->submitted_at?->toDateTimeString(),
                'grade_url' => "/instructor/classes/{$sub->performanceTask->section_id}/performance-tasks",
            ];
        });

        $recentQuizResponses = Response::whereIn('quiz_id', function ($query) use ($instructorSections) {
            $query->select('quiz_id')->from('quizzes')->whereIn('section_id', $instructorSections);
        })
        ->with(['user', 'quiz'])
        ->orderByDesc('created_at')
        ->limit(10)
        ->get()
        ->map(function ($sub) {
            return [
                'id' => 'quiz-' . $sub->id,
                'student_name' => $sub->user ? $sub->user->name : 'Student',
                'student_avatar' => $sub->user?->avatar ? \Illuminate\Support\Facades\Storage::url($sub->user->avatar) : null,
                'title' => $sub->quiz->title ?? 'Untitled Quiz',
                'type' => 'Quiz',
                'submitted_at' => $sub->created_at?->toDateTimeString(),
                'grade_url' => "/instructor/classes/{$sub->quiz->section_id}/quiz",
            ];
        });

        $recentSubmissions = $recentActivitySubmissions
            ->merge($recentTaskSubmissions)
            ->merge($recentQuizResponses)
            ->sortByDesc('submitted_at')
            ->take(8)
            ->values()
            ->toArray();
            
        return Inertia::render('instructor/dashboard', [
            'dashboard' => [
                'active_classes' => $activeClassesCount,
                'ungraded_activities' => $ungradedActivitiesCount,
                'ungraded_tasks' => $ungradedTasksCount,
                'forum_engagement' => $forumEngagementCount,
                'submission_rate' => $submissionRate,
                'total_expected_submissions' => $totalExpectedSubmissions,
                'total_actual_submissions' => $totalActualSubmissions,
                'attendance_trends' => $recentAttendance,
                'today_schedule' => $todaySchedule,
                'recent_submissions' => $recentSubmissions,
            ]
        ]);
    }
}
