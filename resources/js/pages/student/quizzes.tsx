import { EmptyTableState } from '@/components/empty-table-state';
import { TablePagination } from '@/components/table-pagination';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import { cn } from '@/lib/utils';
import type { Pagination, Quiz, Section } from '@/types';
import { Link } from '@inertiajs/react';
import { CalendarClock, CalendarDays, Clock, ListPlus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

interface StudentQuizzesPageProps {
    section: Section;
    quizzes: (Quiz & { questions_count?: number })[] | Pagination<(Quiz & { questions_count?: number })[]>;
    assessmentType: string;
    title: string;
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function StudentQuizzesPage({ section, quizzes, assessmentType, title }: StudentQuizzesPageProps) {
    const quizItems = Array.isArray(quizzes) ? quizzes : quizzes.data;
    const pagination = Array.isArray(quizzes) ? null : quizzes;
    const href = `/lms/classes/${section.section_id}/${assessmentType}`;

    const [search, setSearch] = useState('');
    const [termFilter, setTermFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const terms = useMemo(() => {
        return Array.from(new Set(quizItems.map((q) => q.term ?? 'Preliminaries')));
    }, [quizItems]);

    const filteredQuizzes = useMemo(() => {
        const needle = search.trim().toLowerCase();

        return quizItems.filter((quiz) => {
            const termName = quiz.term ?? 'Preliminaries';
            const hasCompleted = quiz.responses && quiz.responses.some((r) => r.score !== null);
            const quizStatus = hasCompleted ? 'completed' : 'pending';

            const matchesSearch =
                !needle || [quiz.term, quiz.quiz_no, quiz.title, quiz.total_points].filter(Boolean).join(' ').toLowerCase().includes(needle);

            const matchesTerm = termFilter === 'all' || termName === termFilter;
            const matchesStatus = statusFilter === 'all' || quizStatus === statusFilter;

            return matchesSearch && matchesTerm && matchesStatus;
        });
    }, [quizItems, search, termFilter, statusFilter]);

    return (
        <StudentClassroomLayout section={section} title={title} titleHref={href}>
            <div className="p-5">
                {/* FILTER ROW */}
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Input
                        startIcon={<Search className="size-4.5 text-slate-400" />}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={`Search ${title.toLowerCase()}...`}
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
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {filteredQuizzes.length === 0 ? (
                    <EmptyTableState message={`No ${title.toLowerCase()} found.`} />
                ) : (
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                        {filteredQuizzes.map((quiz) => {
                            const hasCompleted = quiz.responses && quiz.responses.some((r) => r.score !== null);
                            return (
                                <Link key={quiz.quiz_id} href={`${href}/${quiz.quiz_id}`}>
                                    <article className="flex flex-col justify-between rounded-lg bg-slate-100 dark:bg-neutral-800 p-5 shadow-sm">
                                        <div>
                                            <div className="mb-3 flex items-start justify-between gap-3">
                                                <p className="text-xs text-slate-400 dark:text-neutral-500">
                                                    {quiz.term ?? 'Preliminaries'} · {title} #{quiz.quiz_no}
                                                </p>
                                            </div>
                                            <h2 className="mt-1 line-clamp-2 min-h-10 text-lg font-semibold text-slate-800 dark:text-neutral-200">{quiz.title}</h2>

                                            <div className="mt-5 space-y-2 text-xs text-slate-500 dark:text-neutral-400">
                                                <div className="flex items-center gap-2">
                                                    <CalendarDays className="size-3.5 text-slate-400 dark:text-neutral-500" />
                                                    <span className="w-20 text-slate-400 dark:text-neutral-500">Release</span>
                                                    <span>{formatDate(quiz.opens_at)}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <CalendarClock className="size-3.5 text-slate-400 dark:text-neutral-500" />
                                                    <span className="w-20 text-slate-400 dark:text-neutral-500">Deadline</span>
                                                    <span>{formatDate(quiz.closes_at)}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="size-3.5 text-slate-400 dark:text-neutral-500" />
                                                    <span className="w-20 text-slate-400 dark:text-neutral-500">Time Limit</span>
                                                    <span>{quiz.time_limit_minutes ? `${quiz.time_limit_minutes} mins` : '-'}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <ListPlus className="size-3.5 text-slate-400 dark:text-neutral-500" />
                                                    <span className="w-20 text-slate-400 dark:text-neutral-500">Questions</span>
                                                    <span>{quiz.questions_count ?? quiz.questions?.length ?? 0}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-5 flex justify-end">
                                            <Badge
                                                variant="secondary"
                                                className={cn(
                                                    'h-6 rounded-sm px-2 py-0 text-[10px] font-semibold text-white uppercase',
                                                    hasCompleted ? 'bg-emerald-600 hover:bg-emerald-600/90' : 'bg-yellow-600 hover:bg-yellow-600/90',
                                                )}
                                            >
                                                {hasCompleted ? 'Completed' : 'Pending'}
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
