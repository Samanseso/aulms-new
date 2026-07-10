<?php

namespace App\Models;

use App\Models\Concerns\LogsAdminActivity;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Laravel\Scout\Attributes\SearchUsingFullText;
use Laravel\Scout\Searchable;

class Student extends Model 
{
    /** @use HasFactory<\Database\Factories\StudentModelFactory> */
    use HasFactory, Searchable, SoftDeletes;

    protected $table = 'students';
    protected $primaryKey = 'student_id';

     /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */

    protected $fillable = [
        'first_name',
        'middle_name',
        'last_name',
        'email',
        'year_level',
        'user_id',
        'student_number',
        'course_id',
        'branch_id',
    ];

    public function toSearchableArray(): array
    {
        return [
            'first_name' => $this->first_name,
            'middle_name' => $this->middle_name,
            'last_name' => $this->last_name,
            'email' => $this->email,
            'student_number' => $this->student_number,
            'branches.name' => null,
            'courses.name' => null,
            'courses.code' => null,
        ];
    }

    public function newScoutQuery($builder)
    {
        return $this->newQuery()
            ->select('students.*')
            ->leftJoin('branches', 'students.branch_id', '=', 'branches.branch_id')
            ->leftJoin('courses', 'students.course_id', '=', 'courses.course_id');
    }


    /* =========================================================
     | Relationships
     ========================================================= */

    public function course(): BelongsTo
    {
        return $this->belongsTo(Course::class, 'course_id', 'course_id');
    }

    public function branch(): BelongsTo
    {
        return $this->belongsTo(Branch::class, 'branch_id', 'branch_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'user_id');
    }

    public function enrollments()
    {
        return $this->hasMany(StudentEnrollment::class, 'student_id');
    }

    public function currentEnrollment()
    {
        return $this->hasOne(StudentEnrollment::class, 'student_id')->where('is_current', true);
    }



    public function submissions()
    {
        return $this->hasMany(ActivitySubmission::class, 'student_id');
    }

    public function grades()
    {
        return $this->hasMany(Grade::class, 'student_id');
    }

    public function evaluationScores()
    {
        return $this->hasMany(EvaluationScore::class, 'student_id');
    }

    /**
     * All submissions of a student
     */
    public function activitySubmissions()
    {
        return $this->hasMany(ActivitySubmission::class, 'student_id');
    }

    /**
     * Essay submissions (through activity submissions)
     */
    public function essaySubmissions()
    {
        return $this->hasManyThrough(
            ActivitySubmissionEssay::class,
            ActivitySubmission::class,
            'student_id',     // FK on ActivitySubmission
            'submission_id',  // FK on ActivitySubmissionEssay
            'student_id',     // Local key on Student
            'id'              // Local key on ActivitySubmission
        );
    }

    public function lmsEnrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class, 'student_id', 'student_id');
    }

    public function attendanceRecords(): HasMany
    {
        return $this->hasMany(AttendanceRecord::class, 'student_id', 'student_id');
    }

}
