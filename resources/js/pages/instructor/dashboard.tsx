import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, BookOpen, Calendar, CheckCircle2, ChevronRight, FilePenLine, ListChecks, MessageSquare } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Dashboard', href: '/instructor/dashboard' }];

interface InstructorDashboardProps {
    dashboard: {
        active_classes: number;
        ungraded_activities: number;
        ungraded_tasks: number;
        forum_engagement: number;
        submission_rate: number;
        total_expected_submissions: number;
        total_actual_submissions: number;
        attendance_trends: Array<{ date: string; rate: number }>;
        today_schedule: Array<{
            section_id: number;
            code: string;
            subject_name: string;
            subject_code: string;
            meeting_starts_at: string;
            meeting_ends_at: string;
            meeting_url?: string | null;
        }>;
        recent_submissions: Array<{
            id: string;
            student_name: string;
            student_avatar: string | null;
            title: string;
            type: 'Quiz' | 'Activity' | 'Performance Task';
            submitted_at: string;
            grade_url: string;
        }>;
    };
}

function formatTimeString(timeStr?: string | null) {
    if (!timeStr) return '';
    const parts = timeStr.split(':');
    if (parts.length < 2) return timeStr;
    let hour = parseInt(parts[0], 10);
    const minute = parts[1];
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12;
    hour = hour ? hour : 12;
    return `${hour}:${minute} ${ampm}`;
}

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
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function InstructorDashboardPage({ dashboard }: InstructorDashboardProps) {
    const {
        active_classes,
        ungraded_activities,
        ungraded_tasks,
        forum_engagement,
        submission_rate,
        total_expected_submissions,
        total_actual_submissions,
        attendance_trends = [],
        today_schedule = [],
        recent_submissions = [],
    } = dashboard;

    // 1. Doughnut Chart stroke-dash calculations
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (submission_rate / 100) * circumference;

    // 2. Attendance Area Chart Calculations
    const maxAttendance = 100;
    const svgWidth = 500;
    const svgHeight = 200;
    const paddingLeft = 40;
    const paddingRight = 20;
    const paddingTop = 20;
    const paddingBottom = 30;

    const chartWidth = svgWidth - paddingLeft - paddingRight;
    const chartHeight = svgHeight - paddingTop - paddingBottom;

    const points = attendance_trends.map((item, index) => {
        const x = paddingLeft + (index / Math.max(attendance_trends.length - 1, 1)) * chartWidth;
        const y = paddingTop + chartHeight - (item.rate / maxAttendance) * chartHeight;
        return { x, y, date: item.date, rate: item.rate };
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

    const gridTicks = [0, 0.5, 1];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Instructor Dashboard" />

            <div className="min-h-[calc(100vh-112px)] space-y-6 bg-slate-50/50 dark:bg-neutral-950 p-6 pb-20">
                {/* Header Welcome banner */}
                {/* <div className="flex flex-col gap-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Welcome Back</p>
                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">
                        Instructor Workspace
                    </h1>
                    <p className="text-xs text-slate-500 max-w-xl">
                        Monitor active classes, check submissions, join class meetings, and manage your student grading queues.
                    </p>
                </div> */}

                {/* 1. Grading Action Center (KPI Cards - Grid of 4) */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Card 1: Active Classes */}
                    <div className="group relative overflow-hidden rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold tracking-wider text-slate-400 dark:text-neutral-500 uppercase">Active Classes</p>
                                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-neutral-100">{active_classes}</h2>
                            </div>
                            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/20 p-3 ring-1 ring-blue-100/50 dark:ring-blue-950/30 transition-all duration-300 group-hover:scale-115">
                                <BookOpen className="text-blue dark:text-blue-400 size-5.5" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1.5">
                            <span className="text-[10px] font-semibold text-slate-400 dark:text-neutral-500">Assigned sections this term</span>
                        </div>
                    </div>
 
                    {/* Card 2: Ungraded Activities */}
                    <div className="group relative overflow-hidden rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold tracking-wider text-slate-400 dark:text-neutral-500 uppercase">Ungraded Activities</p>
                                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-neutral-100">{ungraded_activities}</h2>
                            </div>
                            <div className="relative rounded-xl bg-sky-50 dark:bg-sky-950/20 p-3 ring-1 ring-sky-100/50 dark:ring-sky-950/30 transition-all duration-300 group-hover:scale-115">
                                <FilePenLine className="size-5.5 text-sky-600 dark:text-sky-400" />
                                {ungraded_activities > 0 && (
                                    <span className="absolute top-1.5 right-1.5 size-2 animate-pulse rounded-full bg-rose-500" />
                                )}
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1.5">
                            {ungraded_activities > 0 ? (
                                <>
                                    <span className="inline-flex items-center rounded-full border border-rose-100 dark:border-rose-900/30 bg-rose-50 dark:bg-rose-950/20 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-450">
                                        Needs Review
                                    </span>
                                    <span className="text-[10px] font-semibold text-slate-400 dark:text-neutral-500">student submissions</span>
                                </>
                            ) : (
                                <span className="text-[10px] font-semibold text-slate-400 dark:text-neutral-500">All submissions graded</span>
                            )}
                        </div>
                    </div>
 
                    {/* Card 3: Ungraded Performance Tasks */}
                    <div className="group relative overflow-hidden rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold tracking-wider text-slate-400 dark:text-neutral-500 uppercase">Ungraded Tasks</p>
                                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-neutral-100">{ungraded_tasks}</h2>
                            </div>
                            <div className="relative rounded-xl bg-amber-50 dark:bg-amber-950/20 p-3 ring-1 ring-amber-100/50 dark:ring-amber-950/30 transition-all duration-300 group-hover:scale-115">
                                <ListChecks className="size-5.5 text-amber-600 dark:text-amber-400" />
                                {ungraded_tasks > 0 && <span className="absolute top-1.5 right-1.5 size-2 animate-pulse rounded-full bg-rose-500" />}
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1.5">
                            {ungraded_tasks > 0 ? (
                                <>
                                    <span className="inline-flex items-center rounded-full border border-rose-100 dark:border-rose-900/30 bg-rose-50 dark:bg-rose-950/20 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-450">
                                        Awaiting Review
                                    </span>
                                    <span className="text-[10px] font-semibold text-slate-400 dark:text-neutral-500">tasks pending grade</span>
                                </>
                            ) : (
                                <span className="text-[10px] font-semibold text-slate-400 dark:text-neutral-500">No pending tasks</span>
                            )}
                        </div>
                    </div>
 
                    {/* Card 4: Forum Engagement */}
                    <div className="group relative overflow-hidden rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold tracking-wider text-slate-400 dark:text-neutral-500 uppercase">Forum Engagement</p>
                                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-neutral-100">{forum_engagement}</h2>
                            </div>
                            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/20 p-3 ring-1 ring-emerald-100/50 dark:ring-emerald-950/30 transition-all duration-300 group-hover:scale-115">
                                <MessageSquare className="size-5.5 text-emerald-600 dark:text-emerald-450" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-1.5">
                            <span className="text-[10px] font-semibold text-slate-400 dark:text-neutral-500">Total comments inside your topics</span>
                        </div>
                    </div>
                </div>

                {/* 2. Analytics & Charts Section (2-Column Grid) */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Submission Rates Doughnut */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-xs">
                        <div>
                            <h3 className="text-base font-bold text-slate-800 dark:text-neutral-100">Class Submission Rates</h3>
                            <p className="mt-1 text-[11px] text-slate-400 dark:text-neutral-500">Submitted vs. Missing assignments across classes</p>
 
                            <div className="flex flex-col items-center justify-center gap-8 py-8 sm:flex-row">
                                <div className="relative size-40 shrink-0">
                                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90 transform">
                                        {/* Background Track */}
                                        <circle cx="50" cy="50" r={radius} fill="transparent" stroke="#f1f5f9" className="dark:stroke-neutral-800" strokeWidth="8" />
                                        {/* Foreground Rate */}
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r={radius}
                                            fill="transparent"
                                            stroke="#10b981"
                                            strokeWidth="8"
                                            strokeDasharray={circumference}
                                            strokeDashoffset={strokeDashoffset}
                                            strokeLinecap="round"
                                            className="transition-all duration-1000 ease-out"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-2xl font-black text-slate-800 dark:text-neutral-100">{submission_rate}%</span>
                                        <span className="mt-0.5 text-[9px] font-bold tracking-wider text-slate-400 dark:text-neutral-500 uppercase">Submitted</span>
                                    </div>
                                </div>
 
                                <div className="w-full max-w-[200px] space-y-3.5">
                                    <div className="flex items-center justify-between border-b border-slate-50 dark:border-neutral-850/40 pb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="size-2.5 rounded-full bg-emerald-500" />
                                            <span className="text-xs font-semibold text-slate-600 dark:text-neutral-350">Submitted</span>
                                        </div>
                                        <span className="text-xs font-bold text-slate-800 dark:text-neutral-200">{total_actual_submissions}</span>
                                    </div>
                                    <div className="flex items-center justify-between border-b border-slate-50 dark:border-neutral-850/40 pb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="size-2.5 rounded-full bg-slate-200 dark:bg-neutral-800" />
                                            <span className="text-xs font-semibold text-slate-600 dark:text-neutral-350">Missing</span>
                                        </div>
                                        <span className="text-xs font-bold text-slate-800 dark:text-neutral-200">
                                            {Math.max(total_expected_submissions - total_actual_submissions, 0)}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between pt-1 text-[11px] font-medium text-slate-400 dark:text-neutral-500">
                                        <span>Total Expected</span>
                                        <span>{total_expected_submissions}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Attendance Area Chart */}
                    <div className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-xs">
                        <h3 className="text-base font-bold text-slate-800 dark:text-neutral-100">Average Attendance</h3>
                        <p className="mt-1 text-[11px] text-slate-400 dark:text-neutral-500">Present rate trend across recent class dates</p>
 
                        <div className="relative mt-6 w-full overflow-hidden">
                            {attendance_trends.length === 0 ? (
                                <div className="py-12 text-center text-xs text-slate-400 dark:text-neutral-500">No attendance sessions found.</div>
                            ) : (
                                <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="h-auto w-full overflow-visible select-none">
                                    <defs>
                                        <linearGradient id="attAreaGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
                                            <stop offset="100%" stopColor="#10b981" stopOpacity="0.00" />
                                        </linearGradient>
                                    </defs>
 
                                    {/* Grid ticks */}
                                    {gridTicks.map((tick, idx) => {
                                        const y = paddingTop + chartHeight - tick * chartHeight;
                                        const label = `${tick * 100}%`;
                                        return (
                                            <g key={idx}>
                                                <line
                                                    x1={paddingLeft}
                                                    y1={y}
                                                    x2={svgWidth - paddingRight}
                                                    y2={y}
                                                    stroke="#f8fafc"
                                                    className="dark:stroke-neutral-800/40"
                                                    strokeWidth="1.5"
                                                    strokeDasharray={tick === 0 ? '0' : '4 4'}
                                                />
                                                <text x={paddingLeft - 10} y={y + 3} textAnchor="end" className="fill-slate-400 dark:fill-neutral-550 text-[9px] font-bold">
                                                    {label}
                                                </text>
                                            </g>
                                        );
                                    })}
 
                                    {/* Filled Area */}
                                    {areaPath && <path d={areaPath} fill="url(#attAreaGradient)" />}
 
                                    {/* Line Path */}
                                    {linePath && <path d={linePath} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />}
 
                                    {/* Points and Labels */}
                                    {points.map((point, idx) => (
                                        <g key={idx} className="group/dot cursor-pointer">
                                            <circle
                                                cx={point.x}
                                                cy={point.y}
                                                r="6"
                                                fill="#10b981"
                                                opacity="0"
                                                className="transition-opacity duration-200 group-hover/dot:opacity-20"
                                            />
                                            <circle cx={point.x} cy={point.y} r="3.5" fill="#ffffff" className="dark:fill-neutral-900" stroke="#10b981" strokeWidth="2" />
                                            {/* Tooltip */}
                                            <g className="pointer-events-none opacity-0 transition-opacity duration-200 group-hover/dot:opacity-100">
                                                <rect x={point.x - 24} y={point.y - 28} width="48" height="16" rx="3" fill="#1e293b" />
                                                <text x={point.x} y={point.y - 17} textAnchor="middle" className="fill-white text-[9px] font-bold">
                                                    {point.rate}%
                                                </text>
                                            </g>
                                            <text x={point.x} y={svgHeight - 12} textAnchor="middle" className="fill-slate-400 dark:fill-neutral-500 text-[9px] font-bold">
                                                {point.date}
                                            </text>
                                        </g>
                                    ))}
                                </svg>
                            )}
                        </div>
                    </div>
                </div>

                {/* 3. Daily Management Section (2-Column Grid) */}
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Today's Schedule */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-xs">
                        <div>
                            <h3 className="text-base font-bold text-slate-800 dark:text-neutral-100">Today's Schedule</h3>
                            <p className="mt-1 text-[11px] text-slate-400 dark:text-neutral-500">Your class meetings and schedules for today</p>
 
                            <div className="mt-5 space-y-4">
                                {today_schedule.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-950/40 py-10 text-center">
                                        <CheckCircle2 className="mb-2 size-8 text-emerald-500" />
                                        <p className="text-xs font-bold text-slate-700 dark:text-neutral-200">No Classes Scheduled Today</p>
                                        <p className="mt-1 max-w-[220px] text-[10px] text-slate-400 dark:text-neutral-500">
                                            Great time to grade ungraded tasks and activities!
                                        </p>
                                    </div>
                                ) : (
                                    today_schedule.map((slot, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-4 rounded-xl border border-slate-100 dark:border-neutral-800/40 p-3 transition-all hover:border-slate-200 dark:hover:border-neutral-800 hover:bg-slate-50/30 dark:hover:bg-neutral-850/20"
                                        >
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 dark:border-blue-900/30 bg-blue-50 dark:bg-blue-950/30">
                                                <Calendar className="text-blue dark:text-blue-400 size-5" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="truncate text-xs font-bold text-slate-800 dark:text-neutral-200">{slot.code}</span>
                                                    <span className="text-[10px] font-bold whitespace-nowrap text-slate-400 dark:text-neutral-500">
                                                        {formatTimeString(slot.meeting_starts_at)} - {formatTimeString(slot.meeting_ends_at)}
                                                    </span>
                                                </div>
                                                <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-neutral-400">{slot.subject_name}</p>
 
                                                {slot.meeting_url ? (
                                                    <a
                                                        href={slot.meeting_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue dark:text-blue-400 mt-2.5 inline-flex items-center gap-1 text-[10px] font-bold transition hover:text-blue-700 dark:hover:text-blue-300"
                                                    >
                                                        <span>Join Meeting</span>
                                                        <ArrowUpRight size={10} />
                                                    </a>
                                                ) : (
                                                    <span className="mt-2.5 inline-block text-[10px] font-medium text-slate-400 dark:text-neutral-550">
                                                        No meeting link set
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Recent Submissions */}
                    <div className="overflow-hidden rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-xs">
                        <h3 className="text-base font-bold text-slate-800 dark:text-neutral-100">Recent Submissions</h3>
                        <p className="mt-1 text-[11px] text-slate-400 dark:text-neutral-500">Student uploads awaiting review</p>
 
                        <div className="mt-4 overflow-x-auto">
                            {recent_submissions.length === 0 ? (
                                <div className="py-12 text-center text-xs text-slate-400 dark:text-neutral-500">No submissions uploaded recently.</div>
                            ) : (
                                <table className="min-w-full divide-y divide-slate-100 dark:divide-neutral-850/40 text-xs">
                                    <thead>
                                        <tr className="text-left text-[10px] font-bold tracking-wider text-slate-400 dark:text-neutral-550 uppercase border-b border-slate-50 dark:border-neutral-850/40">
                                            <th className="px-2 py-2.5">Student</th>
                                            <th className="px-2 py-2.5">Assignment</th>
                                            <th className="px-2 py-2.5 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 dark:divide-neutral-850/30">
                                        {recent_submissions.map((sub) => (
                                            <tr key={sub.id} className="transition-colors hover:bg-slate-50/50 dark:hover:bg-neutral-850/30">
                                                <td className="flex items-center gap-2 px-2 py-2.5">
                                                    {sub.student_avatar ? (
                                                        <img
                                                            src={sub.student_avatar}
                                                            alt={sub.student_name}
                                                            className="size-6.5 rounded-full border border-slate-100 dark:border-neutral-800 object-cover"
                                                        />
                                                    ) : (
                                                        <div className="text-blue dark:text-blue-400 flex size-6.5 items-center justify-center rounded-full border border-blue-100 dark:border-blue-900/30 bg-blue-50 dark:bg-blue-950/30 text-[9px] font-bold">
                                                            {sub.student_name.charAt(0).toUpperCase()}
                                                        </div>
                                                    )}
                                                    <div className="min-w-0">
                                                        <p className="max-w-[100px] truncate font-bold text-slate-700 dark:text-neutral-250" title={sub.student_name}>
                                                            {sub.student_name}
                                                        </p>
                                                        <p className="text-[9px] font-semibold text-slate-400 dark:text-neutral-500">{formatTimeAgo(sub.submitted_at)}</p>
                                                    </div>
                                                </td>
                                                <td className="min-w-0 px-2 py-2.5">
                                                    <p className="max-w-[140px] truncate font-bold text-slate-700 dark:text-neutral-250" title={sub.title}>
                                                        {sub.title}
                                                    </p>
                                                    <span
                                                        className={`mt-0.5 inline-block rounded-sm px-1 text-[8px] font-bold ${
                                                            sub.type === 'Quiz'
                                                                ? 'border border-purple-100 dark:border-purple-900/30 bg-purple-50 dark:bg-purple-950/20 text-purple-700 dark:text-purple-400'
                                                                : sub.type === 'Activity'
                                                                  ? 'text-blue dark:text-blue-400 border border-blue-100 dark:border-blue-900/30 bg-blue-50 dark:bg-blue-950/20'
                                                                  : 'border border-amber-100 dark:border-amber-900/30 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400'
                                                        }`}
                                                    >
                                                        {sub.type}
                                                    </span>
                                                </td>
                                                <td className="px-2 py-2.5 text-right">
                                                    <Button asChild variant="secondary" className="h-7 px-2 text-[10px] font-bold">
                                                        <Link href={sub.grade_url}>
                                                            Grade Now
                                                            <ChevronRight size={12} className="ml-0.5" />
                                                        </Link>
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
