<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\Lesson;
use Laravel\Scout\Searchable;

class Section extends Model
{
    use HasFactory, Searchable, SoftDeletes;

    protected $table = 'sections';
    protected $primaryKey = 'section_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'course_id',
        'subject_id',
        'school_year_id',
        'instructor_id',
        'code',
        'schedule',
        'meeting_url',
        'meeting_starts_at',
        'meeting_ends_at',
        'max_students',
    ];

    public function toSearchableArray(): array
    {
        return [
            'code' => $this->code,
            'subjects.name' => null,
            'subjects.code' => null,
            'courses.name' => null,
            'courses.code' => null,
            'instructors.first_name' => null,
            'instructors.last_name' => null,
        ];
    }

    public function newScoutQuery($builder)
    {
        return $this->newQuery()
            ->select('sections.*')
            ->leftJoin('subjects', 'sections.subject_id', '=', 'subjects.subject_id')
            ->leftJoin('courses', 'sections.course_id', '=', 'courses.course_id')
            ->leftJoin('instructors', 'sections.instructor_id', '=', 'instructors.instructor_id');
    }

    protected function casts(): array
    {
        return [
            'schedule' => 'array',
            'school_year_id' => 'integer',
            'max_students' => 'integer',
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

    public function subjects(): BelongsTo
    {
        return $this->belongsTo(Subject::class, 'subject_id', 'subject_id');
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

    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class, 'section_id', 'section_id');
    }

    public function attendanceRecords(): HasManyThrough
    {
        return $this->hasManyThrough(
            AttendanceRecord::class,
            Attendance::class,
            'section_id',
            'attendance_id',
            'section_id',
            'attendance_id'
        );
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
