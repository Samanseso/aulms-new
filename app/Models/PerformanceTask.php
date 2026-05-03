<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class PerformanceTask extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'performance_tasks';
    protected $primaryKey = 'performance_task_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'section_id',
        'subject_id',
        'instructor_id',
        'rubric_id',
        'task_no',
        'term',
        'title',
        'instructions',
        'release_at',
        'due_at',
        'max_points',
        'status',
        'allow_late_submission',
    ];

    protected function casts(): array
    {
        return [
            'section_id' => 'integer',
            'subject_id' => 'integer',
            'instructor_id' => 'integer',
            'rubric_id' => 'integer',
            'task_no' => 'integer',
            'max_points' => 'integer',
            'release_at' => 'datetime',
            'due_at' => 'datetime',
            'allow_late_submission' => 'boolean',
        ];
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, 'section_id', 'section_id');
    }

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class, 'subject_id', 'subject_id');
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class, 'instructor_id', 'instructor_id');
    }

    public function rubric(): BelongsTo
    {
        return $this->belongsTo(Rubric::class, 'rubric_id', 'rubric_id');
    }

    public function files(): HasMany
    {
        return $this->hasMany(PerformanceTaskFile::class, 'performance_task_id', 'performance_task_id');
    }

    public function grades(): HasMany
    {
        return $this->hasMany(PerformanceTaskGrade::class, 'performance_task_id', 'performance_task_id');
    }

    public function submissions(): HasMany
    {
        return $this->hasMany(PerformanceTaskSubmission::class, 'performance_task_id', 'performance_task_id');
    }
}
