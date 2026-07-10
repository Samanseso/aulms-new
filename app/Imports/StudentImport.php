<?php

namespace App\Imports;

use App\Jobs\ImportStudentRow;
use App\Models\Branch;
use App\Models\Course;
use App\Models\Student;
use App\Models\User;
use Illuminate\Support\Collection;
use Illuminate\Validation\Rule;
use Maatwebsite\Excel\Concerns\RemembersChunkOffset;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class StudentImport implements SkipsOnFailure, ToCollection, WithChunkReading, WithHeadingRow, WithValidation
{
    use RemembersChunkOffset, SkipsFailures;

    private const ROWS_PER_JOB = 50;
    protected int $successCount = 0;
    private array $jobs = [];
    private array $branchCache = [];
    private array $courseCache = [];

    public function chunkSize(): int
    {
        return 100;
    }

    public static function importToDbMap(): array
    {
        return [
            'student_number' => 'student_number',
            'first_name' => 'first_name',
            'middle_name' => 'middle_name',
            'last_name' => 'last_name',
            'email' => 'email',
            'email_address' => 'email',
            'year_level' => 'year_level',
            'branch_name' => 'branch_id',
            'course_code' => 'course_id',
        ];
    }

    public function rules(): array
    {
        return [
            '*.student_number' => ['required', 'string', 'max:50', 'distinct', Rule::unique('students', 'student_number')],
            '*.first_name' => ['required', 'string', 'max:255'],
            '*.last_name' => ['required', 'string', 'max:255'],
            '*.email' => ['nullable', 'email', 'distinct', Rule::unique('users', 'email')],
            '*.email_address' => ['nullable', 'email', 'distinct', Rule::unique('users', 'email')],
            '*.year_level' => ['required', 'integer', 'between:1,4'],
        ];
    }

    public function prepareForValidation($data, $index)
    {
        if (isset($data['email'])) {
            $data['email'] = trim((string) $data['email']);
        }
        if (isset($data['email_address'])) {
            $data['email_address'] = trim((string) $data['email_address']);
        }
        return $data;
    }

    public function messages(): array
    {
        return [
            '*.student_number.required' => 'Student number is required.',
            '*.student_number.unique' => 'Student number is already registered.',
            '*.student_number.distinct' => 'Duplicate student number in the file.',
            '*.first_name.required' => 'First name is required.',
            '*.last_name.required' => 'Last name is required.',
            '*.year_level.between' => 'Year level must be between 1 and 4.',
            '*.email.unique' => 'Email is already registered.',
            '*.email_address.unique' => 'Email is already registered.',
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
            $branchName = strtolower(trim((string) ($row['branch_name'] ?? '')));
            $courseCode = strtolower(trim((string) ($row['course_code'] ?? '')));

            $branchModel = $branchName ? ($this->branchCache[$branchName] ?? null) : null;
            $courseModel = $courseCode ? ($this->courseCache[$courseCode] ?? null) : null;

            $rowNumber = is_numeric($index) ? $chunkOffset + (int) $index : null;

            $payloads[] = [
                'payload' => $service->formatStudentPayload($row->toArray(), $branchModel, $courseModel),
                'row' => $rowNumber,
            ];
        }

        foreach (array_chunk($payloads, self::ROWS_PER_JOB) as $payloadChunk) {
            $this->jobs[] = new ImportStudentRow($payloadChunk);
        }
    }

    private function buildLookupCaches(Collection $rows): void
    {
        $branchNames = $rows
            ->pluck('branch_name')
            ->filter()
            ->map(fn ($v) => strtolower(trim((string) $v)))
            ->unique()
            ->values()
            ->all();

        $courseCodes = $rows
            ->pluck('course_code')
            ->filter()
            ->map(fn ($v) => strtolower(trim((string) $v)))
            ->unique()
            ->values()
            ->all();

        if ($branchNames) {
            Branch::query()
                ->whereIn('name', $branchNames)
                ->get()
                ->each(function (Branch $b) {
                    $this->branchCache[strtolower(trim($b->name))] = $b;
                });
        }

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
