<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class ForumPost extends Model
{
    use SoftDeletes;

    protected $table = 'forum_topic_posts';

    protected $fillable = [
        'forum_topic_id',
        'user_id',
        'message',
    ];

    protected function casts(): array
    {
        return [
            'forum_topic_id' => 'integer',
            'user_id' => 'integer',
        ];
    }

    public function topic(): BelongsTo
    {
        return $this->belongsTo(ForumTopic::class, 'forum_topic_id', 'forum_topic_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'user_id');
    }
}
