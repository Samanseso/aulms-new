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
        'attendance_id',
        'student_id',
        'status',
        'remarks',
        'checked_at',
    ];

    protected function casts(): array
    {
        return [
            'attendance_id' => 'integer',
            'student_id' => 'integer',
            'checked_at' => 'datetime',
        ];
    }

    public function attendance(): BelongsTo
    {
        return $this->belongsTo(Attendance::class, 'attendance_id', 'attendance_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class, 'student_id', 'student_id');
    }
}
