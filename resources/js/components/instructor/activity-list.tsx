import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import StatusTag from '@/components/status-tag';
import { CopyClassworkDialog } from './copy-classwork-dialog';

import type { Activity, Section } from '@/types';

import { Link, router } from '@inertiajs/react';

import {
    Calendar,
    CalendarCheck,
    CalendarClock,
    Copy,
    Pencil,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';

import { useMemo, useState } from 'react';
import { useConfirmAction } from '../context/confirm-action-context';
import { destroy } from '@/routes/activities';

interface ActivityListProps {
    activities: Activity[];
    sections: Section[];
    section: Section;
}

function formatDate(value?: string | null) {
    if (!value) {
        return '-';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value.slice(0, 10);
    }

    return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
}

function statusLabel(value?: string | null) {
    return value === 'published' ? 'Active' : value ? value.charAt(0).toUpperCase() + value.slice(1) : 'Draft';
}

export function ActivityList({ activities, sections, section }: ActivityListProps) {
    const [copyActivity, setCopyActivity] = useState<Activity | null>(null);
    const [search, setSearch] = useState('');
    const [termFilter, setTermFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const baseHref = `/instructor/classes/${section.section_id}/written-works`;

    const { setConfirmActionContent } = useConfirmAction();

    const terms = useMemo(() => {
        return Array.from(new Set(activities.map((a) => a.term ?? 'Preliminaries')));
    }, [activities]);

    const filteredActivities = useMemo(() => {
        const needle = search.trim().toLowerCase();

        return activities.filter((activity) => {
            const termName = activity.term ?? 'Preliminaries';
            const statusName = activity.status ?? 'draft';

            const matchesSearch =
                !needle ||
                [activity.term, activity.activity_no, activity.title, activity.status, activity.max_points]
                    .filter(Boolean)
                    .join(' ')
                    .toLowerCase()
                    .includes(needle);

            const matchesTerm = termFilter === 'all' || termName === termFilter;
            const matchesStatus = statusFilter === 'all' || statusName === statusFilter;

            return matchesSearch && matchesTerm && matchesStatus;
        });
    }, [activities, search, termFilter, statusFilter]);

    return (
        <div className="relative min-h-[640px] p-5 pb-24">

            {/* ── HEADER (same as PerformanceTaskList) ── */}
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex gap-2">
                    <Input
                        startIcon={<Search className="size-4.5" />}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search activity..."
                        className="w-[12rem]"
                    />

                    <Select onValueChange={setTermFilter}>
                        <SelectTrigger className="w-[10rem]">
                            <SelectValue placeholder="Select term" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All terms</SelectItem>
                            {terms.map((term) => (
                                <SelectItem key={term} value={term}>{term}</SelectItem>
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
                    <Link href={`${baseHref}/create`}>
                        <Plus className="size-6" />
                        Add Activity
                    </Link>
                </Button>
            </div>

            {/* ── EMPTY STATE ── */}
            {filteredActivities.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-20 text-slate-400">
                    <p className="text-sm">No activities found.</p>
                </div>
            ) : (

                /* ── GRID (same as PerformanceTaskList) ── */
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredActivities.map((activity) => (
                        <div
                            key={activity.activity_id}
                            onClick={(e) => {
                                const el = e.target as HTMLElement;
                                if (el.closest("[data-stop-click]")) return;
                                router.visit(`${baseHref}/${activity.activity_id}`);
                            }}
                            className="flex cursor-pointer flex-col rounded-lg bg-slate-100 shadow-sm"
                        >
                            {/* HEADER */}
                            <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-2">
                                <div className="min-w-0 flex-1">
                                    <div className="mb-1 flex items-center gap-2 text-xs text-slate-400">
                                        <span>{activity.term ?? 'Preliminaries'}</span>
                                        <span>·</span>
                                        <span>Activity #{activity.activity_no}</span>
                                    </div>

                                    <Link
                                        href={`${baseHref}/${activity.activity_id}`}
                                        className="block truncate font-semibold text-slate-800 hover:text-blue"
                                    >
                                        {activity.title}
                                    </Link>
                                </div>

                                <StatusTag text={activity.status} />
                            </div>

                            {/* BODY */}
                            <div className="flex flex-col gap-2 px-5 py-6 text-xs text-slate-500">
                                <div className="flex items-center gap-2">
                                    <CalendarCheck className="size-3.5 text-slate-400" />
                                    <span className="w-14 text-slate-400">Created</span>
                                    <span>{formatDate(activity.created_at)}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Calendar className="size-3.5 text-slate-400" />
                                    <span className="w-14 text-slate-400">Release</span>
                                    <span>{formatDate(activity.release_at)}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <CalendarClock className="size-3.5 text-slate-400" />
                                    <span className="w-14 text-slate-400">Deadline</span>
                                    <span>{formatDate(activity.due_at)}</span>
                                </div>
                            </div>

                            {/* ACTIONS */}
                            <div className="mt-auto flex items-center justify-end gap-2 border-t border-slate-300 px-5 py-3">
                                <Button
                                    data-stop-click
                                    size="icon"
                                    onClick={() => setCopyActivity(activity)}
                                >
                                    <Copy className="size-4" />
                                </Button>

                                <Button
                                    data-stop-click
                                    size="icon"
                                    className="bg-yellow-500"
                                >
                                    <Link href={`${baseHref}/${activity.activity_id}/edit`}>
                                        <Pencil className="size-4" />
                                    </Link>
                                </Button>

                                <Button
                                    data-stop-click
                                    size="icon"
                                    className="bg-rose-500"
                                    onClick={() => {
                                        setConfirmActionContent({
                                            url: destroy(activity.activity_id),
                                            message: "Are you sure you want to delete " + activity.title,
                                            action: "Delete",
                                        })
                                    }}
                                >
                                    <Trash2 className="size-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* COPY DIALOG */}
            {copyActivity && (
                <CopyClassworkDialog
                    dialogTitle="COPY ACTIVITY"
                    itemTitle={copyActivity.title}
                    copyLabel="Activity"
                    routeName="activities.copy"
                    routeId={copyActivity.activity_id}
                    sections={sections}
                    currentSectionId={section.section_id}
                    onOpenChange={(open) => !open && setCopyActivity(null)}
                />
            )}
        </div>
    );
}