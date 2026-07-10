<?php

namespace App\Notifications;

use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Notification;

class ImportReportNotification extends Notification
{
    /**
     * @var array
     * Expected shape:
     * [
     *     'import_id' => string,
     *     'total'     => int,
     *     'succeeded' => int,
     *     'failed'    => int,
     *     'failures'  => [
     *         ['row' => int, 'items' => [['attribute' => string|null, 'errors' => array]]],
     *         ...
     *     ]
     * ]
     */
    protected array $report;

    public function __construct(array $report)
    {
        $this->report = $report;
    }

    public function via($notifiable)
    {
        return [\App\Channels\LmsNotificationChannel::class, 'broadcast'];
    }

    public function toArray($notifiable): array
    {
        return $this->payload();
    }

    public function toBroadcast($notifiable): BroadcastMessage
    {
        return (new BroadcastMessage([
            'import_id' => $this->report['import_id'] ?? null,
            'title' => $this->report['title'] ?? 'Import completed',
            'message' => $this->report['failed'] > 0
                ? "{$this->report['succeeded']} of {$this->report['total']} rows succeeded. {$this->report['failed']} failed."
                : "Import finished successfully.",
            'report' => [
                'total' => $this->report['total'] ?? 0,
                'succeeded' => $this->report['succeeded'] ?? 0,
                'failed' => $this->report['failed'] ?? 0,
            ],
            'url' => $this->report['url'] ?? null,
            'timestamp' => now()->toDateTimeString(),
        ]))->onConnection('sync');
    }

    public function broadcastOn(): array
    {
        $userId = $this->report['user_id'] ?? null;
        return [
            new \Illuminate\Broadcasting\PrivateChannel("users.{$userId}"),
        ];
    }

    protected function payload(): array
    {
        $total = $this->report['total'] ?? 0;
        $succeeded = $this->report['succeeded'] ?? 0;
        $failed = $this->report['failed'] ?? 0;
        $failures = $this->lightweightFailures($this->report['failures'] ?? []);

        $message = $failed > 0
            ? "{$succeeded} of {$total} rows succeeded. {$failed} failed."
            : "Import finished. All {$total} rows were imported successfully.";

        return [
            'import_id' => $this->report['import_id'] ?? null,
            'title' => $this->report['title'] ?? 'Import completed',
            'message' => $message,
            'report' => [
                'total' => $total,
                'succeeded' => $succeeded,
                'failed' => $failed,
                'failures' => $failures,
            ],
            'url' => $this->report['url'] ?? null,
            'timestamp' => now()->toDateTimeString(),
        ];
    }

    private function lightweightFailures(array $failures): array
    {
        return collect($failures)
            ->map(function (array $failure) {
                $items = collect($failure['items'] ?? [])
                    ->map(fn (array $item) => [
                        'attribute' => $item['attribute'] ?? null,
                        'errors' => collect($item['errors'] ?? [])->unique()->values()->all(),
                    ])
                    ->filter(fn (array $item) => $item['errors'] !== [])
                    ->values();

                if ($items->isEmpty()) {
                    $errors = collect($failure['errors'] ?? [])->unique()->values()->all();

                    $items = collect($failure['attributes'] ?? [])
                        ->filter()
                        ->unique()
                        ->map(fn ($attribute) => [
                            'attribute' => $attribute,
                            'errors' => $errors,
                        ])
                        ->values();

                    if ($items->isEmpty() && $errors !== []) {
                        $items = collect([[
                            'attribute' => null,
                            'errors' => $errors,
                        ]]);
                    }
                }

                return [
                    'row' => $failure['row'] ?? null,
                    'items' => $items->all(),
                    'errors' => $items->pluck('errors')->flatten()->unique()->values()->all(),
                    'attributes' => $items->pluck('attribute')->filter()->unique()->values()->all(),
                ];
            })
            ->values()
            ->all();
    }
}
