<?php

namespace App\Exports;

use App\Models\Subject;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\Exportable;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class SubjectExport implements FromQuery, WithHeadings, WithMapping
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
        $courseId = isset($this->filters['course_id']) ? (int) $this->filters['course_id'] : null;
        $semester = trim((string) ($this->filters['semester'] ?? ''));

        return Subject::query()
            ->with(['course.branch', 'course.department'])
            ->orderBy('name', 'asc')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($inner) use ($search) {
                    $inner->where('name', 'like', "%{$search}%")
                        ->orWhere('code', 'like', "%{$search}%")
                        ->orWhereHas('course', function ($courseQuery) use ($search) {
                            $courseQuery->where('name', 'like', "%{$search}%")
                                ->orWhere('code', 'like', "%{$search}%");
                        });
                });
            })
            ->when($branchId || $departmentId || $courseId, function ($query) use ($branchId, $departmentId, $courseId) {
                $query->whereHas('course', function ($courseQuery) use ($branchId, $departmentId, $courseId) {
                    if ($branchId) {
                        $courseQuery->where('branch_id', $branchId);
                    }
                    if ($departmentId) {
                        $courseQuery->where('department_id', $departmentId);
                    }
                    if ($courseId) {
                        $courseQuery->where('course_id', $courseId);
                    }
                });
            })
            ->when($semester !== '', function ($query) use ($semester) {
                $query->where('semester', $semester);
            });
    }

    public function headings(): array
    {
        return [
            'course_code',
            'name',
            'code',
            'units',
            'semester',
        ];
    }

    /**
     * @param Subject $subject
     */
    public function map($subject): array
    {
        return [
            $subject->course?->code,
            $subject->name,
            $subject->code,
            $subject->units,
            $subject->semester,
        ];
    }
}
