<?php

namespace App\Http\Controllers;

use App\Models\AcademicTerm;
use App\Models\AttendanceRecord;
use App\Models\Section;
use App\Models\SchoolYear;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AttendanceController extends Controller
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
    private const TERM_ORDER_SQL = "CASE term WHEN 'Preliminaries' THEN 1 WHEN 'Midterm' THEN 2 WHEN 'Semi-finals' THEN 3 WHEN 'Finals' THEN 4 ELSE 5 END";
    private const STUDENT_STATUSES = ['present', 'absent', 'late', 'excused'];
    private const CLASS_STATUSES = ['scheduled', 'no_classes'];

    public function index(Request $request, Section $section): Response
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $section->load(['subject', 'course', 'enrollments.student']);

        return Inertia::render('instructor/attendance', [
            'section' => $section,
            'activeSection' => $this->activeSection($section),
            'sections' => $this->sectionsFor($instructor->instructor_id),
            'students' => $section->enrollments->pluck('student')->filter()->values(),
            'academicTerms' => $this->academicTerms(),
            'attendanceRecords' => $section->attendanceRecords()
                ->with(['academicTerm', 'student'])
                ->orderByRaw(self::TERM_ORDER_SQL)
                ->orderBy('meeting_at')
                ->orderBy('attendance_no')
                ->orderBy('record_type')
                ->orderBy('student_id')
                ->get(),
        ]);
    }

    public function updateScheduledClassStatus(Request $request, Section $section): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $validated = $request->validate([
            ...$this->scheduledMeetingRules(),
            'class_status' => ['required', 'string', Rule::in(self::CLASS_STATUSES)],
            'no_class_reason' => ['nullable', 'required_if:class_status,no_classes', 'string', 'max:1000'],
        ]);

        if ($validated['class_status'] === 'scheduled') {
            $this->classRecordQuery($section, $validated)->delete();

            return back()->with($this->modalFlash('Attendance', 'update', 'Scheduled class status was restored successfully.'));
        }

        AttendanceRecord::updateOrCreate(
            $this->recordIdentity($section, $validated, 'class'),
            [
                ...$this->meetingAttributes($section, $instructor->instructor_id, $validated),
                'student_id' => null,
                'record_type' => 'class',
                'status' => 'no_classes',
                'remarks' => null,
                'no_class_reason' => $validated['no_class_reason'],
                'checked_at' => null,
                'no_class_flagged_at' => now(),
            ]
        );

        return back()->with($this->modalFlash('Attendance', 'update', 'Class meeting was marked as no classes successfully.'));
    }

    public function markScheduledStudent(Request $request, Section $section): RedirectResponse
    {
        $instructor = $this->instructorFor($request);
        $this->ensureSectionBelongsToInstructor($section, $instructor->instructor_id);

        $validated = $request->validate([
            ...$this->scheduledMeetingRules(),
            'student_id' => ['required', 'integer', 'exists:students,student_id'],
            'status' => ['required', 'string', Rule::in(self::STUDENT_STATUSES)],
            'remarks' => ['nullable', 'string', 'max:1000'],
        ]);

        $section->loadMissing('enrollments');

        abort_unless(
            $section->enrollments->contains(
                fn ($enrollment) => (int) $enrollment->student_id === (int) $validated['student_id']
            ),
            404
        );

        abort_if(
            $this->classRecordQuery($section, $validated)->where('status', 'no_classes')->exists(),
            422,
            'This class meeting is marked as no classes.'
        );

        AttendanceRecord::updateOrCreate(
            $this->recordIdentity($section, $validated, 'student:'.$validated['student_id']),
            [
                ...$this->meetingAttributes($section, $instructor->instructor_id, $validated),
                'student_id' => $validated['student_id'],
                'record_type' => 'student',
                'status' => $validated['status'],
                'remarks' => $validated['remarks'] ?? null,
                'no_class_reason' => null,
                'checked_at' => now(),
                'no_class_flagged_at' => null,
            ]
        );

        return back();  
    }

    private function scheduledMeetingRules(): array
    {
        return [
            'academic_term_id' => ['nullable', 'integer', 'exists:academic_terms,academic_term_id'],
            'term' => ['required', 'string', Rule::in(self::TERMS)],
            'attendance_no' => ['required', 'integer', 'min:1'],
            'meeting_at' => ['required', 'date'],
            'meeting_ends_at' => ['nullable', 'date'],
        ];
    }

    private function recordIdentity(Section $section, array $validated, string $recordKey): array
    {
        return [
            'section_id' => $section->section_id,
            'meeting_at' => Carbon::parse($validated['meeting_at'])->toDateTimeString(),
            'record_key' => $recordKey,
        ];
    }

    private function meetingAttributes(Section $section, int $instructorId, array $validated): array
    {
        return [
            'section_id' => $section->section_id,
            'subject_id' => $section->subject_id,
            'academic_term_id' => $validated['academic_term_id'] ?? null,
            'instructor_id' => $instructorId,
            'term' => $validated['term'],
            'attendance_no' => $validated['attendance_no'],
            'meeting_at' => Carbon::parse($validated['meeting_at'])->toDateTimeString(),
            'meeting_ends_at' => isset($validated['meeting_ends_at']) && $validated['meeting_ends_at']
                ? Carbon::parse($validated['meeting_ends_at'])->toDateTimeString()
                : null,
        ];
    }

    private function classRecordQuery(Section $section, array $validated)
    {
        return AttendanceRecord::query()
            ->where($this->recordIdentity($section, $validated, 'class'));
    }

    private function academicTerms()
    {
        $schoolYear = SchoolYear::query()
            ->where('is_active', true)
            ->orderByDesc('start_year')
            ->first();

        $schoolYear ??= SchoolYear::query()
            ->where('start_year', 2026)
            ->where('end_year', 2027)
            ->first();

        if (! $schoolYear) {
            return collect();
        }

        return AcademicTerm::query()
            ->with('termsCalendar')
            ->where('school_year_id', $schoolYear->school_year_id)
            ->orderByRaw("CASE code WHEN 'first' THEN 1 WHEN 'second' THEN 2 WHEN 'summer' THEN 3 ELSE 4 END")
            ->get();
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
            ->with(['subject', 'course'])
            ->orderBy('code')
            ->get();
    }

    private function ensureSectionBelongsToInstructor(Section $section, int $instructorId): void
    {
        abort_unless((int) $section->instructor_id === $instructorId, 403);
    }
}
