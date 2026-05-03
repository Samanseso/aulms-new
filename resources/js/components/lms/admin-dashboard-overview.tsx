import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { LmsDashboardPayload } from '@/types/lms';

interface AdminDashboardOverviewProps {
    dashboard: LmsDashboardPayload;
}

function formatValue(value: unknown) {
    if (typeof value === 'number') {
        return value.toLocaleString();
    }

    if (typeof value === 'string') {
        return value;
    }

    return '0';
}

function fallbackMetrics(dashboard: LmsDashboardPayload) {
    return Object.entries(dashboard)
        .filter(([, value]) => typeof value === 'number' || typeof value === 'string')
        .slice(0, 6)
        .map(([label, value]) => ({
            label: label.replace(/_/g, ' '),
            value,
        }));
}

export default function AdminDashboardOverview({ dashboard }: AdminDashboardOverviewProps) {
    const metrics = dashboard.metrics?.length ? dashboard.metrics : fallbackMetrics(dashboard);
    const recentActivity = dashboard.recent_activity ?? [];

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {metrics.length === 0 ? (
                    <Card className="border-slate-200 bg-white shadow-sm">
                        <CardContent className="p-6 text-sm text-slate-500">No dashboard metrics available.</CardContent>
                    </Card>
                ) : (
                    metrics.map((metric) => (
                        <Card key={metric.label} className="border-slate-200 bg-white shadow-sm">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium capitalize text-slate-500">{metric.label}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-2xl font-semibold text-slate-900">{formatValue(metric.value)}</p>
                                {metric.description && <p className="mt-1 text-sm text-slate-500">{metric.description}</p>}
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>

            <Card className="border-slate-200 bg-white shadow-sm">
                <CardHeader>
                    <CardTitle className="text-xl">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {recentActivity.length === 0 ? (
                        <p className="text-sm text-slate-500">No recent activity available.</p>
                    ) : (
                        recentActivity.map((activity, index) => (
                            <div key={activity.id ?? index} className="rounded-sm border border-slate-100 bg-slate-50 p-3">
                                <p className="text-sm font-medium text-slate-900">{activity.title ?? 'Activity'}</p>
                                {activity.description && <p className="mt-1 text-sm text-slate-500">{activity.description}</p>}
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
