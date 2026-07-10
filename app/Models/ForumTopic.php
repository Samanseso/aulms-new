<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class ForumTopic extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'forum_topics';
    protected $primaryKey = 'forum_topic_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'section_id',
        'subject_id',
        'instructor_id',
        'term',
        'topic_no',
        'title',
        'description',
        'posted_at',
        'closes_at',
        'status',
        'is_pinned',
    ];

    protected function casts(): array
    {
        return [
            'section_id' => 'integer',
            'subject_id' => 'integer',
            'instructor_id' => 'integer',
            'topic_no' => 'integer',
            'posted_at' => 'datetime',
            'closes_at' => 'datetime',
            'is_pinned' => 'boolean',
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

    public function posts(): HasMany
    {
        return $this->hasMany(ForumPost::class, 'forum_topic_id', 'forum_topic_id');
    }
}
