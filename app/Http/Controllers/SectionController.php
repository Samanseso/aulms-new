<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Course;
use App\Models\Department;
use App\Models\Instructor;
use App\Models\Section;
use App\Models\SchoolYear;
use App\Models\Student;
use App\Models\Subject;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use App\Http\Controllers\Concerns\HandlesImports;
use App\Imports\SectionImport;
use App\Exports\SectionExport;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class SectionController extends Controller
{
    use HandlesImports;

    private const SCHEDULE_DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

    public function index(Request $request): \Inertia\Response
    {
        $search = trim((string) $request->input('search', ''));
        $branchId = $request->integer('branch_id');
        $departmentId = $request->integer('department_id');
        $courseId = $request->integer('course_id');
        $subjectId = $request->integer('subject_id');
        $instructorId = $request->integer('instructor_id');

        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');

        $allowedSorts = ['code', 'meeting_starts_at', 'meeting_ends_at', 'created_at'];
        if (!in_array($sortBy, $allowedSorts)) {
            $sortBy = 'created_at';
        }
        $sortDir = in_array(strtolower($sortDir), ['asc', 'desc']) ? $sortDir : 'desc';

        if ($search !== '') {
            $query = Section::search($search)
                ->query(fn ($q) => $q->with([
                    'course.branch',
                    'course.department',
                    'subject',
                    'instructor',
                    'enrollments',
                    'enrollments.student.course',
                    'enrollments.student.branch',
                ])
                ->when($branchId || $departmentId || $courseId, function ($courseQuery) use ($branchId, $departmentId, $courseId) {
                    $courseQuery->whereHas('course', function ($inner) use ($branchId, $departmentId, $courseId) {
                        if ($branchId) {
                            $inner->where('courses.branch_id', $branchId);
                        }
                        if ($departmentId) {
                            $inner->where('courses.department_id', $departmentId);
                        }
                        if ($courseId) {
                            $inner->where('courses.course_id', $courseId);
                        }
                    });
                })
                ->when($subjectId, fn($q2) => $q2->where('sections.subject_id', $subjectId))
                ->when($instructorId, fn($q2) => $q2->where('sections.instructor_id', $instructorId))
                ->orderBy("sections.{$sortBy}", $sortDir)
                );
        } else {
            $query = Section::query()
                ->with([
                    'course.branch',
                    'course.department',
                    'subject',
                    'instructor',
                    'enrollments',
                    'enrollments.student.course',
                    'enrollments.student.branch',
                ])
                ->when($branchId || $departmentId || $courseId, function ($courseQuery) use ($branchId, $departmentId, $courseId) {
                    $courseQuery->whereHas('course', function ($inner) use ($branchId, $departmentId, $courseId) {
                        if ($branchId) {
                            $inner->where('branch_id', $branchId);
                        }
                        if ($departmentId) {
                            $inner->where('department_id', $departmentId);
                        }
                        if ($courseId) {
                            $inner->where('course_id', $courseId);
                        }
                    });
                })
                ->when($subjectId, fn($q2) => $q2->where('subject_id', $subjectId))
                ->when($instructorId, fn($q2) => $q2->where('instructor_id', $instructorId))
                ->orderBy($sortBy, $sortDir);
        }

        $selectedCourse = $courseId
            ? Course::with(['branch', 'department'])->find($courseId)
            : null;

        $selectedSubject = $subjectId
            ? Subject::with(['course.branch', 'course.department'])->find($subjectId)
            : null;

        $selectedInstructor = $instructorId
            ? Instructor::find($instructorId)
            : null;

        $subjectsQuery = Subject::query()
            ->with(['course.branch', 'course.department'])
            ->orderBy('name', 'asc');

        if ($courseId) {
            $subjectsQuery->where('course_id', $courseId);
        } elseif ($branchId || $departmentId) {
            $subjectsQuery->whereHas('course', function ($courseQuery) use ($branchId, $departmentId) {
                if ($branchId) {
                    $courseQuery->where('branch_id', $branchId);
                }

                if ($departmentId) {
                    $courseQuery->where('department_id', $departmentId);
                }
            });
        }

        $rows = min(max((int) $request->input('rows', 12), 1), 100);

        return Inertia::render('admin/academic/section', [
            'sections' => $query->paginate($rows)->withQueryString(),
            'branches' => Branch::query()
                ->with(['departments' => fn($departmentQuery) => $departmentQuery->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
            'courses' => Course::with(['branch', 'department'])->orderBy('name')->get(),
            'subjects' => $subjectsQuery->get(),
            'schoolYears' => SchoolYear::query()->orderByDesc('start_year')->get(),
            'activeSchoolYear' => SchoolYear::query()->where('is_active', true)->first(),
            'selectedCourse' => $selectedCourse,
            'selectedSubject' => $selectedSubject,
            'selectedInstructor' => $selectedInstructor,
            'students' => [],
        ]);
    }

    public function create(Request $request): \Inertia\Response
    {
        $courseId = $request->integer('course_id');
        $subjectId = $request->integer('subject_id');
        $selectedCourse = $courseId
            ? Course::with(['branch', 'department'])->find($courseId)
            : null;
        $selectedSubject = $subjectId
            ? Subject::with(['course.branch', 'course.department'])->find($subjectId)
            : null;

        return Inertia::render('admin/academic/section-form', [
            'section' => null,
            'branches' => Branch::query()
                ->with(['departments' => fn($departmentQuery) => $departmentQuery->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
            'courses' => Course::with(['branch', 'department'])->orderBy('name')->get(),
            'subjects' => Subject::with(['course.branch', 'course.department'])->orderBy('name')->get(),
            'schoolYears' => SchoolYear::query()->orderByDesc('start_year')->get(),
            'activeSchoolYear' => SchoolYear::query()->where('is_active', true)->first(),
            'selectedCourse' => $selectedCourse,
            'selectedSubject' => $selectedSubject,
        ]);
    }

    public function edit(Section $section): \Inertia\Response
    {
        $section->load(['course.branch', 'course.department', 'subject', 'instructor', 'school_year']);

        return Inertia::render('admin/academic/section-form', [
            'section' => $section,
            'branches' => Branch::query()
                ->with(['departments' => fn($departmentQuery) => $departmentQuery->orderBy('name')])
                ->orderBy('name')
                ->get(),
            'departments' => Department::with('branch')->orderBy('name')->get(),
            'courses' => Course::with(['branch', 'department'])->orderBy('name')->get(),
            'subjects' => Subject::with(['course.branch', 'course.department'])->orderBy('name')->get(),
            'schoolYears' => SchoolYear::query()->orderByDesc('start_year')->get(),
            'activeSchoolYear' => SchoolYear::query()->where('is_active', true)->first(),
            'selectedCourse' => $section->course,
            'selectedSubject' => $section->subject,
        ]);
    }

    public function searchInstructors(Request $request): JsonResponse
    {
        $search = trim((string) $request->input('search', ''));

        if (Str::length($search) < 4) {
            return response()->json(['data' => []]);
        }

        $branchId = $request->integer('branch_id') ?: null;

        $instructors = Instructor::search($search)
            ->query(function ($query) use ($branchId) {
                $query->with(['branch:branch_id,name', 'department:department_id,name']);

                if ($branchId) {
                    $query->where(function ($inner) use ($branchId) {
                        $inner->where('branch_id', $branchId)
                            ->orWhereNull('branch_id');
                    });
                }
                
                $query->orderBy('last_name')->orderBy('first_name');
            })
            ->take(8)
            ->get()
            ->map(fn (Instructor $instructor) => [
                'instructor_id' => $instructor->instructor_id,
                'first_name' => $instructor->first_name,
                'last_name' => $instructor->last_name,
                'email' => $instructor->email,
                'branch_id' => $instructor->branch_id,
                'department_id' => $instructor->department_id,
                'branch' => $instructor->branch ? [
                    'branch_id' => $instructor->branch->branch_id,
                    'name' => $instructor->branch->name,
                ] : null,
                'department' => $instructor->department ? [
                    'department_id' => $instructor->department->department_id,
                    'name' => $instructor->department->name,
                ] : null,
            ])
            ->values();

        return response()->json(['data' => $instructors]);
    }

    public function searchStudents(Request $request): JsonResponse
    {
        $search = trim((string) $request->input('search', ''));
        $sectionId = $request->integer('section_id');

        if (Str::length($search) < 2) {
            return response()->json(['data' => []]);
        }

        $section = Section::findOrFail($sectionId);
        $enrolledStudentIds = $section->enrollments()->pluck('student_id')->toArray();

        $students = Student::search($search)
            ->query(function ($query) use ($enrolledStudentIds) {
                $query->with(['course:course_id,branch_id,name,code', 'branch:branch_id,name'])
                    ->whereNotIn('student_id', $enrolledStudentIds)
                    ->orderBy('last_name')
                    ->orderBy('first_name');
            })
            ->take(20)
            ->get()
            ->map(fn (Student $student) => [
                'student_id' => $student->student_id,
                'first_name' => $student->first_name,
                'last_name' => $student->last_name,
                'student_number' => $student->student_number,
                'email' => $student->email,
                'year_level' => $student->year_level,
                'branch' => $student->branch ? [
                    'branch_id' => $student->branch->branch_id,
                    'name' => $student->branch->name,
                ] : null,
                'course' => $student->course ? [
                    'course_id' => $student->course->course_id,
                    'name' => $student->course->name,
                    'code' => $student->course->code,
                ] : null,
            ])
            ->values();

        return response()->json(['data' => $students]);
    }


    public function store(Request $request): RedirectResponse
    {
        $this->prepareSectionPayload($request);

        $validated = $request->validate([
            'course_id'         => ['required', 'integer', 'exists:courses,course_id'],
            'subject_id'        => [
                'required',
                'integer',
                Rule::exists('subjects', 'subject_id')->where(function ($query) use ($request) {
                    $query->where('course_id', $request->integer('course_id'));
                }),
            ],
            'school_year_id'    => ['nullable', 'integer', 'exists:school_year,school_year_id'],
            'instructor_id'     => ['nullable', 'integer', 'exists:instructors,instructor_id'],
            'code'              => ['required', 'string', 'max:100'],
            'schedule'          => ['nullable', 'array'],
            'schedule.*'        => ['string', Rule::in(self::SCHEDULE_DAYS)],
            'meeting_url'       => ['nullable', 'url', 'max:255'],
            'meeting_starts_at' => ['nullable', 'date_format:H:i'],
            'meeting_ends_at'   => ['nullable', 'date_format:H:i'],
            'max_students'      => ['required', 'integer', 'min:1'],
        ]);

        if (empty($validated['school_year_id'])) {
            $validated['school_year_id'] = SchoolYear::query()->where('is_active', true)->value('school_year_id');
        }

        $section = Section::create($validated);
        $section->load(['course', 'subject']);
        $this->audit('section.created', $section, ['code' => $section->code]);

        return redirect()->route('section.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'create',
            'modal_title'   => 'Section created',
            'modal_message' => 'Section was created successfully.',
        ]);
    }

    public function show($code)
    {
        // Get sections for this course and subject with their subject loads for semester info
        $section = Section::where('code', $code)
            ->with(['instructor', 'subject', 'enrollments', 'enrollments.student', 'enrollments.student.course:course_id,code'])
            ->firstOrFail();

        return Inertia::render('admin/academic/section-details', [
            'section' => $section,
            'instructors' => Instructor::all(),
            'students' => [],
        ]);
    }

    public function update(Request $request, int $section_id): RedirectResponse
    {
        $section = Section::findOrFail($section_id);
        $this->prepareSectionPayload($request);

        $academicRules = $request->has('course_id') || $request->has('subject_id')
            ? [
                'course_id'  => ['required', 'integer', 'exists:courses,course_id'],
                'subject_id' => [
                    'required',
                    'integer',
                    Rule::exists('subjects', 'subject_id')->where(function ($query) use ($request) {
                        $query->where('course_id', $request->integer('course_id'));
                    }),
                ],
            ]
            : [];

        $validated = $request->validate($academicRules + [
            'instructor_id'     => ['nullable', 'integer', 'exists:instructors,instructor_id'],
            'school_year_id'    => ['nullable', 'integer', 'exists:school_year,school_year_id'],
            'code'              => ['required', 'string', 'max:100'],
            'schedule'          => ['nullable', 'array'],
            'schedule.*'        => ['string', Rule::in(self::SCHEDULE_DAYS)],
            'meeting_url'       => ['nullable', 'url', 'max:255'],
            'meeting_starts_at' => ['nullable', 'date_format:H:i'],
            'meeting_ends_at'   => ['nullable', 'date_format:H:i'],
            'max_students'      => ['required', 'integer', 'min:1'],
        ]);

        $section->update($validated);
        $section->load(['course', 'subject']);
        $this->audit('section.updated', $section, ['code' => $section->code]);

        $redirect = $request->has('course_id') || $request->has('subject_id')
            ? redirect()->route('section.index')
            : redirect()->route('section.show', $section->code);

        return $redirect->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Section updated',
            'modal_message' => 'Section was updated successfully.',
        ]);
    }

    public function update_meeting(Request $request, int $section_id): RedirectResponse
    {
        $section = Section::findOrFail($section_id);
        $user = $request->user();

        if ($user?->hasRole('instructor')) {
            $instructor = $user->resolvedInstructorProfile();

            abort_unless(
                $instructor && (int) $section->instructor_id === (int) $instructor->instructor_id,
                403
            );
        }

        $validated = $request->validate([
            'meeting_url' => ['nullable', 'url', 'max:255']
        ]);

        $section->update($validated);
        $this->audit('section.meeting_updated', $section, ['meeting_url' => $section->meeting_url]);

        return back()->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Meeting created',
            'modal_message' => 'Meeting was created successfully.',
        ]);
    }


    public function roster($course_id, $subject_id, $section_id): \Inertia\Response
    {
        $course  = Course::findOrFail($course_id);
        $subject = Subject::findOrFail($subject_id);
        $section = Section::with(['enrollments.student.course', 'enrollments.student.branch', 'instructor'])->findOrFail($section_id);

        return Inertia::render('admin/academic/manage-roster', [
            'course'   => $course,
            'subject'  => $subject,
            'section'  => $section,
            'students' => [],
        ]);
    }

    public function destroy(Section $section): RedirectResponse
    {
        $code = $section->code;
        $section->delete();
        $this->audit('section.deleted', $section, ['code' => $code]);

        return redirect()->route('section.index')->with([
            'modal_status'  => 'success',
            'modal_action'  => 'delete',
            'modal_title'   => 'Section deleted',
            'modal_message' => "Section {$code} was deleted successfully.",
        ]);
    }

    private function prepareSectionPayload(Request $request): void
    {
        $merge = [];

        if ($request->has('schedule')) {
            $merge['schedule'] = $this->normaliseScheduleInput($request->input('schedule'));
        }

        if ($request->has('meeting_starts_at')) {
            $merge['meeting_starts_at'] = $this->normaliseMeetingTimeInput($request->input('meeting_starts_at'));
        }

        if ($request->has('meeting_ends_at')) {
            $merge['meeting_ends_at'] = $this->normaliseMeetingTimeInput($request->input('meeting_ends_at'));
        }

        if ($merge !== []) {
            $request->merge($merge);
        }
    }

    private function normaliseScheduleInput(mixed $value): ?array
    {
        if ($value === null || $value === '') {
            return null;
        }

        if (is_array($value)) {
            $days = collect($value)
                ->map(fn ($day) => strtoupper(trim((string) $day)))
                ->filter(fn ($day) => in_array($day, self::SCHEDULE_DAYS, true))
                ->unique()
                ->values()
                ->all();

            return $days === [] ? null : $days;
        }

        $value = trim((string) $value);

        if ($value === '') {
            return null;
        }

        $decoded = json_decode($value, true);

        if (is_array($decoded)) {
            return $this->normaliseScheduleInput($decoded);
        }

        $upper = strtoupper($value);
        $days = [];
        $aliases = [
            'SUNDAY' => 'SUN',
            'SUN' => 'SUN',
            'MONDAY' => 'MON',
            'MON' => 'MON',
            'TUESDAY' => 'TUE',
            'TUES' => 'TUE',
            'TUE' => 'TUE',
            'WEDNESDAY' => 'WED',
            'WED' => 'WED',
            'THURSDAY' => 'THU',
            'THURS' => 'THU',
            'THU' => 'THU',
            'FRIDAY' => 'FRI',
            'FRI' => 'FRI',
            'SATURDAY' => 'SAT',
            'SAT' => 'SAT',
        ];

        foreach ($aliases as $word => $day) {
            if (preg_match('/\b'.preg_quote($word, '/').'\b/', $upper)) {
                $days[] = $day;
            }
        }

        if ($days === []) {
            $compact = preg_replace('/[^A-Z]/', '', preg_split('/[\d(]/', $upper)[0] ?? '');
            $patterns = [
                'TTH' => ['TUE', 'THU'],
                'TH' => ['THU'],
                'MWF' => ['MON', 'WED', 'FRI'],
                'MW' => ['MON', 'WED'],
                'WF' => ['WED', 'FRI'],
                'TF' => ['TUE', 'FRI'],
            ];

            foreach ($patterns as $pattern => $patternDays) {
                if (str_contains($compact, $pattern)) {
                    array_push($days, ...$patternDays);
                    $compact = str_replace($pattern, '', $compact);
                }
            }

            foreach (str_split($compact) as $letter) {
                $day = match ($letter) {
                    'M' => 'MON',
                    'T' => 'TUE',
                    'W' => 'WED',
                    'F' => 'FRI',
                    'S' => 'SAT',
                    default => null,
                };

                if ($day) {
                    $days[] = $day;
                }
            }
        }

        $days = array_values(array_unique($days));
        usort($days, fn (string $first, string $second) => array_search($first, self::SCHEDULE_DAYS, true) <=> array_search($second, self::SCHEDULE_DAYS, true));

        return $days === [] ? null : $days;
    }

    private function normaliseMeetingTimeInput(mixed $value): ?string
    {
        $value = trim((string) $value);

        if ($value === '') {
            return null;
        }

        if (! preg_match('/(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?\s*(AM|PM)?/i', $value, $match)) {
            return null;
        }

        $hour = (int) $match[1];
        $minute = (int) ($match[2] ?? 0);
        $period = strtoupper($match[4] ?? '');

        if ($period === 'PM' && $hour < 12) {
            $hour += 12;
        }

        if ($period === 'AM' && $hour === 12) {
            $hour = 0;
        }

        if ($hour > 23 || $minute > 59) {
            return null;
        }

        return sprintf('%02d:%02d', $hour, $minute);
    }

    public function import(Request $request): RedirectResponse
    {
        return $this->runImport(
            $request,
            new SectionImport,
            SectionImport::importToDbMap(),
            'Section import',
            '/academic/section',
            'section.index'
        );
    }

    public function export(Request $request)
    {
        $filters = $request->only(['search', 'branch_id', 'department_id', 'course_id', 'subject_id', 'instructor_id']);
        return Excel::download(new SectionExport($filters), 'sections.xlsx');
    }
}
