import { Button } from '@/components/ui/button';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { PerformanceTask, Section } from '@/types';
import { Link } from '@inertiajs/react';
import { CalendarClock, CalendarDays, ListChecks } from 'lucide-react';

interface StudentPerformanceTasksPageProps {
    section: Section;
    performanceTasks: PerformanceTask[];
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function StudentPerformanceTasksPage({ section, performanceTasks }: StudentPerformanceTasksPageProps) {
    const href = `/lms/classes/${section.section_id}/performance-tasks`;

    return (
        <StudentClassroomLayout section={section} title="Performance Tasks" titleHref={href}>
            <div className="min-h-[640px] p-5">
                {performanceTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-20 text-slate-400">
                        <p className="text-sm">No performance tasks posted yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        {performanceTasks.map((task) => (
                            <article key={task.performance_task_id} className="rounded-lg bg-slate-100 p-5 shadow-sm">
                                <p className="text-xs text-slate-400">
                                    {task.term ?? 'Preliminaries'} · Task #{task.task_no}
                                </p>
                                <h2 className="mt-1 truncate text-lg font-semibold text-slate-800">{task.title}</h2>

                                <div className="mt-5 space-y-2 text-xs text-slate-500">
                                    <div className="flex items-center gap-2">
                                        <CalendarDays className="size-3.5 text-slate-400" />
                                        <span className="w-16 text-slate-400">Release</span>
                                        <span>{formatDate(task.release_at)}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CalendarClock className="size-3.5 text-slate-400" />
                                        <span className="w-16 text-slate-400">Deadline</span>
                                        <span>{formatDate(task.due_at)}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <ListChecks className="size-3.5 text-slate-400" />
                                        <span className="w-16 text-slate-400">Points</span>
                                        <span>{task.max_points ?? '-'}</span>
                                    </div>
                                </div>

                                <div className="mt-5">
                                    <Button asChild>
                                        <Link href={`${href}/${task.performance_task_id}`}>Open Task</Link>
                                    </Button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </StudentClassroomLayout>
    );
}
