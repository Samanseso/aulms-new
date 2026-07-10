import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import type { LmsNotification, SharedData } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { Bell, BookOpen, Check, CheckSquare, FileText, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';

function formatDate(value?: string | null) {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function NotificationDropdown() {
    const { auth, notifications } = usePage<SharedData>().props;
    const user = auth.user;

    const [list, setList] = useState<LmsNotification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);

    // Sync state when Inertia shared props update
    useEffect(() => {
        if (notifications) {
            setList(notifications.list || []);
            setUnreadCount(notifications.unread_count || 0);
        }
    }, [notifications]);

    // Echo subscription
    useEffect(() => {
        if (!user || !user.user_id) return;

        // Ensure window.Echo is available
        const echo = (window as any).Echo;
        if (!echo) return;

        const channel = echo.private(`users.${user.user_id}`).listen('.notification.created', (event: { notification: any }) => {
            setList((prev) => {
                if (prev.some((n) => n.id === event.notification.id)) {
                    return prev;
                }
                return [event.notification, ...prev];
            });
            setUnreadCount((c) => c + 1);
        });

        return () => {
            echo.leave(`users.${user.user_id}`);
        };
    }, [user]);

    const handleNotificationClick = (notif: LmsNotification) => {
        if (!notif.read_at) {
            router.patch(
                `/lms/notifications/${notif.id}/read`,
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => {
                        if (notif.url) {
                            router.visit(notif.url);
                        }
                    },
                },
            );
        } else if (notif.url) {
            router.visit(notif.url);
        }
    };

    const handleMarkAllRead = () => {
        router.patch(
            '/lms/notifications/read-all',
            {},
            {
                preserveScroll: true,
                preserveState: true,
            },
        );
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'forum_topic_created':
            case 'forum_post_created':
                return <MessageSquare className="size-4 text-blue-500" />;
            case 'assessment_published':
            case 'assessment_opening_soon':
            case 'assessment_just_opened':
                return <CheckSquare className="size-4 text-amber-500" />;
            case 'assessment_graded':
                return <Check className="size-4 text-green-500" />;
            case 'lesson.published':
            case 'resource.published':
                return <BookOpen className="size-4 text-indigo-500" />;
            case 'activity_submitted':
            case 'performance_task_submitted':
                return <FileText className="size-4 text-teal-500" />;
            default:
                return <Bell className="size-4 text-slate-500" />;
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-neutral-800 dark:text-neutral-200"
                >
                    <Bell size={18} />
                    {unreadCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 flex h-[20px] min-w-[20px] animate-pulse items-center justify-center rounded-full border-2 border-white bg-rose-600 px-1.5 text-[11px] font-bold text-white dark:border-neutral-900">
                            {unreadCount}
                        </span>
                    )}
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="w-80 overflow-hidden rounded-xl border border-slate-200 bg-white p-0 shadow-xl sm:w-96 dark:border-neutral-800 dark:bg-neutral-900"
            >
                <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3 dark:border-neutral-700 dark:bg-neutral-800">
                    <span className="text-sm font-semibold text-slate-800 dark:text-white">Notifications</span>
                    {unreadCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-blue h-8 px-2.5 text-xs font-medium hover:text-blue-700"
                            onClick={handleMarkAllRead}
                        >
                            Mark all as read
                        </Button>
                    )}
                </div>
                <div className="max-h-[360px] divide-y divide-slate-100 overflow-y-auto p-2 pe-0.5 dark:divide-neutral-800 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded hover:[&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-transparent">
                    {list.length === 0 ? (
                        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
                            <Bell className="mb-2 size-8 text-slate-300 dark:text-neutral-600" />
                            <p className="text-xs font-medium text-slate-500 dark:text-neutral-400">No notifications yet</p>
                        </div>
                    ) : (
                        list.map((notif) => (
                            <DropdownMenuItem
                                key={notif.id}
                                className="flex cursor-pointer items-start gap-3 px-4 py-3 transition focus:bg-slate-50 dark:focus:bg-neutral-800"
                                onClick={() => handleNotificationClick(notif)}
                            >
                                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-neutral-800">
                                    {getIcon(notif.type)}
                                </div>
                                <div className="min-w-0 flex-1 space-y-1">
                                    <div className="flex items-start justify-between gap-1">
                                        <p className="truncate text-xs font-semibold text-slate-800 dark:text-white">{notif.title}</p>
                                        {!notif.read_at && <span className="bg-blue mt-1 size-2 shrink-0 rounded-full" />}
                                    </div>
                                    {notif.message && (
                                        <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-neutral-400">{notif.message}</p>
                                    )}
                                    <p className="text-[10px] text-slate-400 dark:text-neutral-500">{formatDate(notif.created_at)}</p>
                                </div>
                            </DropdownMenuItem>
                        ))
                    )}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
