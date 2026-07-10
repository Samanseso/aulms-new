import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { lmsApi } from '@/lib/lms-api';
import type { LmsDashboardPayload } from '@/types/lms';
import { BookOpen, Briefcase, Library, Users } from 'lucide-react';
import { useState } from 'react';

interface AdminDashboardOverviewProps {
    dashboard: LmsDashboardPayload;
    onRefresh?: () => void;
}

type BranchCount = {
    name: string;
    count: number;
};

type AuditLogItem = {
    id: number;
    user_name: string;
    user_email: string;
    user_avatar: string | null;
    action: string;
    ip_address: string;
    timestamp: string;
};

type FailedJobItem = {
    id: number;
    queue: string;
    failed_at: string;
    error: string;
};

function formatTimeAgo(dateString?: string | null) {
    if (!dateString) return 'Just now';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    if (Number.isNaN(diffMs)) return dateString;

    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHr = Math.floor(diffMin / 60);
    const diffDays = Math.floor(diffHr / 24);

    if (diffSec < 60) return 'just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHr < 24) return `${diffHr}h ago`;
    if (diffDays === 1) return 'yesterday';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function AdminDashboardOverview({ dashboard, onRefresh }: AdminDashboardOverviewProps) {
    // 1. Destructure data with fallbacks
    const totalStudents = Number(dashboard.total_students ?? 0);
    const activeSections = Number(dashboard.active_sections ?? 0);
    const totalInstructors = Number(dashboard.total_instructors ?? 0);
    const totalCourses = Number(dashboard.total_courses ?? 0);

    const studentsByBranch = (dashboard.students_by_branch as BranchCount[]) ?? [];
    const systemInteractions = (dashboard.system_interactions as Array<{ day: string; count: number }>) ?? [];
    const failedJobs = (dashboard.failed_jobs as FailedJobItem[]) ?? [];
    const recentUserActivity = (dashboard.recent_user_activity as AuditLogItem[]) ?? [];

    // State for Job Retry Actions
    const [retryingId, setRetryingId] = useState<number | null>(null);
    const [retryStatus, setRetryStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    const handleRetry = async (jobId: number) => {
        setRetryingId(jobId);
        setRetryStatus(null);
        try {
            const res = await lmsApi(`/api/admin/failed-jobs/${jobId}/retry`, { method: 'POST' });
            if (res.success) {
                setRetryStatus({ type: 'success', message: res.message || 'Job was successfully retried.' });
                if (onRefresh) {
                    setTimeout(() => {
                        onRefresh();
                    }, 500);
                }
            } else {
                setRetryStatus({ type: 'error', message: res.message || 'Failed to retry job.' });
            }
        } catch (err: any) {
            setRetryStatus({ type: 'error', message: err.message || 'An error occurred while retrying the job.' });
        } finally {
            setRetryingId(null);
        }
    };

    // 2. Custom SVG Line Chart Calculations
    const maxCount = Math.max(...systemInteractions.map((d) => d.count), 10);
    const svgWidth = 600;
    const svgHeight = 240;
    const paddingLeft = 50;
    const paddingRight = 20;
    const paddingTop = 25;
    const paddingBottom = 35;

    const chartWidth = svgWidth - paddingLeft - paddingRight;
    const chartHeight = svgHeight - paddingTop - paddingBottom;

    const points = systemInteractions.map((item, index) => {
        const x = paddingLeft + (index / Math.max(systemInteractions.length - 1, 1)) * chartWidth;
        const y = paddingTop + chartHeight - (item.count / maxCount) * chartHeight;
        return { x, y, day: item.day, count: item.count };
    });

    let linePath = '';
    let areaPath = '';
    if (points.length > 0) {
        linePath = `M ${points[0].x} ${points[0].y}`;
        for (let i = 0; i < points.length - 1; i++) {
            const p0 = points[i];
            const p1 = points[i + 1];
            const cp1x = p0.x + (p1.x - p0.x) / 2;
            const cp1y = p0.y;
            const cp2x = p0.x + (p1.x - p0.x) / 2;
            const cp2y = p1.y;
            linePath += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p1.x} ${p1.y}`;
        }
        areaPath = `${linePath} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`;
    }

    const gridTicks = [0, 0.25, 0.5, 0.75, 1];

    // Max Branch Enrollments calculations for demographics chart
    const maxBranchCount = Math.max(...studentsByBranch.map((b) => b.count), 1);

    return (
        <div className="space-y-6">
            {/* Top Row: KPI Cards Grid of 4 */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {/* Card 1: Total Students */}
                <div className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-neutral-400">Total Students</p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white">{totalStudents.toLocaleString()}</h2>
                        </div>
                        <div className="rounded-xl bg-indigo-50 p-3 ring-1 ring-indigo-100/50 transition-all duration-300 group-hover:scale-110 dark:bg-indigo-950/50 dark:ring-indigo-900/50">
                            <Users className="size-6 text-indigo-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                            +5%
                        </span>
                        <span className="text-xs font-medium text-slate-400 dark:text-neutral-500">this term</span>
                    </div>
                </div>

                {/* Card 2: Active Sections */}
                <div className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-neutral-400">Active Sections</p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white">{activeSections.toLocaleString()}</h2>
                        </div>
                        <div className="rounded-xl bg-emerald-50 p-3 ring-1 ring-emerald-100/50 transition-all duration-300 group-hover:scale-110 dark:bg-emerald-950/50 dark:ring-emerald-900/50">
                            <BookOpen className="size-6 text-emerald-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5">
                        <span className="inline-flex items-center rounded-full bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-neutral-800 dark:text-neutral-400">
                            Active
                        </span>
                        <span className="text-xs font-medium text-slate-400 dark:text-neutral-500">LMS classrooms</span>
                    </div>
                </div>

                {/* Card 3: Total Instructors */}
                <div className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-neutral-400">Total Instructors</p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white">{totalInstructors.toLocaleString()}</h2>
                        </div>
                        <div className="rounded-xl bg-amber-50 p-3 ring-1 ring-amber-100/50 transition-all duration-300 group-hover:scale-110 dark:bg-amber-950/50 dark:ring-amber-900/50">
                            <Briefcase className="size-6 text-amber-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5">
                        <span className="inline-flex items-center rounded-full bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-neutral-800 dark:text-neutral-400">
                            Registered
                        </span>
                        <span className="text-xs font-medium text-slate-400 dark:text-neutral-500">instructor profiles</span>
                    </div>
                </div>

                {/* Card 4: Total Courses */}
                <div className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-neutral-400">Total Courses</p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white">{totalCourses.toLocaleString()}</h2>
                        </div>
                        <div className="rounded-xl bg-sky-50 p-3 ring-1 ring-sky-100/50 transition-all duration-300 group-hover:scale-110 dark:bg-sky-950/50 dark:ring-sky-900/50">
                            <Library className="size-6 text-sky-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5">
                        <span className="inline-flex items-center rounded-full bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-neutral-800 dark:text-neutral-400">
                            Offered
                        </span>
                        <span className="text-xs font-medium text-slate-400 dark:text-neutral-500">across departments</span>
                    </div>
                </div>
            </div>

            {/* Analytics & Charts Section (2-Column Grid) */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Column 1: Enrollment Demographics (Horizontal Bar Chart) */}
                <Card className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-xs dark:border-neutral-800 dark:bg-neutral-900">
                    <div>
                        <CardHeader className="px-0 pt-0 pb-6">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-white">Enrollment Demographics</CardTitle>
                            <CardDescription className="mt-1 text-xs text-slate-500 dark:text-neutral-400">Students per Branch distribution</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5 px-0 pb-0">
                            {studentsByBranch.length === 0 ? (
                                <div className="py-12 text-center text-sm text-slate-400 dark:text-neutral-500">No demographics data available.</div>
                            ) : (
                                studentsByBranch.map((b) => {
                                    const percentage = (b.count / maxBranchCount) * 100;
                                    return (
                                        <div key={b.name} className="group space-y-1.5">
                                            <div className="flex items-baseline justify-between text-xs">
                                                <span className="text-sm font-bold tracking-tight text-slate-800 dark:text-white">{b.name}</span>
                                                <span className="text-sm font-extrabold text-slate-700 dark:text-neutral-300">{b.count.toLocaleString()}</span>
                                            </div>
                                            <div className="relative flex h-4.5 w-full items-center overflow-hidden rounded-full border border-slate-100 bg-slate-50 dark:border-neutral-700 dark:bg-neutral-800">
                                                <div
                                                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-1000 ease-out group-hover:from-blue-600 group-hover:to-indigo-700"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </CardContent>
                    </div>
                    {studentsByBranch.length > 0 && (
                        <div className="mt-6 flex justify-between border-t border-slate-50 pt-4 text-[11px] font-medium text-slate-400 dark:border-neutral-800 dark:text-neutral-500">
                            <span>Branches</span>
                            <span>Student Count</span>
                        </div>
                    )}
                </Card>

                {/* Column 2: System Activity (Line Chart) */}
                <Card className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs dark:border-neutral-800 dark:bg-neutral-900">
                    <CardHeader className="px-0 pt-0 pb-4">
                        <CardTitle className="text-lg font-bold text-slate-800 dark:text-white">System Activity</CardTitle>
                        <CardDescription className="mt-1 text-xs text-slate-500 dark:text-neutral-400">
                            System Interactions (Last 7 Days) based on audit logs
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-0 pb-0">
                        {systemInteractions.length === 0 ? (
                            <div className="py-12 text-center text-sm text-slate-400 dark:text-neutral-500">No interaction logs found.</div>
                        ) : (
                            <div className="relative w-full overflow-hidden">
                                <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="h-auto w-full overflow-visible select-none">
                                    <defs>
                                        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.15" />
                                            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.00" />
                                        </linearGradient>
                                        <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stopColor="#6366f1" />
                                            <stop offset="50%" stopColor="#4f46e5" />
                                            <stop offset="100%" stopColor="#3b82f6" />
                                        </linearGradient>
                                    </defs>

                                    {/* Grid Lines & Y-ticks */}
                                    {gridTicks.map((tick, idx) => {
                                        const y = paddingTop + chartHeight - tick * chartHeight;
                                        const value = Math.round(tick * maxCount);
                                        return (
                                            <g key={idx}>
                                                <line
                                                    x1={paddingLeft}
                                                    y1={y}
                                                    x2={svgWidth - paddingRight}
                                                    y2={y}
                                                    stroke="#f8fafc"
                                                    strokeWidth="1.5"
                                                    strokeDasharray={tick === 0 ? '0' : '4 4'}
                                                />
                                                <text
                                                    x={paddingLeft - 12}
                                                    y={y + 4}
                                                    textAnchor="end"
                                                    className="fill-slate-400 text-[10px] font-bold dark:fill-neutral-500"
                                                >
                                                    {value}
                                                </text>
                                            </g>
                                        );
                                    })}

                                    {/* Fill Area Under Curve */}
                                    {areaPath && <path d={areaPath} fill="url(#areaGradient)" />}

                                    {/* Line Path */}
                                    {linePath && (
                                        <path
                                            d={linePath}
                                            fill="none"
                                            stroke="url(#lineGradient)"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            className="drop-shadow-xs"
                                        />
                                    )}

                                    {/* Dots and Labels */}
                                    {points.map((point, idx) => (
                                        <g key={idx} className="group/dot cursor-pointer">
                                            {/* Glow effect on hover */}
                                            <circle
                                                cx={point.x}
                                                cy={point.y}
                                                r="7"
                                                fill="#818cf8"
                                                opacity="0"
                                                className="transition-opacity duration-200 group-hover/dot:opacity-30"
                                            />
                                            {/* Main point circle */}
                                            <circle
                                                cx={point.x}
                                                cy={point.y}
                                                r="4"
                                                fill="#ffffff"
                                                stroke="#4f46e5"
                                                strokeWidth="2.5"
                                                className="transition-all duration-200 group-hover/dot:scale-125"
                                            />
                                            {/* Tooltip on hover */}
                                            <g className="pointer-events-none opacity-0 transition-opacity duration-200 group-hover/dot:opacity-100">
                                                <rect x={point.x - 28} y={point.y - 32} width="56" height="20" rx="4" fill="#1e293b" />
                                                <text x={point.x} y={point.y - 18} textAnchor="middle" className="fill-white text-[9px] font-bold">
                                                    {point.count} acts
                                                </text>
                                            </g>
                                            {/* X-axis label */}
                                            <text x={point.x} y={svgHeight - 12} textAnchor="middle" className="fill-slate-400 text-[10px] font-bold dark:fill-neutral-500">
                                                {point.day}
                                            </text>
                                        </g>
                                    ))}
                                </svg>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Operational Widgets (2-Column Grid) */}
            {/* <div className="grid gap-6 lg:grid-cols-2">
                <Card className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
                    <div>
                        <CardHeader className="flex flex-row items-center justify-between px-0 pt-0 pb-4">
                            <div>
                                <CardTitle className="text-lg font-bold text-slate-800">System Health & Jobs</CardTitle>
                                <CardDescription className="mt-1 text-xs text-slate-500">
                                    Recent background job executions and queue failures
                                </CardDescription>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-4 px-0 pb-0">
                            {failedJobs.length > 0 && (
                                <div className="flex items-center gap-3 rounded-xl border border-amber-100 bg-amber-50 p-3 text-xs font-semibold text-amber-800">
                                    <AlertTriangle className="size-5 shrink-0 text-amber-600" />
                                    <div>
                                        <p className="font-bold">Failed Jobs Detected ({failedJobs.length})</p>
                                        <p className="mt-0.5 text-[10px] font-medium text-amber-700/90">
                                            Click retry below to push them back into the queue.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {retryStatus && (
                                <div
                                    className={`flex items-center justify-between rounded-xl p-3 text-xs font-semibold ${
                                        retryStatus.type === 'success'
                                            ? 'border border-emerald-100 bg-emerald-50 text-emerald-800'
                                            : 'border border-rose-100 bg-rose-50 text-rose-800'
                                    }`}
                                >
                                    <div className="flex items-center gap-2">
                                        {retryStatus.type === 'success' ? (
                                            <CheckCircle2 className="size-4 text-emerald-600" />
                                        ) : (
                                            <XCircle className="size-4 text-rose-600" />
                                        )}
                                        <span>{retryStatus.message}</span>
                                    </div>
                                    <button
                                        onClick={() => setRetryStatus(null)}
                                        className="text-[10px] font-bold tracking-widest text-slate-400 uppercase hover:text-slate-600"
                                    >
                                        Dismiss
                                    </button>
                                </div>
                            )}

                            {failedJobs.length === 0 ? (
                                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-slate-50/50 py-10 text-center">
                                    <CheckCircle2 className="mb-2 size-8 text-emerald-500" />
                                    <p className="text-sm font-bold text-slate-700">All Systems Healthy</p>
                                    <p className="mt-1 max-w-[240px] text-xs text-slate-400">
                                        There are currently no failed queue jobs or critical alerts.
                                    </p>
                                </div>
                            ) : (
                                <div className="max-h-[300px] space-y-3 overflow-y-auto pr-1">
                                    {failedJobs.map((job) => (
                                        <div
                                            key={job.id}
                                            className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-slate-300"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                                                        ID #{job.id} • Queue: {job.queue}
                                                    </span>
                                                    <p className="mt-1 line-clamp-2 text-xs font-bold break-all text-slate-700" title={job.error}>
                                                        {job.error}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => handleRetry(job.id)}
                                                    disabled={retryingId !== null}
                                                    className="ml-3 flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700 disabled:bg-indigo-400"
                                                >
                                                    {retryingId === job.id ? (
                                                        <Loader2 className="size-3.5 animate-spin" />
                                                    ) : (
                                                        <RefreshCcw className="size-3" />
                                                    )}
                                                    <span>Retry</span>
                                                </button>
                                            </div>
                                            <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                                                <Clock size={12} />
                                                <span>Failed {formatTimeAgo(job.failed_at)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </div>
                </Card>

                <Card className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
                    <CardHeader className="px-0 pt-0 pb-4">
                        <CardTitle className="text-lg font-bold text-slate-800">Recent User Activity</CardTitle>
                        <CardDescription className="mt-1 text-xs text-slate-500">
                            Minimalist audit logs table tracking recent user interactions
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="overflow-x-auto px-0 pb-0">
                        {recentUserActivity.length === 0 ? (
                            <div className="py-12 text-center text-sm text-slate-400">No user activity recorded.</div>
                        ) : (
                            <div className="inline-block min-w-full align-middle">
                                <table className="min-w-full divide-y divide-slate-100">
                                    <thead>
                                        <tr className="text-left text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                            <th className="px-2 py-3">User</th>
                                            <th className="px-2 py-3">Action</th>
                                            <th className="px-2 py-3">IP Address</th>
                                            <th className="px-2 py-3 text-right">Timestamp</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 text-xs">
                                        {recentUserActivity.map((log) => {
                                            // Make action key prettier
                                            const actionLabel = log.action.replace('activity.', '').replace('quiz.', '').replace('lesson.', '');
                                            return (
                                                <tr key={log.id} className="transition-colors hover:bg-slate-50/50">
                                                    <td className="flex items-center gap-2 px-2 py-3">
                                                        {log.user_avatar ? (
                                                            <img
                                                                src={log.user_avatar}
                                                                alt={log.user_name}
                                                                className="size-7 rounded-full border border-slate-100 object-cover"
                                                            />
                                                        ) : (
                                                            <div className="flex size-7 items-center justify-center rounded-full border border-indigo-100 bg-indigo-50 text-[10px] font-bold text-indigo-700">
                                                                {log.user_name.charAt(0).toUpperCase()}
                                                            </div>
                                                        )}
                                                        <div className="min-w-0">
                                                            <p className="max-w-[120px] truncate font-bold text-slate-800" title={log.user_name}>
                                                                {log.user_name}
                                                            </p>
                                                            <p className="max-w-[120px] truncate text-[10px] text-slate-400" title={log.user_email}>
                                                                {log.user_email}
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="px-2 py-3 font-semibold">
                                                        <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] text-slate-600">
                                                            {actionLabel}
                                                        </span>
                                                    </td>
                                                    <td className="px-2 py-3 font-medium text-slate-400">{log.ip_address || '127.0.0.1'}</td>
                                                    <td className="px-2 py-3 text-right font-medium text-slate-400">
                                                        {formatTimeAgo(log.timestamp)}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div> */}
        </div>
    );
}
