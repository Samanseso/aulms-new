<?php

namespace App\Http\Controllers;

use App\Models\LmsNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NotificationController extends Controller
{
    public function index(Request $request): Response
    {
        $notifications = LmsNotification::query()
            ->where('user_id', $request->user()->user_id)
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('student/notifications', [
            'notifications' => $notifications,
        ]);
    }

    public function latest(Request $request): JsonResponse
    {
        return response()->json([
            'list' => LmsNotification::query()
                ->where('user_id', $request->user()->user_id)
                ->latest()
                ->limit(10)
                ->get(),
            'unread_count' => LmsNotification::query()
                ->where('user_id', $request->user()->user_id)
                ->whereNull('read_at')
                ->count(),
        ]);
    }

    public function markRead(Request $request, LmsNotification $notification): RedirectResponse
    {
        abort_unless((int) $notification->user_id === (int) $request->user()->user_id, 403);

        $notification->update(['read_at' => now()]);

        return back();
    }

    public function markAllRead(Request $request): RedirectResponse
    {
        LmsNotification::query()
            ->where('user_id', $request->user()->user_id)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        return back();
    }
}
