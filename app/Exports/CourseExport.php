<?php

namespace App\Exports;

use App\Models\Course;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\Exportable;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class CourseExport implements FromQuery, WithHeadings, WithMapping
{
    use Exportable;

    private array $filters;

    public function __construct(array $filters = [])
    {
        $this->filters = $filters;
    }

    public function query()
    {
        $search = trim((string) ($this->filters['search'] ?? ''));
        $branchId = isset($this->filters['branch_id']) ? (int) $this->filters['branch_id'] : null;
        $departmentId = isset($this->filters['department_id']) ? (int) $this->filters['department_id'] : null;

        return Course::query()
            ->with(['branch', 'department'])
            ->orderBy('name', 'asc')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($inner) use ($search) {
                    $inner->where('name', 'like', "%{$search}%")
                        ->orWhere('code', 'like', "%{$search}%");
                });
            })
            ->when($branchId, function ($query) use ($branchId) {
                $query->where('branch_id', $branchId);
            })
            ->when($departmentId, function ($query) use ($departmentId) {
                $query->where('department_id', $departmentId);
            });
    }

    public function headings(): array
    {
        return [
            'code',
            'name',
            'branch_name',
            'department_name',
        ];
    }

    /**
     * @param Course $course
     */
    public function map($course): array
    {
        return [
            $course->code,
            $course->name,
            $course->branch?->name,
            $course->department?->name,
        ];
    }
}
