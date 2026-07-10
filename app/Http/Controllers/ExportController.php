<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\Response as QuizResponse;
use App\Models\Quiz;
use App\Models\Section;
use App\Support\GradeComputationService;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ExportController extends Controller
{
    public function roster(Request $request, Section $section): StreamedResponse
    {
        $this->ensureSectionBelongsToInstructor($request, $section);
        $section->load(['enrollments.student', 'subject']);

        return $this->csv("{$section->code}-roster.csv", function ($handle) use ($section) {
            fputcsv($handle, ['Student No.', 'Last Name', 'First Name', 'Middle Name', 'Email', 'Status']);

            foreach ($section->enrollments as $enrollment) {
                $student = $enrollment->student;

                if (! $student) {
                    continue;
                }

                fputcsv($handle, [
                    $student->student_number,
                    $student->last_name,
                    $student->first_name,
                    $student->middle_name,
                    $student->email,
                    $enrollment->status ?? 'enrolled',
                ]);
            }
        });
    }

    public function attendance(Request $request, Section $section): StreamedResponse
    {
        $this->ensureSectionBelongsToInstructor($request, $section);
        $section->load(['enrollments.student', 'attendances.records']);

        return $this->csv("{$section->code}-attendance.csv", function ($handle) use ($section) {
            fputcsv($handle, ['Attendance #', 'Date', 'Term', 'Student No.', 'Student Name', 'Status', 'Remarks']);

            foreach ($section->attendances as $attendance) {
                $records = $attendance->records->keyBy('student_id');

                foreach ($section->enrollments as $enrollment) {
                    $student = $enrollment->student;

                    if (! $student) {
                        continue;
                    }

                    $record = $records->get($student->student_id);

                    fputcsv($handle, [
                        $attendance->attendance_no,
                        $attendance->meeting_at?->toDateTimeString(),
                        $attendance->term,
                        $student->student_number,
                        trim("{$student->last_name}, {$student->first_name} {$student->middle_name}"),
                        $record?->status ?? 'present',
                        $record?->remarks,
                    ]);
                }
            }
        });
    }

    public function gradebook(Request $request, Section $section, GradeComputationService $grades): StreamedResponse
    {
        $this->ensureSectionBelongsToInstructor($request, $section);
        $section->load(['subject', 'course', 'enrollments.student']);
        $gradebook = $grades->sectionGradebook($section);

        return $this->csv("{$section->code}-gradebook.csv", function ($handle) use ($gradebook) {
            fputcsv($handle, ['Student No.', 'Student Name', 'Preliminaries', 'Midterm', 'Semi-finals', 'Finals', 'Overall Grade']);

            foreach ($gradebook['students'] as $row) {
                $terms = collect($row['terms'])->pluck('grade', 'term');

                fputcsv($handle, [
                    $row['student']['student_number'],
                    $row['student']['name'],
                    $terms->get('Preliminaries'),
                    $terms->get('Midterm'),
                    $terms->get('Semi-finals'),
                    $terms->get('Finals'),
                    $row['overall_grade'],
                ]);
            }
        });
    }

    public function quizResults(Request $request, Section $section, string $assessmentType, Quiz $quiz): StreamedResponse
    {
        abort_unless(in_array($assessmentType, ['quiz', 'exam'], true), 404);
        $this->ensureSectionBelongsToInstructor($request, $section);
        abort_unless((int) $quiz->section_id === (int) $section->section_id && $quiz->type === $assessmentType, 404);

        $section->load('enrollments.student');
        $responses = QuizResponse::query()
            ->where('quiz_id', $quiz->quiz_id)
            ->whereIn('user_id', $section->enrollments->pluck('student.user_id')->filter())
            ->latest()
            ->get()
            ->groupBy('user_id');

        return $this->csv("{$section->code}-{$assessmentType}-{$quiz->quiz_no}-results.csv", function ($handle) use ($section, $quiz, $responses) {
            fputcsv($handle, ['Student No.', 'Student Name', 'Score', 'Total Points', 'Attempts', 'Submitted At', 'Manual Review']);

            foreach ($section->enrollments as $enrollment) {
                $student = $enrollment->student;

                if (! $student) {
                    continue;
                }

                $studentResponses = $responses->get($student->user_id, collect());
                $latest = $studentResponses->first();

                fputcsv($handle, [
                    $student->student_number,
                    trim("{$student->last_name}, {$student->first_name} {$student->middle_name}"),
                    $latest?->score,
                    $quiz->total_points,
                    $studentResponses->count(),
                    $latest?->updated_at?->toDateTimeString() ?? $latest?->created_at?->toDateTimeString(),
                    ($latest?->meta['manual_review_required'] ?? false) ? 'Yes' : 'No',
                ]);
            }
        });
    }

    private function ensureSectionBelongsToInstructor(Request $request, Section $section): void
    {
        $instructor = $request->user()->resolvedInstructorProfile();

        abort_unless($instructor && (int) $section->instructor_id === (int) $instructor->instructor_id, 403);
    }

    private function csv(string $filename, callable $writer): StreamedResponse
    {
        return response()->streamDownload(function () use ($writer) {
            $handle = fopen('php://output', 'w');
            $writer($handle);
            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv',
        ]);
    }
}
