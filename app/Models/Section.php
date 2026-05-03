<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\Lesson;

class Section extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'sections';
    protected $primaryKey = 'section_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'course_id',
        'subject_id',
        'instructor_id',
        'code',
        'schedule',
        'meeting_url',
        'meeting_starts_at',
        'meeting_ends_at',
    ];

    protected function casts(): array
    {
        return [
            'meeting_starts_at' => 'string',
            'meeting_ends_at' => 'string',
        ];
    }

    public function course(): BelongsTo
    {
        return $this->belongsTo(Course::class, 'course_id', 'course_id');
    }

    public function school_year(): BelongsTo
    {
        return $this->belongsTo(SchoolYear::class, 'school_year_id', 'school_year_id');
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class, 'instructor_id', 'instructor_id');
    }


    public function enrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class, 'section_id', 'section_id');
    }

    public function subjects(): HasMany
    {
        return $this->hasMany(Enrollment::class, 'section_id', 'section_id');
    }

    public function lessons(): HasMany
    {
        return $this->hasMany(Lesson::class, 'section_id', 'section_id');
    }

    public function activities(): HasMany
    {
        return $this->hasMany(Activity::class, 'section_id', 'section_id');
    }

    public function performanceTasks(): HasMany
    {
        return $this->hasMany(PerformanceTask::class, 'section_id', 'section_id');
    }

    public function quizzes(): HasMany
    {
        return $this->hasMany(Quiz::class, 'section_id', 'section_id');
    }

    public function attendanceRecords(): HasMany
    {
        return $this->hasMany(AttendanceRecord::class, 'section_id', 'section_id');
    }

    public function forumTopics(): HasMany
    {
        return $this->hasMany(ForumTopic::class, 'section_id', 'section_id');
    }

    public function classResources(): HasMany
    {
        return $this->hasMany(ClassResource::class, 'section_id', 'section_id');
    }

    public function subjectLoad(): HasOne
    {
        return $this->hasOne(SubjectLoad::class, 'section_id', 'section_id');
    }

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class, 'subject_id', 'subject_id');
    }

}
