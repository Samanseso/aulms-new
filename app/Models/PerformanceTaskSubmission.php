<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PerformanceTaskSubmission extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'performance_task_id',
        'student_id',
        'submission_url',
        'file_path',
        'original_name',
        'status',
        'submitted_at',
    ];

    protected function casts(): array
    {
        return [
            'performance_task_id' => 'integer',
            'student_id' => 'integer',
            'submitted_at' => 'datetime',
        ];
    }

    public function performanceTask(): BelongsTo
    {
        return $this->belongsTo(PerformanceTask::class, 'performance_task_id', 'performance_task_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class, 'student_id', 'student_id');
    }
}
