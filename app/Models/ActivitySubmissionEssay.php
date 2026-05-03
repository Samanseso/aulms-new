<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ActivitySubmissionEssay extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'submission_id',
        'essay_text',
        'word_count',
    ];

    // Relation: Essay belongs to a Submission
    public function submission()
    {
        return $this->belongsTo(ActivitySubmission::class, 'submission_id', 'id');
    }
}
