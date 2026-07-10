import { EmptyTableState } from '@/components/empty-table-state';
import { TablePagination } from '@/components/table-pagination';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import { cn } from '@/lib/utils';
import type { Activity, Pagination, Section } from '@/types';
import { Link } from '@inertiajs/react';
import { CalendarClock, CalendarDays, FilePenLine, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

interface StudentActivitiesPageProps {
    section: Section;
    activities: Activity[] | Pagination<Activity[]>;
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function StudentActivitiesPage({ section, activities }: StudentActivitiesPageProps) {
    const activityItems = Array.isArray(activities) ? activities : activities.data;
    const pagination = Array.isArray(activities) ? null : activities;
    const href = `/lms/classes/${section.section_id}/activity`;

    const [search, setSearch] = useState('');
    const [termFilter, setTermFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const terms = useMemo(() => {
        return Array.from(new Set(activityItems.map((a) => a.term ?? 'Preliminaries')));
    }, [activityItems]);

    const filteredActivities = useMemo(() => {
        const needle = search.trim().toLowerCase();

        return activityItems.filter((activity) => {
            const termName = activity.term ?? 'Preliminaries';
            const hasSubmission = activity.submissions && activity.submissions.length > 0;
            const submissionStatus = hasSubmission ? 'submitted' : 'pending';

            const matchesSearch =
                !needle ||
                [activity.term, activity.activity_no, activity.title, activity.max_points].filter(Boolean).join(' ').toLowerCase().includes(needle);

            const matchesTerm = termFilter === 'all' || termName === termFilter;
            const matchesStatus = statusFilter === 'all' || submissionStatus === statusFilter;

            return matchesSearch && matchesTerm && matchesStatus;
        });
    }, [activityItems, search, termFilter, statusFilter]);

    return (
        <StudentClassroomLayout section={section} title="Activities" titleHref={href}>
            <div className="p-5">
                {/* FILTER ROW */}
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Input
                        startIcon={<Search className="size-4.5 text-slate-400" />}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search activity..."
                        className="w-full sm:w-[15rem]"
                    />

                    <Select onValueChange={setTermFilter} defaultValue="all">
                        <SelectTrigger className="w-full sm:w-[10rem]">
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

                    <Select onValueChange={setStatusFilter} defaultValue="all">
                        <SelectTrigger className="w-full sm:w-[10rem]">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All status</SelectItem>
                            <SelectItem value="submitted">Submitted</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {filteredActivities.length === 0 ? (
                    <EmptyTableState message="No activities found." />
                ) : (
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                        {filteredActivities.map((activity) => {
                            const hasSubmission = activity.submissions && activity.submissions.length > 0;
                            return (
                                <Link key={activity.activity_id} href={`${href}/${activity.activity_id}`}>
                                    <article className="flex flex-col justify-between rounded-lg bg-slate-100 dark:bg-neutral-800 p-5 shadow-sm">
                                        <div>
                                            <div className="mb-3 flex items-start justify-between gap-3">
                                                <p className="text-xs text-slate-400 dark:text-neutral-500">
                                                    {activity.term ?? 'Preliminaries'} · Activity #{activity.activity_no}
                                                </p>
                                            </div>
                                            <h2 className="mt-1 line-clamp-2 min-h-10 text-lg font-semibold text-slate-800 dark:text-neutral-200">{activity.title}</h2>

                                            <div className="mt-5 space-y-2 text-xs text-slate-500 dark:text-neutral-400">
                                                <div className="flex items-center gap-2">
                                                    <CalendarDays className="size-3.5 text-slate-400 dark:text-neutral-500" />
                                                    <span className="w-16 text-slate-400 dark:text-neutral-500">Release</span>
                                                    <span>{formatDate(activity.release_at)}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <CalendarClock className="size-3.5 text-slate-400 dark:text-neutral-500" />
                                                    <span className="w-16 text-slate-400 dark:text-neutral-500">Deadline</span>
                                                    <span>{formatDate(activity.due_at)}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <FilePenLine className="size-3.5 text-slate-400 dark:text-neutral-500" />
                                                    <span className="w-16 text-slate-400 dark:text-neutral-500">Points</span>
                                                    <span>{activity.max_points ?? '-'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-5 flex justify-end">
                                            <Badge
                                                variant="secondary"
                                                className={cn(
                                                    'h-6 rounded-sm px-2 py-0 text-[10px] font-semibold text-white uppercase',
                                                    hasSubmission ? 'bg-emerald-600 hover:bg-emerald-600/90' : 'bg-yellow-600 hover:bg-yellow-600/90',
                                                )}
                                            >
                                                {hasSubmission ? 'Submitted' : 'Pending'}
                                            </Badge>
                                        </div>
                                    </article>
                                </Link>
                            );
                        })}
                    </div>
                )}

                {pagination && pagination.last_page > 1 && (
                    <div className="mt-6 flex justify-end">
                        <TablePagination data={pagination} />
                    </div>
                )}
            </div>
        </StudentClassroomLayout>
    );
}
