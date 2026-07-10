<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;

class AcademicTerm extends Model
{
    protected $primaryKey = 'academic_term_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'school_year_id',
        'code',
        'name',
        'starts_on',
        'ends_on',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'school_year_id' => 'integer',
            'starts_on' => 'date',
            'ends_on' => 'date',
            'is_active' => 'boolean',
        ];
    }

    public function schoolYear(): BelongsTo
    {
        return $this->belongsTo(SchoolYear::class, 'school_year_id', 'school_year_id');
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class, 'academic_term_id', 'academic_term_id');
    }

    public function attendanceRecords(): HasManyThrough
    {
        return $this->hasManyThrough(
            AttendanceRecord::class,
            Attendance::class,
            'academic_term_id',
            'attendance_id',
            'academic_term_id',
            'attendance_id'
        );
    }

    public function termsCalendar(): HasMany
    {
        return $this->hasMany(AcademicTermCalendar::class, 'academic_term_id', 'academic_term_id')
            ->orderBy('sort_order')
            ->orderBy('starts_on');
    }
}
