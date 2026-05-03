<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

class ActivitySubmission extends Model implements HasMedia
{
    use HasFactory, InteractsWithMedia, SoftDeletes;

    protected $fillable = [
        'activity_id',
        'student_id',
        'type',
        'attempt_number',
        'is_latest',
        'submitted_at',
        'timing_status',
        'status',
        'score',
        'feedback',
    ];

    protected $casts = [
        'score' => 'decimal:2',
        'is_latest' => 'boolean',
        'submitted_at' => 'datetime',
    ];

    /* ==================== SCOPES ==================== */

    public function scopeActive($query)
    {
        return $query->whereNull('deleted_at');
    }

    public function scopeLatestValid($query)
    {
        return $query
            ->where('is_latest', 1)
            ->withoutTrashed();
    }


    /* ==================== RELATIONSHIPS ==================== */

    public function activity(): BelongsTo
    {
        return $this->belongsTo(Activity::class, 'activity_id', 'activity_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class, 'student_id', 'student_id');
    }

    public function essay(): HasOne
    {
        return $this->hasOne(ActivitySubmissionEssay::class, 'submission_id', 'id');
    }

    public function files(): HasMany
    {
        return $this->hasMany(ActivitySubmissionFile::class, 'submission_id', 'id');
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('submission_files');
    }
}
