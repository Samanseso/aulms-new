<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PerformanceTaskGrade extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'performance_task_grades';

    protected $fillable = [
        'performance_task_id',
        'student_id',
        'score',
        'feedback',
        'posted_at',
    ];

    protected function casts(): array
    {
        return [
            'performance_task_id' => 'integer',
            'student_id' => 'integer',
            'score' => 'decimal:2',
            'posted_at' => 'datetime',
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
