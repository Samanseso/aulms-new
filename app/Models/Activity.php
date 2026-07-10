<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphToMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

class Activity extends Model implements HasMedia
{
    use HasFactory, InteractsWithMedia, SoftDeletes;

    protected $primaryKey = 'activity_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'section_id',
        'subject_id',
        'instructor_id',
        'term',
        'activity_no',
        'title',
        'instructions',
        'release_at',
        'due_at',
        'max_points',
        'max_attempts',
        'status',
    ];

    protected $casts = [
        'section_id' => 'integer',
        'subject_id' => 'integer',
        'instructor_id' => 'integer',
        'activity_no' => 'integer',
        'max_points' => 'integer',
        'max_attempts' => 'integer',
        'release_at' => 'datetime',
        'due_at' => 'datetime',
    ];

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

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('attachments')
            ->useDisk('public'); // just this, no singleFile()
    }

    public function submissions()
    {
        return $this->hasMany(ActivitySubmission::class, 'activity_id', 'activity_id')
            ->whereNull('deleted_at');
    }

    // Essay submissions only (optional)
    public function essaySubmissions()
    {
        return $this->hasManyThrough(
            ActivitySubmissionEssay::class,
            ActivitySubmission::class,
            'activity_id',     // Foreign key on ActivitySubmission
            'submission_id',   // Foreign key on ActivitySubmissionEssay
            'activity_id',     // Local key on Activity
            'id'               // Local key on ActivitySubmission
        );
    }

    public function tags(): MorphToMany
    {
        return $this->morphToMany(Tag::class, 'taggable')
            ->withPivot(['relevance_level', 'coverage_ratio'])
            ->withTimestamps();
    }
}
