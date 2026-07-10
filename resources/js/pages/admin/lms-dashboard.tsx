import AdminDashboardOverview from '@/components/lms/admin-dashboard-overview';
import AppLayout from '@/layouts/app-layout';
import { lmsApi } from '@/lib/lms-api';
import type { BreadcrumbItem } from '@/types';
import type { LmsDashboardPayload } from '@/types/lms';
import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin LMS Dashboard',
        href: '/admin/lms/dashboard',
    },
];

interface AdminLmsDashboardPageProps {
    dashboard?: LmsDashboardPayload | null;
}

export default function AdminLmsDashboardPage({ dashboard: initialDashboard = null }: AdminLmsDashboardPageProps) {
    const [dashboard, setDashboard] = useState<LmsDashboardPayload | null>(initialDashboard);
    const [loading, setLoading] = useState(!initialDashboard);
    const [error, setError] = useState<string | null>(null);

    async function loadDashboard() {
        setLoading(true);
        setError(null);

        try {
            const payload = await lmsApi<{ data: LmsDashboardPayload }>('/api/admin/dashboard');
            setDashboard(payload.data);
        } catch (loadError) {
            setError(loadError instanceof Error ? loadError.message : 'Unable to load the admin dashboard.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (!initialDashboard) {
            loadDashboard();
        }
    }, [initialDashboard]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin LMS Dashboard" />

            <div className="space-y-6 p-4">
                {/* <div className="rounded-3xl bg-linear-to-r from-slate-950 via-slate-800 to-emerald-700 p-8 text-white shadow-lg">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.34em] text-emerald-100">Administration</p>
                            <h1 className="mt-3 text-3xl font-semibold">College LMS Control Center</h1>
                            <p className="mt-2 max-w-2xl text-sm text-emerald-50/90">
                                Monitor user management, course activity, payments, clearance queue, and audited LMS actions in one place.
                            </p>
                        </div>

                        <Button variant="secondary" onClick={loadDashboard}>
                            <RefreshCcw className="size-4" />
                            Refresh
                        </Button>
                    </div>
                </div> */}

                {loading ? (
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400">Loading dashboard...</div>
                ) : error || !dashboard ? (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-400">{error || 'Dashboard unavailable.'}</div>
                ) : (
                    <AdminDashboardOverview dashboard={dashboard} onRefresh={loadDashboard} />
                )}
            </div>
        </AppLayout>
    );
}
