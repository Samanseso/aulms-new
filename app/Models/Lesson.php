<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Lesson extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'lessons';
    protected $primaryKey = 'lesson_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'section_id',
        'subject_id',
        'instructor_id',
        'term',
        'lesson_no',
        'title',
        'description',
        'embed_code',
        'published_at',
    ];

    protected function casts(): array
    {
        return [
            'section_id'   => 'integer',
            'subject_id'   => 'integer',
            'instructor_id' => 'integer',
            'lesson_no'    => 'integer',
            'published_at' => 'datetime',
        ];
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, 'section_id', 'section_id');
    }

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class, 'subject_id', 'subject_id');
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class, 'instructor_id', 'instructor_id');
    }

    public function files(): HasMany
    {
        return $this->hasMany(LessonFile::class, 'lesson_id', 'lesson_id');
    }
}
