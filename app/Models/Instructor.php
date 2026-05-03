<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Instructor extends Model
{
    /** @use HasFactory<\Database\Factories\InstructorModelFactory> */
    use HasFactory, SoftDeletes;

    protected $table = 'instructors';
    protected $primaryKey = 'instructor_id';

    protected $fillable = [
        'instructor_id',
        'first_name',
        'last_name',
        'email',
        'branch_id',
        'department_id',
        'user_id',
    ];

    /**
     * The user that owns this teacher profile
     */
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Subjects handled by the teacher
     */
    // public function subjects()
    // {
    //     return $this->belongsToMany(
    //         SubjectModel::class,
    //         'subject_teacher',
    //         'teacher_model_id',
    //         'subject_model_id'
    //     )
    //     ->withPivot('section_model_id')
    //     ->withTimestamps();
    // }

    public function branch()
    {
        return $this->belongsTo(Branch::class, 'branch_id');
    }

    public function department()
    {
        return $this->belongsTo(Department::class, 'department_id');
    }

    /**
     * Tasks created by the teacher
     */
    public function tasks()
    {
        return $this->hasMany(TaskModel::class, 'teacher_model_id');
    }

    /**
     * Sections handled by the teacher
     */
    public function sections()
    {
        return $this->hasMany(SectionModel::class, 'id');
    }

    /**
     * Helper: get profile image URL with fallback
     */
    public function profileImageUrl(): string
    {
        return $this->getFirstMediaUrl('profile_picture')
            ?: asset('assets/images/admin.png');
    }

    public function assignedSections(): HasMany
    {
        return $this->hasMany(Section::class, 'instructor_id', 'instructor_id');
    }

    public function subjectLoads(): HasMany
    {
        return $this->hasMany(SubjectLoad::class, 'instructor_id', 'instructor_id');
    }

    public function rubrics(): HasMany
    {
        return $this->hasMany(Rubric::class, 'instructor_id', 'instructor_id');
    }

    public function performanceTasks(): HasMany
    {
        return $this->hasMany(PerformanceTask::class, 'instructor_id', 'instructor_id');
    }
}
