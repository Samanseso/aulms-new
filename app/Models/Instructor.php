<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Laravel\Scout\Attributes\SearchUsingFullText;
use Laravel\Scout\Searchable;

class Instructor extends Model
{
    /** @use HasFactory<\Database\Factories\InstructorModelFactory> */
    use HasFactory, Searchable, SoftDeletes;

    protected $table = 'instructors';
    protected $primaryKey = 'instructor_id';

    protected $fillable = [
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



    public function branch(): BelongsTo
    {
        return $this->belongsTo(Branch::class, 'branch_id');
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class, 'department_id');
    }

    public function toSearchableArray(): array
    {
        return [
            'instructor_id' => $this->instructor_id,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'email' => $this->email,
            'branches.name' => null,
            'departments.name' => null,
        ];
    }

    public function newScoutQuery($builder)
    {
        return $this->newQuery()
            ->select('instructors.*')
            ->leftJoin('branches', 'instructors.branch_id', '=', 'branches.branch_id')
            ->leftJoin('departments', 'instructors.department_id', '=', 'departments.department_id');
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
    public function sections(): HasMany
    {
        return $this->hasMany(Section::class, 'instructor_id', 'instructor_id');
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
