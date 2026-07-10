<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Laravel\Scout\Searchable;

class Subject extends Model
{
    use HasFactory, Searchable, SoftDeletes;

    protected $table = 'subjects';
    protected $primaryKey = 'subject_id';
    protected $keyType = 'int';
    public $incrementing = true;
    public $timestamps = true;

    protected $fillable = [
        'course_id',
        'name',
        'code',
        'units',
        'semester',
    ];

    public function toSearchableArray(): array
    {
        return [
            'name' => $this->name,
            'code' => $this->code,
            'courses.name' => null,
            'courses.code' => null,
        ];
    }

    public function newScoutQuery($builder)
    {
        return $this->newQuery()
            ->select('subjects.*')
            ->leftJoin('courses', 'subjects.course_id', '=', 'courses.course_id');
    }

    /**
     * Subject belongs to a course.
     */
    public function course(): BelongsTo
    {
        return $this->belongsTo(Course::class, 'course_id');
    }


    public function subjectLoads(): HasMany
    {
        return $this->hasMany(SubjectLoad::class, 'subject_id', 'subject_id');
    }
}
