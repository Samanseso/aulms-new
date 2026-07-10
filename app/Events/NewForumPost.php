<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class NewForumPost implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public int $topicId;
    public array $post;

    public function __construct(int $topicId, array $post)
    {
        $this->topicId = $topicId;
        $this->post = $post;
    }

    public function broadcastOn(): array
    {
        return [
            new PresenceChannel("forum-topic.{$this->topicId}"),
        ];
    }

    public function broadcastAs(): string
    {
        return 'post.created';
    }
}
