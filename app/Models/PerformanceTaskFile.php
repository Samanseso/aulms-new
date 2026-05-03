<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PerformanceTaskFile extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'performance_task_files';
    protected $primaryKey = 'performance_task_file_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'performance_task_id',
        'url',
        'original_name',
        'uploaded_by',
    ];

    protected function casts(): array
    {
        return [
            'performance_task_id' => 'integer',
            'uploaded_by' => 'integer',
        ];
    }

    public function performanceTask(): BelongsTo
    {
        return $this->belongsTo(PerformanceTask::class, 'performance_task_id', 'performance_task_id');
    }
}
