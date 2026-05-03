<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class QuizQuestion extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'quiz_questions';
    protected $primaryKey = 'question_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'quiz_id',
        'sort_order',
        'type',
        'prompt',
        'media_url',
        'media_original_name',
        'points',
        'options',
        'answer_key',
        'is_required',
        'min_words',
        'max_words',
    ];

    protected $appends = [
        'quiz_question_id',
        'question_type',
        'question_text',
    ];

    protected function casts(): array
    {
        return [
            'quiz_id' => 'integer',
            'sort_order' => 'integer',
            'points' => 'integer',
            'options' => 'array',
            'answer_key' => 'array',
            'is_required' => 'boolean',
            'min_words' => 'integer',
            'max_words' => 'integer',
        ];
    }

    public function getQuizQuestionIdAttribute(): int
    {
        return (int) $this->attributes['question_id'];
    }

    public function getQuestionTypeAttribute(): ?string
    {
        return $this->attributes['type'] ?? null;
    }

    public function getQuestionTextAttribute(): ?string
    {
        return $this->attributes['prompt'] ?? null;
    }

    public function quiz(): BelongsTo
    {
        return $this->belongsTo(Quiz::class, 'quiz_id', 'quiz_id');
    }
}
