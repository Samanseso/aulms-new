import { EmptyTableRow } from '@/components/empty-table-state';
import { Input } from '@/components/ui/input';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Section, SectionAnalytics, Student } from '@/types';
import { AlertTriangle, BarChart3, ClipboardCheck, FilePenLine, ListChecks, Search, Users } from 'lucide-react';
import { useMemo, useState } from 'react';

interface ProgressPageProps {
    section: Section;
    students: Student[];
    counts: {
        lessons: number;
        activities: number;
        performanceTasks: number;
        quizzes: number;
    };
    analytics: SectionAnalytics;
}

function studentName(student: Student) {
    return [student.last_name, student.first_name].filter(Boolean).join(', ');
}

function ProgressPill({ value, total, color }: { value: number; total: number; color: string }) {
    const safeTotal = Math.max(1, total);
    const percent = Math.min(100, Math.round((value / safeTotal) * 100));

    return (
        <div className="relative h-5 min-w-28 overflow-hidden rounded-full bg-slate-100 dark:bg-neutral-800">
            <div className={`absolute inset-y-0 left-0 rounded-full ${color}`} style={{ width: `${percent}%` }} />
            <div className="relative flex h-full items-center justify-center text-[11px] font-semibold text-slate-700 dark:text-neutral-350">
                {value}/{total}
            </div>
        </div>
    );
}

function formatPercent(value?: number | null) {
    return value === null || value === undefined ? '-' : `${Math.round(value)}%`;
}

function formatGrade(value?: number | null) {
    return value === null || value === undefined ? '-' : value.toFixed(2);
}

function StatTile({ label, value, icon: Icon }: { label: string; value: string | number; icon: typeof Users }) {
    return (
        <div className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-neutral-400">
                <Icon className="size-4" />
                {label}
            </div>
            <p className="text-xl font-semibold text-slate-900 dark:text-neutral-100">{value}</p>
        </div>
    );
}

export default function StudentProgressPage({ section, students, counts, analytics }: ProgressPageProps) {
    const href = `/instructor/classes/${section.section_id}/student-progress`;
    const [search, setSearch] = useState('');
    const summary = analytics.summary;
    const analyticsByStudent = useMemo(() => new Map(analytics.students.map((row) => [row.student_id, row])), [analytics.students]);

    const filteredStudents = useMemo(() => {
        const query = search.toLowerCase().trim();

        if (!query) {
            return students;
        }

        return students.filter((student) => [studentName(student), student.student_number].join(' ').toLowerCase().includes(query));
    }, [search, students]);

    return (
        <InstructorClassroomLayout section={section} title="Student Progress" titleHref={href}>
            <div className="min-h-[640px] rounded-sm bg-white dark:bg-neutral-900 px-5 py-5 shadow-sm">
                <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
                    <StatTile label="Students" value={summary.students_count} icon={Users} />
                    <StatTile label="Activity" value={formatPercent(summary.activity_completion_rate)} icon={FilePenLine} />
                    <StatTile label="Quiz" value={formatPercent(summary.quiz_completion_rate)} icon={ListChecks} />
                    <StatTile label="Attendance" value={formatPercent(summary.attendance_rate)} icon={ClipboardCheck} />
                    <StatTile label="Avg. Grade" value={formatGrade(summary.average_grade)} icon={BarChart3} />
                    <StatTile label="At Risk" value={summary.at_risk_students_count} icon={AlertTriangle} />
                </div>
 
                    <Input
                        startIcon={<Search className="size-4 text-slate-400 dark:text-neutral-500" />}
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search"
                        className="w-64 rounded-full h-10 border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-slate-805 dark:text-neutral-200 placeholder-slate-400 dark:placeholder-neutral-500 shadow-none focus-within:ring-blue/15 mb-5"
                    />

                <div className="overflow-x-auto">
                    <table className="min-w-[900px] text-left text-sm">
                        <thead className="bg-white dark:bg-neutral-900 text-xs uppercase text-slate-500 dark:text-neutral-400">
                            <tr>
                                <th className="px-4 py-3">#</th>
                                <th className="px-4 py-3">ID No.</th>
                                <th className="px-4 py-3">Students</th>
                                <th className="px-4 py-3">Activity</th>
                                <th className="px-4 py-3">Quizzes</th>
                                <th className="px-4 py-3">Performance Tasks</th>
                                <th className="px-4 py-3">Attendance</th>
                                <th className="px-4 py-3">Grade</th>
                                <th className="px-4 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/40">
                            {filteredStudents.length === 0 ? (
                                <EmptyTableRow colSpan={9} message="No student progress records found." />
                            ) : (
                                filteredStudents.map((student, index) => {
                                    const progress = analyticsByStudent.get(student.student_id);

                                    return (
                                        <tr key={student.student_id}>
                                            <td className="px-4 py-3">{index + 1}</td>
                                            <td className="px-4 py-3">{student.student_number}</td>
                                            <td className="px-4 py-3 font-medium uppercase text-slate-800 dark:text-neutral-200">{studentName(student)}</td>
                                            <td className="px-4 py-3">
                                                <ProgressPill
                                                    value={progress?.activities_completed ?? 0}
                                                    total={progress?.activities_count ?? counts.activities}
                                                    color="bg-sky-300"
                                                />
                                            </td>
                                            <td className="px-4 py-3">
                                                <ProgressPill
                                                    value={progress?.quizzes_completed ?? 0}
                                                    total={progress?.quizzes_count ?? counts.quizzes}
                                                    color="bg-rose-400"
                                                />
                                            </td>
                                            <td className="px-4 py-3">
                                                <ProgressPill
                                                    value={progress?.performance_tasks_completed ?? 0}
                                                    total={progress?.performance_tasks_count ?? counts.performanceTasks}
                                                    color="bg-yellow-300"
                                                />
                                            </td>
                                            <td className="px-4 py-3">
                                                <ProgressPill
                                                    value={progress?.attendance_present ?? 0}
                                                    total={progress?.attendance_count ?? 0}
                                                    color="bg-emerald-300"
                                                />
                                            </td>
                                            <td className="px-4 py-3 font-semibold text-slate-800 dark:text-neutral-200">{formatGrade(progress?.overall_grade)}</td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`inline-flex min-w-20 justify-center rounded px-2 py-1 text-xs font-semibold ${
                                                        progress?.at_risk ? 'bg-amber-100 dark:bg-amber-950/20 text-amber-800 dark:text-amber-400' : 'bg-emerald-100 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400'
                                                    }`}
                                                >
                                                    {progress?.at_risk ? 'At risk' : 'On track'}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </InstructorClassroomLayout>
    );
}
