<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Laravel\Scout\Searchable;

class Course extends Model
{
    use HasFactory, Searchable, SoftDeletes;

    protected $table = 'courses';
    protected $primaryKey = 'course_id';
    protected $keyType = 'int';
    public $incrementing = true;
    public $timestamps = true;

    protected $fillable = [
        'branch_id',
        'department_id',
        'name',
        'code',
    ];

    public function toSearchableArray(): array
    {
        return [
            'name' => $this->name,
            'code' => $this->code,
        ];
    }

    /**
     * Course belongs to a branch.
     */
    public function branch(): BelongsTo
    {
        return $this->belongsTo(Branch::class, 'branch_id', 'branch_id');
    }

    /**
     * Course belongs to a department.
     */
    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class, 'department_id', 'department_id');
    }

    /**
     * Course has many subjects.
     */
    public function subjects(): HasMany
    {
        return $this->hasMany(Subject::class, 'course_id', 'course_id');
    }

    /**
     * Course has many LMS sections.
     */
    public function sections(): HasMany
    {
        return $this->hasMany(Section::class, 'course_id', 'course_id');
    }
}
