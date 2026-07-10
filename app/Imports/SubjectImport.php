<?php

namespace App\Imports;

use App\Jobs\ImportSubjectRow;
use App\Models\Course;
use App\Models\Subject;
use Illuminate\Support\Collection;
use Illuminate\Validation\Rule;
use Maatwebsite\Excel\Concerns\RemembersChunkOffset;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class SubjectImport implements SkipsOnFailure, ToCollection, WithChunkReading, WithHeadingRow, WithValidation
{
    use RemembersChunkOffset, SkipsFailures;

    private const ROWS_PER_JOB = 50;
    protected int $successCount = 0;
    private array $jobs = [];
    private array $courseCache = [];

    public function chunkSize(): int
    {
        return 100;
    }

    public static function importToDbMap(): array
    {
        return [
            'course_code' => 'course_id',
            'name' => 'name',
            'code' => 'code',
            'units' => 'units',
            'semester' => 'semester',
        ];
    }

    public function rules(): array
    {
        return [
            '*.course_code' => ['required', 'string'],
            '*.name' => ['required', 'string', 'max:200'],
            '*.code' => ['nullable', 'string', 'max:100'],
            '*.units' => ['nullable', 'numeric', 'min:0', 'max:99.9'],
            '*.semester' => ['required', 'string', Rule::in(['1', '2', 'Summer'])],
        ];
    }

    public function messages(): array
    {
        return [
            '*.course_code.required' => 'Course code is required.',
            '*.name.required' => 'Subject name is required.',
            '*.semester.in' => 'Semester must be one of: 1, 2, Summer.',
            '*.units.numeric' => 'Units must be a number.',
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
            $courseModel = $courseCode ? ($this->courseCache[$courseCode] ?? null) : null;

            $rowNumber = is_numeric($index) ? $chunkOffset + (int) $index : null;

            $payloads[] = [
                'payload' => $service->formatSubjectPayload($row->toArray(), $courseModel),
                'row' => $rowNumber,
            ];
        }

        foreach (array_chunk($payloads, self::ROWS_PER_JOB) as $payloadChunk) {
            $this->jobs[] = new ImportSubjectRow($payloadChunk);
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

        if ($courseCodes) {
            Course::query()
                ->whereIn('code', $courseCodes)
                ->get()
                ->each(function (Course $c) {
                    $this->courseCache[strtolower(trim($c->code))] = $c;
                });
        }
    }
}
