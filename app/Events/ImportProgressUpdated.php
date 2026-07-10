<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ImportProgressUpdated implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public int $userId,
        public string $importId,
        public int $processed,
        public int $successful,
        public int $total,
        public int $failed = 0,
        public ?array $entity = null,
    ) {}

    public function broadcastOn(): PrivateChannel
    {
        return new PrivateChannel('users.'.$this->userId);
    }

    public function broadcastAs(): string
    {
        return 'ImportProgressUpdated';
    }

    public function broadcastWith(): array
    {
        $extraKeys = [];
        if ($this->entity) {
            if (isset($this->entity['student_id'])) {
                $extraKeys['student'] = $this->entity;
            } elseif (isset($this->entity['instructor_id'])) {
                $extraKeys['instructor'] = $this->entity;
            } elseif (isset($this->entity['subject_id'])) {
                $extraKeys['subject'] = $this->entity;
            } elseif (isset($this->entity['course_id'])) {
                $extraKeys['course'] = $this->entity;
            } elseif (isset($this->entity['section_id'])) {
                $extraKeys['section'] = $this->entity;
            }
        }

        return array_merge([
            'import_id' => $this->importId,
            'processed' => $this->processed,
            'imported' => $this->successful,
            'successful' => $this->successful,
            'failed' => $this->failed,
            'total' => $this->total,
            'message' => "{$this->processed}/{$this->total} processed",
            'timestamp' => now()->toDateTimeString(),
        ], $extraKeys);
    }
}
