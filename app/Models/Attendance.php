<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Attendance extends Model
{
    use HasFactory;

    protected $table = 'attendances';
    protected $primaryKey = 'attendance_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'section_id',
        'subject_id',
        'academic_term_id',
        'instructor_id',
        'term',
        'attendance_no',
        'title',
        'meeting_at',
        'meeting_ends_at',
        'notes',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'section_id' => 'integer',
            'subject_id' => 'integer',
            'academic_term_id' => 'integer',
            'instructor_id' => 'integer',
            'attendance_no' => 'integer',
            'meeting_at' => 'datetime',
            'meeting_ends_at' => 'datetime',
        ];
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, 'section_id', 'section_id');
    }

    public function records(): HasMany
    {
        return $this->hasMany(AttendanceRecord::class, 'attendance_id', 'attendance_id');
    }

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class, 'subject_id', 'subject_id');
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class, 'instructor_id', 'instructor_id');
    }
}
