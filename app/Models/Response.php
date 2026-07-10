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
        'started_at',
    ];

    protected $casts = [
        'meta'       => 'array',
        'started_at' => 'datetime',
    ];
    public function answers()
    {
        return $this->hasMany(Answer::class);
    }

    public function quiz()
    {
        return $this->belongsTo(Quiz::class, 'quiz_id', 'quiz_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id', 'user_id');
    }
}
