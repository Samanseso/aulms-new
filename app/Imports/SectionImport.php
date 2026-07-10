<?php

namespace App\Imports;

use App\Jobs\ImportSectionRow;
use App\Models\Course;
use App\Models\Subject;
use App\Models\Instructor;
use App\Models\Section;
use Illuminate\Support\Collection;
use Illuminate\Validation\Rule;
use Maatwebsite\Excel\Concerns\RemembersChunkOffset;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class SectionImport implements SkipsOnFailure, ToCollection, WithChunkReading, WithHeadingRow, WithValidation
{
    use RemembersChunkOffset, SkipsFailures;

    private const ROWS_PER_JOB = 50;
    protected int $successCount = 0;
    private array $jobs = [];
    private array $courseCache = [];
    private array $instructorCache = [];

    public function chunkSize(): int
    {
        return 100;
    }

    public static function importToDbMap(): array
    {
        return [
            'course_code' => 'course_id',
            'subject_code' => 'subject_id',
            'instructor_email' => 'instructor_id',
            'code' => 'code',
            'schedule' => 'schedule',
            'meeting_url' => 'meeting_url',
            'meeting_starts_at' => 'meeting_starts_at',
            'meeting_ends_at' => 'meeting_ends_at',
        ];
    }

    public function rules(): array
    {
        return [
            '*.course_code' => ['required', 'string'],
            '*.subject_code' => ['required', 'string'],
            '*.instructor_email' => ['nullable', 'email'],
            '*.code' => ['required', 'string', 'max:100'],
            '*.meeting_url' => ['nullable', 'url', 'max:255'],
        ];
    }

    public function messages(): array
    {
        return [
            '*.course_code.required' => 'Course code is required.',
            '*.subject_code.required' => 'Subject code is required.',
            '*.code.required' => 'Section code is required.',
            '*.meeting_url.url' => 'Meeting URL must be a valid URL.',
        ];
    }

    public function getSuccessCount(): int
    {
        return $this->successCount;
    }

    public function jobs(): array
    {
        return $this->jobs;
    }

    public function collection(Collection $rows): void
    {
        if ($rows->isEmpty()) {
            return;
        }

        $this->buildLookupCaches($rows);
        $this->successCount += $rows->count();
        $chunkOffset = $this->getChunkOffset() ?? 2;
        $service = app(ImportProcessingService::class);
        $payloads = [];

        foreach ($rows as $index => $row) {
            $courseCode = strtolower(trim((string) ($row['course_code'] ?? '')));
            $subjectCode = strtolower(trim((string) ($row['subject_code'] ?? '')));
            $instructorEmail = strtolower(trim((string) ($row['instructor_email'] ?? '')));

            $courseModel = $courseCode ? ($this->courseCache[$courseCode] ?? null) : null;
            $instructorModel = $instructorEmail ? ($this->instructorCache[$instructorEmail] ?? null) : null;

            $subjectModel = null;
            if ($subjectCode && $courseModel) {
                $subjectModel = Subject::where('course_id', $courseModel->course_id)
                    ->where('code', $subjectCode)
                    ->first();
            }

            $rowNumber = is_numeric($index) ? $chunkOffset + (int) $index : null;

            $payloads[] = [
                'payload' => $service->formatSectionPayload($row->toArray(), $courseModel, $subjectModel, $instructorModel),
                'row' => $rowNumber,
            ];
        }

        foreach (array_chunk($payloads, self::ROWS_PER_JOB) as $payloadChunk) {
            $this->jobs[] = new ImportSectionRow($payloadChunk);
        }
    }

    private function buildLookupCaches(Collection $rows): void
    {
        $courseCodes = $rows
            ->pluck('course_code')
            ->filter()
            ->map(fn ($v) => strtolower(trim((string) $v)))
            ->unique()
            ->values()
            ->all();

        $instructorEmails = $rows
            ->pluck('instructor_email')
            ->filter()
            ->map(fn ($v) => strtolower(trim((string) $v)))
            ->unique()
            ->values()
            ->all();

        if ($courseCodes) {
            Course::query()
                ->whereIn('code', $courseCodes)
                ->get()
                ->each(function (Course $c) {
                    $this->courseCache[strtolower(trim($c->code))] = $c;
                });
        }

        if ($instructorEmails) {
            Instructor::query()
                ->whereIn('email', $instructorEmails)
                ->get()
                ->each(function (Instructor $i) {
                    $this->instructorCache[strtolower(trim($i->email))] = $i;
                });
        }
    }
}
