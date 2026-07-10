<?php

namespace App\Imports;

use App\Models\Branch;
use App\Models\Course;
use App\Models\Department;
use App\Models\Instructor;
use App\Models\Subject;

class ImportProcessingService
{
    public function formatStudentPayload(array $row, ?Branch $branch, ?Course $course): array
    {
        $firstName = trim($row['first_name'] ?? '');
        $lastName = trim($row['last_name'] ?? '');
        $email = strtolower(trim($row['email'] ?? $row['email_address'] ?? ''));
        $studentNumber = trim($row['student_number'] ?? '');
        $yearLevel = (int) ($row['year_level'] ?? 1);

        return [
            'user' => [
                'name' => trim($firstName . ' ' . ($row['middle_name'] ?? '') . ' ' . $lastName),
                'email' => $email,
                'role' => 'student',
                'status' => 'active',
            ],
            'student' => [
                'first_name' => $firstName,
                'middle_name' => $row['middle_name'] ?? null,
                'last_name' => $lastName,
                'email' => $email,
                'student_number' => $studentNumber,
                'year_level' => $yearLevel,
                'branch_id' => $branch?->branch_id,
                'course_id' => $course?->course_id,
            ],
        ];
    }

    public function formatInstructorPayload(array $row, ?Branch $branch, ?Department $department): array
    {
        $firstName = trim($row['first_name'] ?? '');
        $lastName = trim($row['last_name'] ?? '');
        $email = strtolower(trim($row['email'] ?? $row['email_address'] ?? ''));

        return [
            'user' => [
                'name' => trim($firstName . ' ' . $lastName),
                'email' => $email,
                'role' => 'instructor',
                'status' => 'active',
            ],
            'instructor' => [
                'first_name' => $firstName,
                'last_name' => $lastName,
                'email' => $email,
                'branch_id' => $branch?->branch_id,
                'department_id' => $department?->department_id,
            ],
        ];
    }

    public function formatCoursePayload(array $row, ?Branch $branch, ?Department $department): array
    {
        return [
            'course' => [
                'branch_id' => $branch?->branch_id,
                'department_id' => $department?->department_id,
                'name' => trim($row['name'] ?? ''),
                'code' => trim($row['code'] ?? ''),
            ],
        ];
    }

    public function formatSubjectPayload(array $row, ?Course $course): array
    {
        $semester = trim((string) ($row['semester'] ?? '1'));
        if (!in_array($semester, ['1', '2', 'Summer'], true)) {
            $semester = '1';
        }

        return [
            'subject' => [
                'course_id' => $course?->course_id,
                'name' => trim($row['name'] ?? ''),
                'code' => trim($row['code'] ?? ''),
                'units' => isset($row['units']) ? (float) $row['units'] : null,
                'semester' => $semester,
            ],
        ];
    }

    public function formatSectionPayload(array $row, ?Course $course, ?Subject $subject, ?Instructor $instructor): array
    {
        $scheduleInput = trim((string) ($row['schedule'] ?? ''));
        $schedule = null;
        if ($scheduleInput !== '') {
            $days = explode(',', $scheduleInput);
            $validDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
            $schedule = [];
            foreach ($days as $day) {
                $dayUpper = strtoupper(trim($day));
                if (in_array($dayUpper, $validDays, true)) {
                    $schedule[] = $dayUpper;
                }
            }
            if (empty($schedule)) {
                $schedule = null;
            }
        }

        $startsAt = trim((string) ($row['meeting_starts_at'] ?? ''));
        $endsAt = trim((string) ($row['meeting_ends_at'] ?? ''));

        // Normalize time if needed
        $startsAt = $startsAt ? $this->normalizeTime($startsAt) : null;
        $endsAt = $endsAt ? $this->normalizeTime($endsAt) : null;

        return [
            'section' => [
                'course_id' => $course?->course_id,
                'subject_id' => $subject?->subject_id,
                'instructor_id' => $instructor?->instructor_id,
                'code' => trim((string) ($row['code'] ?? '')),
                'schedule' => $schedule,
                'meeting_url' => trim((string) ($row['meeting_url'] ?? '')) ?: null,
                'meeting_starts_at' => $startsAt,
                'meeting_ends_at' => $endsAt,
            ],
        ];
    }

    private function normalizeTime(string $value): ?string
    {
        $value = trim($value);
        if ($value === '') {
            return null;
        }

        if (!preg_match('/(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?\s*(AM|PM)?/i', $value, $match)) {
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
}
