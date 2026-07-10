<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\AttendanceRecord;
use App\Models\Enrollment;
use App\Models\Section;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AttendanceController extends Controller
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
    private const TERM_ORDER_SQL = "CASE term WHEN 'Preliminaries' THEN 1 WHEN 'Midterm' THEN 2 WHEN 'Semi-finals' THEN 3 WHEN 'Finals' THEN 4 ELSE 5 END";
    private const STUDENT_STATUSES = ['present', 'absent', 'late', 'excused'];
    private const EXCEPTION_STATUSES = ['absent', 'late', 'excused'];

    public function index(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments.student.course']);

        return Inertia::render('instructor/attendance', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'sections' => $this->sectionsFor($instructor->instructor_id),
            'students' => $this->studentsFor($section),
            'attendances' => $this->attendanceQuery($section)
                ->with(['records.student'])
                ->get(),
        ]);
    }

    public function create(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments.student.course']);

        return Inertia::render('instructor/attendance-form', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'sections' => $this->sectionsFor($instructor->instructor_id),
            'students' => $this->studentsFor($section),
            'nextAttendanceNo' => ((int) $section->attendances()->max('attendance_no')) + 1,
        ]);
    }

    public function store(Request $request, Section $section): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['enrollments']);

        $validated = $request->validate([
            'term' => ['required', 'string', Rule::in(self::TERMS)],
            'meeting_date' => ['required', 'date'],
            'meeting_time' => ['nullable', 'date_format:H:i'],
            'title' => ['nullable', 'string', 'max:255'],
            'records' => ['nullable', 'array'],
            'records.*.student_id' => ['required', 'integer', 'exists:students,student_id'],
            'records.*.status' => ['required', 'string', Rule::in(self::STUDENT_STATUSES)],
            'records.*.remarks' => ['nullable', 'string', 'max:1000'],
        ]);

        $meetingAt = Carbon::parse($validated['meeting_date'].' '.(($validated['meeting_time'] ?? null) ?: '00:00'))->seconds(0);
        $meetingKey = $meetingAt->toDateTimeString();
        $exceptionRecords = collect($validated['records'] ?? [])
            ->filter(fn ($record) => in_array($record['status'], self::EXCEPTION_STATUSES, true))
            ->values();

        $eligibleStudentIds = $section->enrollments
            ->filter(fn (Enrollment $enrollment) => $this->enrollmentActiveOn($enrollment, $meetingAt))
            ->pluck('student_id')
            ->map(fn ($studentId) => (int) $studentId);

        $submittedStudentIds = $exceptionRecords
            ->pluck('student_id')
            ->map(fn ($studentId) => (int) $studentId);

        abort_if($submittedStudentIds->diff($eligibleStudentIds)->isNotEmpty(), 404);

        DB::transaction(function () use ($section, $instructor, $validated, $meetingKey, $exceptionRecords) {
            $attendance = Attendance::query()
                ->where('section_id', $section->section_id)
                ->where('meeting_at', $meetingKey)
                ->first();

            $attendanceNo = $attendance?->attendance_no ?? (((int) Attendance::query()
                ->where('section_id', $section->section_id)
                ->max('attendance_no')) + 1);

            $attendance = Attendance::updateOrCreate(
                [
                    'section_id' => $section->section_id,
                    'meeting_at' => $meetingKey,
                ],
                [
                    'subject_id' => $section->subject_id,
                    'academic_term_id' => null,
                    'instructor_id' => $instructor->instructor_id,
                    'term' => $validated['term'],
                    'attendance_no' => $attendanceNo,
                    'title' => $validated['title'] ?: 'Attendance #'.$attendanceNo,
                    'meeting_ends_at' => null,
                    'notes' => null,
                    'status' => 'published',
                ]
            );

            AttendanceRecord::withTrashed()
                ->where('attendance_id', $attendance->attendance_id)
                ->forceDelete();

            foreach ($exceptionRecords as $record) {
                AttendanceRecord::create([
                    'attendance_id' => $attendance->attendance_id,
                    'student_id' => $record['student_id'],
                    'status' => $record['status'],
                    'remarks' => $record['remarks'] ?? null,
                    'checked_at' => now(),
                ]);
            }
        });

        $this->audit('attendance.created', null, [
            'section_id' => $section->section_id,
            'meeting_at' => $meetingKey,
        ]);

        return redirect()
            ->route('instructor.classes.attendance', ['section' => $section->section_id])
            ->with($this->modalFlash('Attendance', 'create', 'Attendance was recorded successfully.'));
    }

    public function edit(Request $request, Section $section, Attendance $attendance): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        abort_unless((int) $attendance->section_id === (int) $section->section_id, 404);

        $section->load(['subject', 'course', 'enrollments.student.course']);
        $attendance->load(['records']);

        $meetingAt = Carbon::parse($attendance->meeting_at);
        $meetingDate = $meetingAt->toDateString();
        $meetingTime = $meetingAt->format('H:i');

        return Inertia::render('instructor/attendance-form', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'sections' => $this->sectionsFor($instructor->instructor_id),
            'students' => $this->studentsFor($section),
            'attendance' => [
                'attendance_id' => $attendance->attendance_id,
                'term' => $attendance->term,
                'meeting_date' => $meetingDate,
                'meeting_time' => $meetingTime,
                'title' => $attendance->title,
                'records' => $attendance->records->map(fn($record) => [
                    'student_id' => $record->student_id,
                    'status' => $record->status,
                    'remarks' => $record->remarks ?? '',
                ])->toArray(),
            ],
            'nextAttendanceNo' => $attendance->attendance_no,
        ]);
    }

    public function update(Request $request, Section $section, Attendance $attendance): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        abort_unless((int) $attendance->section_id === (int) $section->section_id, 404);

        $section->load(['enrollments']);

        $validated = $request->validate([
            'term' => ['required', 'string', Rule::in(self::TERMS)],
            'meeting_date' => ['required', 'date'],
            'meeting_time' => ['nullable', 'date_format:H:i'],
            'title' => ['nullable', 'string', 'max:255'],
            'records' => ['nullable', 'array'],
            'records.*.student_id' => ['required', 'integer', 'exists:students,student_id'],
            'records.*.status' => ['required', 'string', Rule::in(self::STUDENT_STATUSES)],
            'records.*.remarks' => ['nullable', 'string', 'max:1000'],
        ]);

        $meetingAt = Carbon::parse($validated['meeting_date'].' '.(($validated['meeting_time'] ?? null) ?: '00:00'))->seconds(0);
        $meetingKey = $meetingAt->toDateTimeString();
        $exceptionRecords = collect($validated['records'] ?? [])
            ->filter(fn ($record) => in_array($record['status'], self::EXCEPTION_STATUSES, true))
            ->values();

        $eligibleStudentIds = $section->enrollments
            ->filter(fn (Enrollment $enrollment) => $this->enrollmentActiveOn($enrollment, $meetingAt))
            ->pluck('student_id')
            ->map(fn ($studentId) => (int) $studentId);

        $submittedStudentIds = $exceptionRecords
            ->pluck('student_id')
            ->map(fn ($studentId) => (int) $studentId);

        abort_if($submittedStudentIds->diff($eligibleStudentIds)->isNotEmpty(), 404);

        DB::transaction(function () use ($attendance, $validated, $meetingKey, $exceptionRecords) {
            $attendance->update([
                'meeting_at' => $meetingKey,
                'term' => $validated['term'],
                'title' => $validated['title'] ?: 'Attendance #'.$attendance->attendance_no,
            ]);

            AttendanceRecord::withTrashed()
                ->where('attendance_id', $attendance->attendance_id)
                ->forceDelete();

            foreach ($exceptionRecords as $record) {
                AttendanceRecord::create([
                    'attendance_id' => $attendance->attendance_id,
                    'student_id' => $record['student_id'],
                    'status' => $record['status'],
                    'remarks' => $record['remarks'] ?? null,
                    'checked_at' => now(),
                ]);
            }
        });

        $this->audit('attendance.updated', $attendance);

        return redirect()
            ->route('instructor.classes.attendance', ['section' => $section->section_id])
            ->with($this->modalFlash('Attendance', 'update', 'Attendance was updated successfully.'));
    }

    public function destroy(Request $request, Section $section, Attendance $attendance): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);
        abort_unless((int) $attendance->section_id === (int) $section->section_id, 404);

        DB::transaction(function () use ($attendance) {
            AttendanceRecord::query()
                ->where('attendance_id', $attendance->attendance_id)
                ->delete();

            $attendance->delete();
        });

        $this->audit('attendance.deleted', null, [
            'section_id' => $section->section_id,
            'attendance_title' => $attendance->title ?? 'N/A',
        ]);

        return redirect()
            ->route('instructor.classes.attendance', ['section' => $section->section_id])
            ->with($this->modalFlash('Attendance', 'delete', 'Attendance session was deleted successfully.'));
    }

    private function attendanceQuery(Section $section)
    {
        return $section->attendances()
            ->orderByRaw(self::TERM_ORDER_SQL)
            ->orderBy('meeting_at')
            ->orderBy('attendance_no');
    }

    private function studentsFor(Section $section)
    {
        return $section->enrollments
            ->filter(fn (Enrollment $enrollment) => $enrollment->student)
            ->sortBy([
                fn (Enrollment $enrollment) => $enrollment->student->last_name,
                fn (Enrollment $enrollment) => $enrollment->student->first_name,
            ])
            ->map(function (Enrollment $enrollment) {
                return [
                    ...$enrollment->student->toArray(),
                    'enrollment' => [
                        'enrollment_id' => $enrollment->enrollment_id,
                        'status' => $enrollment->status,
                        'enrolled_at' => $enrollment->enrolled_at,
                        'dropped_at' => $enrollment->dropped_at,
                    ],
                ];
            })
            ->values();
    }

    private function enrollmentActiveOn(Enrollment $enrollment, Carbon $meetingAt): bool
    {
        $enrolledAt = $enrollment->enrolled_at
            ? Carbon::parse($enrollment->enrolled_at)->startOfDay()
            : null;
        $droppedAt = $enrollment->dropped_at
            ? Carbon::parse($enrollment->dropped_at)->endOfDay()
            : null;

        return (! $enrolledAt || $enrolledAt->lte($meetingAt))
            && (! $droppedAt || $droppedAt->gte($meetingAt));
    }

    private function instructorFor(Request $request)
    {
        $instructor = $request->user()->resolvedInstructorProfile();

        abort_unless($instructor, 403);

        return $instructor;
    }

    private function activeSection(Section $section): array
    {
        return [
            'section_id' => $section->section_id,
            'code' => $section->code,
            'subject' => $section->subject,
        ];
    }

    private function sectionsFor(int $instructorId)
    {
        return Section::query()
            ->where('instructor_id', $instructorId)
            ->when(\App\Models\SchoolYear::activeId(), function ($query, $activeSchoolYearId) {
                $query->where(function ($sub) use ($activeSchoolYearId) {
                    $sub->where('school_year_id', $activeSchoolYearId)
                        ->orWhereNull('school_year_id');
                });
            })
            ->with(['subject', 'course'])
            ->orderBy('code')
            ->get();
    }

    private function ensureSectionBelongsToInstructor(Section $section, int $instructorId): void
    {
        abort_unless((int) $section->instructor_id === $instructorId, 403);
    }
}
