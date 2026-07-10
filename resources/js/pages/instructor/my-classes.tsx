import { EmptyTableState } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, Section } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { AlertTriangle, ArrowRight, BookOpenCheck, CalendarClock, ClipboardCheck, ListChecks, TrendingUp, Users } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'My Classes', href: '/my-classes' }];

type DashboardTotals = {
    subjects: number;
    sections: number;
    students: number;
    activities: number;
    assessments: number;
    attendance_sessions: number;
    attendance_rate: number | null;
    sections_needing_attendance: number;
};

type DashboardSection = {
    section_id: number;
    code: string;
    course_code?: string | null;
    students_count: number;
    lessons_count: number;
    activities_count: number;
    performance_tasks_count: number;
    quizzes_count: number;
    attendance_sessions_count: number;
    attendance_rate: number | null;
    last_attendance_at?: string | null;
    needs_attendance: boolean;
};

type DashboardSubject = {
    subject_id?: number | null;
    subject_code?: string | null;
    subject_name: string;
    sections_count: number;
    students_count: number;
    lessons_count: number;
    activities_count: number;
    performance_tasks_count: number;
    quizzes_count: number;
    attendance_sessions_count: number;
    attendance_rate: number | null;
    sections_needing_attendance: number;
    sections: DashboardSection[];
};

type InstructorDashboard = {
    totals: DashboardTotals;
    subjects: DashboardSubject[];
};

interface InstructorMyClassesPageProps {
    sections: Section[];
    dashboard?: InstructorDashboard;
}

function emptyDashboard(sections: Section[]): InstructorDashboard {
    return {
        totals: {
            subjects: 0,
            sections: sections.length,
            students: sections.reduce((total, section) => total + (section.enrollments?.length ?? 0), 0),
            activities: 0,
            assessments: 0,
            attendance_sessions: 0,
            attendance_rate: null,
            sections_needing_attendance: sections.length,
        },
        subjects: [],
    };
}

function formatPercent(value?: number | null) {
    return value === null || value === undefined ? '-' : `${value}%`;
}

function formatDate(value?: string | null) {
    if (!value) {
        return 'No record yet';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value.slice(0, 10);
    }

    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
    });
}

function StatCard({ label, value, icon: Icon, tone }: { label: string; value: string | number; icon: typeof Users; tone: string }) {
    return (
        <div className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 shadow-sm">
            <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-400 dark:text-neutral-500 uppercase">{label}</p>
                <span className={`flex size-9 items-center justify-center rounded-md ${tone}`}>
                    <Icon className="size-4" />
                </span>
            </div>
            <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-neutral-100">{value}</p>
        </div>
    );
}

function SubjectMetric({ label, value }: { label: string; value: string | number }) {
    return (
        <div className="rounded-md bg-slate-50 dark:bg-neutral-950 px-3 py-2">
            <p className="text-[11px] text-slate-400 dark:text-neutral-500 uppercase">{label}</p>
            <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-neutral-200">{value}</p>
        </div>
    );
}

