<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class AttendanceRecord extends Model
{
    use SoftDeletes;

    protected $primaryKey = 'attendance_record_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'section_id',
        'subject_id',
        'academic_term_id',
        'instructor_id',
        'student_id',
        'record_key',
        'record_type',
        'term',
        'attendance_no',
        'title',
        'meeting_at',
        'meeting_ends_at',
        'status',
        'remarks',
        'no_class_reason',
        'checked_at',
        'no_class_flagged_at',
    ];

    protected function casts(): array
    {
        return [
            'section_id' => 'integer',
            'subject_id' => 'integer',
            'academic_term_id' => 'integer',
            'instructor_id' => 'integer',
            'student_id' => 'integer',
            'attendance_no' => 'integer',
            'meeting_at' => 'datetime',
            'meeting_ends_at' => 'datetime',
            'checked_at' => 'datetime',
            'no_class_flagged_at' => 'datetime',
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

    public function academicTerm(): BelongsTo
    {
        return $this->belongsTo(AcademicTerm::class, 'academic_term_id', 'academic_term_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class, 'student_id', 'student_id');
    }
}
