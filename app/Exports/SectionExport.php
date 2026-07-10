<?php

namespace App\Exports;

use App\Models\Section;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\Exportable;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class SectionExport implements FromQuery, WithHeadings, WithMapping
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
        $subjectId = isset($this->filters['subject_id']) ? (int) $this->filters['subject_id'] : null;
        $instructorId = isset($this->filters['instructor_id']) ? (int) $this->filters['instructor_id'] : null;

        return Section::query()
            ->with([
                'course',
                'subject',
                'instructor',
            ])
            ->orderBy('code', 'asc')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($inner) use ($search) {
                    $inner->where('code', 'like', "%{$search}%")
                        ->orWhereHas('subject', function ($subjectQuery) use ($search) {
                            $subjectQuery->where('name', 'like', "%{$search}%")
                                ->orWhere('code', 'like', "%{$search}%");
                        })
                        ->orWhereHas('course', function ($courseQuery) use ($search) {
                            $courseQuery->where('name', 'like', "%{$search}%")
                                ->orWhere('code', 'like', "%{$search}%");
                        })
                        ->orWhereHas('instructor', function ($instructorQuery) use ($search) {
                            $instructorQuery->where('first_name', 'like', "%{$search}%")
                                ->orWhere('last_name', 'like', "%{$search}%");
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
            ->when($subjectId, function ($query) use ($subjectId) {
                $query->where('subject_id', $subjectId);
            })
            ->when($instructorId, function ($query) use ($instructorId) {
                $query->where('instructor_id', $instructorId);
            });
    }

    public function headings(): array
    {
        return [
            'course_code',
            'subject_code',
            'instructor_email',
            'code',
            'schedule',
            'meeting_url',
            'meeting_starts_at',
            'meeting_ends_at',
        ];
    }

    /**
     * @param Section $section
     */
    public function map($section): array
    {
        $schedule = is_array($section->schedule) 
            ? implode(',', $section->schedule) 
            : (is_string($section->schedule) ? $section->schedule : '');

        return [
            $section->course?->code,
            $section->subject?->code,
            $section->instructor?->email,
            $section->code,
            $schedule,
            $section->meeting_url,
            $section->meeting_starts_at,
            $section->meeting_ends_at,
        ];
    }
}
