import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { PerformanceTask, Section } from '@/types';
import { Link, router } from '@inertiajs/react';
import { Calendar, CalendarCheck, CalendarClock, Copy, Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CopyPerformanceTaskDialog } from './copy-performance-task-dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import StatusTag from '../status-tag';
import { useConfirmAction } from '../context/confirm-action-context';
import { destroy } from '@/routes/performance-tasks';

interface PerformanceTaskListProps {
    performanceTasks: PerformanceTask[];
    sections: Section[];
    section: Section;
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value.slice(0, 10);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}



export function PerformanceTaskList({ performanceTasks, sections, section }: PerformanceTaskListProps) {
    const [copyPerformanceTask, setCopyPerformanceTask] = useState<PerformanceTask | null>(null);
    const [search, setSearch] = useState('');
    const [termFilter, setTermFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const { confirmActionContentCreateModal } = useConfirmAction();

    const baseHref = `/instructor/classes/${section.section_id}/performance-tasks`;

    const terms = useMemo(() => {
        return Array.from(new Set(performanceTasks.map((task) => task.term ?? 'Preliminaries')));
    }, [performanceTasks]);

    const filteredTasks = useMemo(() => {
        const needle = search.trim().toLowerCase();

        return performanceTasks.filter((task) => {
            const termName = task.term ?? 'Preliminaries';
            const statusName = task.status ?? 'draft';

            const matchesSearch =
                !needle ||
                [task.term, task.task_no, task.title, task.status, task.max_points]
                    .filter(Boolean)
                    .join(' ')
                    .toLowerCase()
                    .includes(needle);

            const matchesTerm = termFilter === 'all' || termName === termFilter;
            const matchesStatus = statusFilter === 'all' || statusName === statusFilter;

            return matchesSearch && matchesTerm && matchesStatus;
        });
    }, [performanceTasks, search, termFilter, statusFilter]);


    return (
        <div className="relative min-h-[640px] p-5 pb-24">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className='flex gap-2'>
                    <Input
                        startIcon={<Search className='size-4.5' />}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search task..."
                        className='w-[12rem]'
                    />
                    <Select onValueChange={setTermFilter}>
                        <SelectTrigger className="w-[10rem]">
                            <SelectValue placeholder="Select term" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">All terms</SelectItem>
                            {terms.map((term) => (
                                <SelectItem key={term} value={term}>
                                    {term}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Select onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[10rem]">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">All status</SelectItem>
                            <SelectItem value="published">Active</SelectItem>
                            <SelectItem value="draft">Draft</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <Button asChild>
                    <Link
                        href={`${baseHref}/create`}
                        aria-label="Add performance task"
                    >
                        <Plus className="size-6" />
                        Add Performance Task
                    </Link>


                </Button>
            </div>

            {filteredTasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-20 text-slate-400">
                    <p className="text-sm">No performance tasks found.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredTasks.map((task) => (
                        <div
                            onClick={(e) => {
                                const el = e.target as HTMLElement;

                                if (el.closest("[data-stop-click]")) return;

                                router.visit(`${baseHref}/${task.performance_task_id}`);
                            }}
                            key={task.performance_task_id}
                            className="flex flex-col rounded-lg  bg-slate-100 shadow-sm cursor-pointer"
                        >
                            <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-2">
                                <div className="min-w-0 flex-1 ">
                                    <div className="mb-1 flex items-center gap-2 text-xs text-slate-400">
                                        <span>{task.term ?? 'Preliminaries'}</span>
                                        <span>·</span>
                                        <span>Task #{task.task_no}</span>
                                    </div>

                                    <Link
                                        href={`${baseHref}/${task.performance_task_id}`}
                                        className="block truncate font-semibold text-slate-800 hover:text-blue"
                                        title={task.title}
                                    >
                                        {task.title}
                                    </Link>
                                </div>

                                <StatusTag text={task.status} />

                            </div>

                            <div className="flex flex-col gap-2 px-5 py-6 text-xs text-slate-500">
                                <div className="flex items-center gap-2">
                                    <CalendarCheck className="size-3.5 shrink-0 text-slate-400" />
                                    <span className="text-slate-400 w-14">Created</span>
                                    <span>{formatDate(task.created_at)}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Calendar className="size-3.5 shrink-0 text-slate-400" />
                                    <span className="text-slate-400 w-14">Release</span>
                                    <span>{formatDate(task.release_at)}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <CalendarClock className="size-3.5 shrink-0 text-slate-400" />
                                    <span className="text-slate-400 w-14">Deadline</span>
                                    <span>{formatDate(task.due_at)}</span>
                                </div>
                            </div>

                            <div className="mt-auto flex items-center justify-end gap-2 border-t border-slate-300    px-5 py-3">
                                <Button
                                    data-stop-click
                                    size="icon"
                                    className='rounded-full'
                                    onClick={() => setCopyPerformanceTask(task)}
                                >
                                    <Copy className="size-4" />
                                </Button>

                                <Button
                                    data-stop-click
                                    size="icon"
                                    className='rounded-full bg-yellow-500'
                                >
                                    <Link
                                        href={`${baseHref}/${task.performance_task_id}/edit`}
                                    >
                                        <Pencil className="size-4" />
                                    </Link>
                                </Button>

                                <Button
                                    data-stop-click
                                    size="icon"
                                    className='rounded-full bg-rose-500'
                                    onClick={() => confirmActionContentCreateModal({
                                        url: destroy(task.performance_task_id),
                                        message: "Are you sure you want to delete",
                                        action: "Delete",
                                    })}
                                >
                                    <Trash2 className="size-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {copyPerformanceTask && (
                <CopyPerformanceTaskDialog
                    performanceTask={copyPerformanceTask}
                    sections={sections}
                    currentSectionId={section.section_id}
                    onOpenChange={(open) => !open && setCopyPerformanceTask(null)}
                />
            )}
        </div>
    );
}