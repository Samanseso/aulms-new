<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Response extends Model
{
    use SoftDeletes;

    protected $table = 'quiz_responses';

    protected $fillable = [
        'quiz_id',
        'session_token',
        'user_id',
        'score',
        'meta',
    ];

    protected $casts = [
        'meta' => 'array',
    ];
    public function answers()
    {
        return $this->hasMany(Answer::class);
    }

    public function quiz()
    {
        return $this->belongsTo(Quiz::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
