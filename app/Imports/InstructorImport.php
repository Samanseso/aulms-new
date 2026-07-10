<?php

namespace App\Imports;

use App\Jobs\ImportInstructorRow;
use App\Models\Branch;
use App\Models\Department;
use App\Models\Instructor;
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

class InstructorImport implements SkipsOnFailure, ToCollection, WithChunkReading, WithHeadingRow, WithValidation
{
    use RemembersChunkOffset, SkipsFailures;

    private const ROWS_PER_JOB = 50;
    protected int $successCount = 0;
    private array $jobs = [];
    private array $branchCache = [];
    private array $departmentCache = [];

    public function chunkSize(): int
    {
        return 100;
    }

    public static function importToDbMap(): array
    {
        return [
            'first_name' => 'first_name',
            'last_name' => 'last_name',
            'email' => 'email',
            'email_address' => 'email',
            'branch_name' => 'branch_id',
            'department_name' => 'department_id',
        ];
    }

    public function rules(): array
    {
        return [
            '*.first_name' => ['required', 'string', 'max:255'],
            '*.last_name' => ['required', 'string', 'max:255'],
            '*.email' => ['nullable', 'email', 'distinct', Rule::unique('users', 'email')],
            '*.email_address' => ['nullable', 'email', 'distinct', Rule::unique('users', 'email')],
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
            '*.first_name.required' => 'First name is required.',
            '*.last_name.required' => 'Last name is required.',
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
            $deptName = strtolower(trim((string) ($row['department_name'] ?? '')));

            $branchModel = $branchName ? ($this->branchCache[$branchName] ?? null) : null;
            $deptModel = $deptName ? ($this->departmentCache[$deptName] ?? null) : null;

            $rowNumber = is_numeric($index) ? $chunkOffset + (int) $index : null;

            $payloads[] = [
                'payload' => $service->formatInstructorPayload($row->toArray(), $branchModel, $deptModel),
                'row' => $rowNumber,
            ];
        }

        foreach (array_chunk($payloads, self::ROWS_PER_JOB) as $payloadChunk) {
            $this->jobs[] = new ImportInstructorRow($payloadChunk);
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

        $deptNames = $rows
            ->pluck('department_name')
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

        if ($deptNames) {
            Department::query()
                ->whereIn('name', $deptNames)
                ->get()
                ->each(function (Department $d) {
                    $this->departmentCache[strtolower(trim($d->name))] = $d;
                });
        }
    }
}
