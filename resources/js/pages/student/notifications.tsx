import { EmptyTableState } from '@/components/empty-table-state';
import { TablePagination } from '@/components/table-pagination';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, Pagination } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Bell, CheckCheck } from 'lucide-react';

type LmsNotification = {
    id: number;
    type: string;
    title: string;
    message?: string | null;
    url?: string | null;
    read_at?: string | null;
    created_at?: string | null;
};

interface NotificationsPageProps {
    notifications: Pagination<LmsNotification[]>;
}

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Notifications', href: '/lms/notifications' }];

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function NotificationsPage({ notifications }: NotificationsPageProps) {
    function markRead(notification: LmsNotification) {
        if (!notification.read_at) {
            router.patch(`/lms/notifications/${notification.id}/read`, {}, { preserveScroll: true });
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Notifications" />

            <div className="min-h-[calc(100vh-112px)] p-5">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Notifications</h1>
                        <p className="text-sm text-slate-500 dark:text-neutral-400">Updates from classes, assessments, and grades.</p>
                    </div>
                    <Button variant="outline" onClick={() => router.patch('/lms/notifications/read-all', {}, { preserveScroll: true })}>
                        <CheckCheck className="size-4" />
                        Mark all read
                    </Button>
                </div>

                {notifications.data.length === 0 ? (
                    <EmptyTableState message="No notifications yet." />
                ) : (
                    <div className="space-y-3">
                        {notifications.data.map((notification) => (
                            <article
                                key={notification.id}
                                className={`rounded-lg border bg-white dark:bg-neutral-900 p-4 shadow-sm ${notification.read_at ? 'border-slate-200 dark:border-neutral-800' : 'border-blue/40 dark:border-blue-900/50'}`}
                            >
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="flex gap-3">
                                        <div
                                            className={`mt-1 flex size-9 shrink-0 items-center justify-center rounded-full ${notification.read_at ? 'bg-slate-100 dark:bg-neutral-800 text-slate-500 dark:text-neutral-400' : 'bg-blue/10 dark:bg-blue-950/40 text-blue'}`}
                                        >
                                            <Bell className="size-4" />
                                        </div>
                                        <div>
                                            <h2 className="font-medium text-slate-900 dark:text-white">{notification.title}</h2>
                                            {notification.message && <p className="mt-1 text-sm text-slate-600 dark:text-neutral-300">{notification.message}</p>}
                                            <p className="mt-2 text-xs text-slate-400 dark:text-neutral-500">{formatDate(notification.created_at)}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        {notification.url && (
                                            <Button asChild size="sm" onClick={() => markRead(notification)}>
                                                <Link href={notification.url}>Open</Link>
                                            </Button>
                                        )}
                                        {!notification.read_at && (
                                            <Button size="sm" variant="outline" onClick={() => markRead(notification)}>
                                                Mark read
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {notifications.last_page > 1 && (
                    <div className="mt-6 flex justify-end">
                        <TablePagination data={notifications} />
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
