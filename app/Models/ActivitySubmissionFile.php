<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

class ActivitySubmissionFile extends Model implements HasMedia
{
    use InteractsWithMedia, SoftDeletes;

    protected $fillable = [
        'submission_id',
        'file_name',
        'file_path',
        'file_size',
    ];

    public function submission()
    {
        return $this->belongsTo(ActivitySubmission::class, 'submission_id');
    }
}
