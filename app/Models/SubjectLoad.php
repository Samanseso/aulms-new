<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SubjectLoad extends Model
{
    use HasFactory;

    protected $table = 'subject_loads';
    protected $primaryKey = 'subject_load_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'instructor_id',
        'course_id',
        'section_id',
        'subject_id',
        'total_units',
        'room',
        'schedule_snapshot',
        'thumbnail_path',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'total_units' => 'decimal:1',
            'schedule_snapshot' => 'array',
            'is_active' => 'boolean',
        ];
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class, 'instructor_id', 'instructor_id');
    }

    public function course(): BelongsTo
    {
        return $this->belongsTo(Course::class, 'course_id', 'course_id');
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, 'section_id', 'section_id');
    }

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class, 'subject_id', 'subject_id');
    }
}