export default function InstructorMyClassesPage({ sections, dashboard }: InstructorMyClassesPageProps) {
    const resolvedDashboard = dashboard ?? emptyDashboard(sections);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Classes" />

            <div className="min-h-[calc(100vh-112px)] bg-slate-50 dark:bg-neutral-950 p-5 pb-24">
                <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-xs font-medium text-slate-400 dark:text-neutral-500 uppercase">Instructor Dashboard</p>
                        <h1 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-neutral-100">Subjects</h1>
                    </div>

                    <div className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-2 text-xs text-slate-500 dark:text-neutral-400">
                        {resolvedDashboard.totals.sections_needing_attendance} section(s) need attendance update
                    </div>
                </div>

                <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
                    <StatCard label="Subjects" value={resolvedDashboard.totals.subjects} icon={BookOpenCheck} tone="bg-blue-50 dark:bg-blue-950/30 text-blue dark:text-blue-400" />
                    <StatCard label="Sections" value={resolvedDashboard.totals.sections} icon={ListChecks} tone="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400" />
                    <StatCard label="Students" value={resolvedDashboard.totals.students} icon={Users} tone="bg-violet-50 dark:bg-violet-950/20 text-violet-700 dark:text-violet-400" />
                    <StatCard
                        label="Activities"
                        value={resolvedDashboard.totals.activities}
                        icon={ClipboardCheck}
                        tone="bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400"
                    />
                    <StatCard label="Assessments" value={resolvedDashboard.totals.assessments} icon={TrendingUp} tone="bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400" />
                    <StatCard
                        label="Attendance"
                        value={formatPercent(resolvedDashboard.totals.attendance_rate)}
                        icon={CalendarClock}
                        tone="bg-cyan-50 dark:bg-cyan-950/20 text-cyan-700 dark:text-cyan-400"
                    />
                </div>

                {resolvedDashboard.subjects.length === 0 ? (
                    <EmptyTableState message="No subjects assigned yet." />
                ) : (
                    <div className="grid gap-4 xl:grid-cols-2">
                        {resolvedDashboard.subjects.map((subject) => {
                            const firstSection = subject.sections[0];
                            const assessmentCount = subject.performance_tasks_count + subject.quizzes_count;

                            return (
                                <article
                                    key={subject.subject_id ?? subject.subject_name}
                                    className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm"
                                >
                                    <div className="flex flex-col gap-3 border-b border-slate-200 dark:border-neutral-800 px-5 py-4 md:flex-row md:items-start md:justify-between">
                                        <div className="min-w-0">
                                            <p className="text-blue dark:text-blue-400 text-xs font-semibold uppercase">{subject.subject_code ?? 'Subject'}</p>
                                            <h2 className="mt-1 truncate text-lg font-semibold text-slate-900 dark:text-neutral-100">{subject.subject_name}</h2>
                                            <p className="mt-1 text-xs text-slate-400 dark:text-neutral-500">
                                                {subject.sections_count} section(s) · {subject.students_count} student(s)
                                            </p>
                                        </div>

                                        {firstSection && (
                                            <Button asChild size="sm">
                                                <Link href={`/instructor/classes/${firstSection.section_id}/lessons`}>
                                                    Open Workspace
                                                    <ArrowRight className="size-4" />
                                                </Link>
                                            </Button>
                                        )}
                                    </div>

                                    <div className="grid gap-2 px-5 py-4 sm:grid-cols-4">
                                        <SubjectMetric label="Lessons" value={subject.lessons_count} />
                                        <SubjectMetric label="Activity" value={subject.activities_count} />
                                        <SubjectMetric label="Assessments" value={assessmentCount} />
                                        <SubjectMetric label="Attendance" value={formatPercent(subject.attendance_rate)} />
                                    </div>

                                    {subject.sections_needing_attendance > 0 && (
                                        <div className="mx-5 mb-4 flex items-center gap-2 rounded-md border border-amber-200 dark:border-amber-900/40 bg-amber-50 dark:bg-amber-950/20 px-3 py-2 text-xs text-amber-800 dark:text-amber-400">
                                            <AlertTriangle className="size-4" />
                                            <span>{subject.sections_needing_attendance} section(s) have no attendance in the last 7 days.</span>
                                        </div>
                                    )}

                                    <div className="border-t border-slate-200 dark:border-neutral-800">
                                        <table className="w-full text-left text-xs">
                                            <thead className="bg-slate-50 dark:bg-neutral-950 text-slate-500 dark:text-neutral-450 uppercase">
                                                <tr>
                                                    <th className="px-5 py-3">Section</th>
                                                    <th className="px-3 py-3">Students</th>
                                                    <th className="px-3 py-3">Attendance</th>
                                                    <th className="px-3 py-3">Last Record</th>
                                                    <th className="px-5 py-3 text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/40">
                                                {subject.sections.map((section) => (
                                                    <tr key={section.section_id} className="hover:bg-slate-50 dark:hover:bg-neutral-850/40">
                                                        <td className="px-5 py-3">
                                                            <p className="font-semibold text-slate-800 dark:text-neutral-200">{section.code}</p>
                                                            <p className="mt-0.5 text-slate-400 dark:text-neutral-500">{section.course_code ?? '-'}</p>
                                                        </td>
                                                        <td className="px-3 py-3">{section.students_count}</td>
                                                        <td className="px-3 py-3">{formatPercent(section.attendance_rate)}</td>
                                                        <td className="px-3 py-3">
                                                            <span className={section.needs_attendance ? 'text-amber-700 dark:text-amber-400 font-semibold' : 'text-slate-500 dark:text-neutral-450'}>
                                                                {formatDate(section.last_attendance_at)}
                                                            </span>
                                                        </td>
                                                        <td className="px-5 py-3">
                                                            <div className="flex justify-end gap-2">
                                                                <Button asChild variant="secondary" size="sm">
                                                                    <Link href={`/instructor/classes/${section.section_id}/attendance`}>
                                                                        Attendance
                                                                    </Link>
                                                                </Button>
                                                                <Button asChild size="sm">
                                                                    <Link href={`/instructor/classes/${section.section_id}/lessons`}>Open</Link>
                                                                </Button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
