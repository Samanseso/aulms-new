<?php

namespace App\Channels;

use App\Support\LmsNotificationService;
use Illuminate\Notifications\Notification;

class LmsNotificationChannel
{
    public function __construct(protected LmsNotificationService $notificationService)
    {
    }

    /**
     * Send the given notification.
     *
     * @param  mixed  $notifiable
     * @param  \Illuminate\Notifications\Notification  $notification
     * @return void
     */
    public function send($notifiable, Notification $notification): void
    {
        if (method_exists($notification, 'toArray')) {
            $data = $notification->toArray($notifiable);
            
            $this->notificationService->createForUser(
                $notifiable,
                $data['type'] ?? 'import',
                $data['title'] ?? 'Import completed',
                $data['message'] ?? '',
                $data['url'] ?? null
            );
        }
    }
}
