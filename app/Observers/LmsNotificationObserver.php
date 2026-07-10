<?php

namespace App\Observers;

use App\Events\NewLmsNotification;
use App\Models\LmsNotification;

class LmsNotificationObserver
{
    /**
     * When a new notification row is inserted, broadcast it to the user's private channel.
     */
    public function created(LmsNotification $notification): void
    {
        broadcast(new NewLmsNotification($notification));
    }
}
