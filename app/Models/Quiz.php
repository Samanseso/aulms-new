<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Quiz extends Model
{
    use SoftDeletes;

    protected $table = 'quizzes';
    protected $primaryKey = 'quiz_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'section_id',
        'course_id',
        'instructor_id',
        'type',
        'term',
        'quiz_no',
        'show_results_after_days',
        'title',
        'description',
        'instructions',
        'status',
        'opens_at',
        'closes_at',
        'time_limit_minutes',
        'attempts_allowed',
        'total_points',
        'randomize_questions',
        'show_results_immediately',
    ];

    protected function casts(): array
    {
        return [
            'section_id' => 'integer',
            'course_id' => 'integer',
            'instructor_id' => 'integer',
            'quiz_no' => 'integer',
            'show_results_after_days' => 'integer',
            'time_limit_minutes' => 'integer',
            'attempts_allowed' => 'integer',
            'total_points' => 'decimal:2',
            'randomize_questions' => 'boolean',
            'show_results_immediately' => 'boolean',
            'opens_at' => 'datetime',
            'closes_at' => 'datetime',
        ];
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, 'section_id', 'section_id');
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class, 'instructor_id', 'instructor_id');
    }

    public function questions(): HasMany
    {
        return $this->hasMany(QuizQuestion::class, 'quiz_id', 'quiz_id')->orderBy('sort_order');
    }

    public function responses(): HasMany
    {
        return $this->hasMany(Response::class, 'quiz_id', 'quiz_id');
    }
}

