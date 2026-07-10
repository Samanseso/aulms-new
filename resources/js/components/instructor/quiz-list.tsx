import { EmptyTableState } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { destroy } from '@/routes/quizzes';
import type { Quiz, Section } from '@/types';
import { Link, router } from '@inertiajs/react';
import { Calendar, CalendarCheck, CalendarClock, Clock, Copy, ListPlus, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useConfirmAction } from '../context/confirm-action-context';
import StatusTag from '../status-tag';
import { useSidebar } from '../ui/sidebar';
import { CopyClassworkDialog } from './copy-classwork-dialog';

interface QuizListProps {
    quizzes: Quiz[];
    sections: Section[];
    section: Section;
    assessmentType: string;
    title: string;
}

function formatDateTime(value?: string | null) {
    if (!value) return '-';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value.slice(0, 16);
    }

    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
}

function statusText(value?: string | null) {
    if (value === 'published') return 'published';
    if (value === 'closed') return 'closed';
    return 'draft';
}

export function QuizList({ quizzes, sections, section, assessmentType, title }: QuizListProps) {
    const [copyQuiz, setCopyQuiz] = useState<Quiz | null>(null);
    const [search, setSearch] = useState('');
    const [termFilter, setTermFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const { setConfirmActionContent } = useConfirmAction();
    const { open } = useSidebar();

    const baseHref = `/instructor/classes/${section.section_id}/${assessmentType}`;
    const itemLabel = title;

    const terms = useMemo(() => {
        return Array.from(new Set(quizzes.map((quiz) => quiz.term ?? 'Preliminaries')));
    }, [quizzes]);

    const filteredQuizzes = useMemo(() => {
        const needle = search.trim().toLowerCase();

        return quizzes.filter((quiz) => {
            const termName = quiz.term ?? 'Preliminaries';
            const quizStatus = statusText(quiz.status);

            const matchesSearch =
                !needle ||
                [quiz.term, quiz.quiz_no, quiz.title, quiz.status, quiz.total_points, quiz.time_limit_minutes]
                    .filter(Boolean)
                    .join(' ')
                    .toLowerCase()
                    .includes(needle);

            const matchesTerm = termFilter === 'all' || termName === termFilter;
            const matchesStatus = statusFilter === 'all' || quizStatus === statusFilter;

            return matchesSearch && matchesTerm && matchesStatus;
        });
    }, [quizzes, search, termFilter, statusFilter]);

    return (
        <div className="">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-2">
                    <Input
                        startIcon={<Search className="size-4.5" />}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={`Search ${itemLabel.toLowerCase()}...`}
                        className="w-[12rem]"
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
                            <SelectItem value="published">Published</SelectItem>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <Button asChild>
                    <Link href={`${baseHref}/create`}>
                        <Plus className="size-6" />
                        Add {itemLabel}
                    </Link>
                </Button>
            </div>

            {filteredQuizzes.length === 0 ? (
                <EmptyTableState message={`No ${itemLabel.toLowerCase()} found.`} />
            ) : (
                <div className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3', open ? 'lg:grid-cols-2' : 'lg:grid-cols-3')}>
                    {filteredQuizzes.map((quiz) => (
                        <div
                            key={quiz.quiz_id}
                            onClick={(e) => {
                                const el = e.target as HTMLElement;
                                if (el.closest('[data-stop-click]')) return;

                                router.visit(`${baseHref}/${quiz.quiz_id}`);
                            }}
                            className="flex cursor-pointer flex-col rounded-lg bg-slate-100 shadow-sm"
                        >
                            <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-2">
                                <div className="min-w-0 flex-1">
                                    <div className="mb-1 flex items-center gap-2 text-xs text-slate-400">
                                        <span>{quiz.term ?? 'Preliminaries'}</span>
                                        <span>·</span>
                                        <span>
                                            {itemLabel} #{quiz.quiz_no}
                                        </span>
                                    </div>

                                    <Link
                                        data-stop-click
                                        href={`${baseHref}/${quiz.quiz_id}`}
                                        className="hover:text-blue line-clamp-2 min-h-10 text-lg font-semibold text-slate-800 dark:text-neutral-200"
                                        title={quiz.title}
                                    >
                                        {quiz.title}
                                    </Link>
                                </div>

                                <StatusTag text={statusText(quiz.status)} />
                            </div>

                            <div className="flex flex-col gap-2 px-5 py-3 text-xs text-slate-500">
                                <div className="flex items-center gap-2">
                                    <CalendarCheck className="size-3.5 shrink-0 text-slate-400" />
                                    <span className="w-16 text-slate-400">Created</span>
                                    <span>{formatDateTime(quiz.created_at)}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Calendar className="size-3.5 shrink-0 text-slate-400" />
                                    <span className="w-16 text-slate-400">Release</span>
                                    <span>{formatDateTime(quiz.opens_at)}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <CalendarClock className="size-3.5 shrink-0 text-slate-400" />
                                    <span className="w-16 text-slate-400">Deadline</span>
                                    <span>{formatDateTime(quiz.closes_at)}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Clock className="size-3.5 shrink-0 text-slate-400" />
                                    <span className="w-16 text-slate-400">Duration</span>
                                    <span>{quiz.time_limit_minutes ? `${quiz.time_limit_minutes} mins` : '-'}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <ListPlus className="size-3.5 shrink-0 text-slate-400" />
                                    <span className="w-16 text-slate-400">Points</span>
                                    <span>{quiz.total_points ?? '-'}</span>
                                </div>
                            </div>

                            <div className="mt-auto flex items-center justify-end gap-2 border-t border-slate-300 px-5 py-3">
                                <Button
                                    data-stop-click
                                    size="icon"
                                    tooltip={`Copy ${itemLabel.toLocaleLowerCase()}`}
                                    onClick={() => setCopyQuiz(quiz)}
                                >
                                    <Copy className="size-4" />
                                </Button>

                                <Button data-stop-click size="icon" tooltip={`Edit questions`} className="bg-[#46bfd3]" asChild>
                                    <Link href={`${baseHref}/${quiz.quiz_id}/questions`}>
                                        <ListPlus className="size-4" />
                                    </Link>
                                </Button>

                                <Button
                                    data-stop-click
                                    size="icon"
                                    tooltip={`Edit ${itemLabel.toLocaleLowerCase()}`}
                                    className="bg-yellow-500"
                                    asChild
                                >
                                    <Link href={`${baseHref}/${quiz.quiz_id}/edit`}>
                                        <Pencil className="size-4" />
                                    </Link>
                                </Button>

                                <Button
                                    data-stop-click
                                    size="icon"
                                    tooltip={`Delete ${itemLabel.toLocaleLowerCase()}`}
                                    className="bg-rose-500"
                                    onClick={() =>
                                        setConfirmActionContent({
                                            url: destroy(quiz.quiz_id),
                                            action: 'Delete',
                                            message: 'Are you sure you want to delete ' + quiz.title,
                                        })
                                    }
                                >
                                    <Trash2 className="size-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {copyQuiz && (
                <CopyClassworkDialog
                    dialogTitle={`COPY ${itemLabel.toUpperCase()}`}
                    itemTitle={copyQuiz.title}
                    copyLabel={itemLabel}
                    routeName="quizzes.copy"
                    routeId={copyQuiz.quiz_id}
                    sections={sections}
                    currentSectionId={section.section_id}
                    onOpenChange={(open) => !open && setCopyQuiz(null)}
                />
            )}
        </div>
    );
}
