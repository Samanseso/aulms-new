import { EmptyTableState } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Quiz, QuizAnalytics, QuizQuestion, QuizResponse, Section, Student } from '@/types';
import { router } from '@inertiajs/react';
import { AlertTriangle, Calendar, CheckCircle2, Clock, Clock3, Eye, FileDown, ListChecks, Search, Target, Users, X } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';

interface QuizDetailPageProps {
    section: Section;
    quiz: Quiz;
    students: Student[];
    responses: QuizResponse[];
    assessmentType: string;
    title: string;
    analytics: QuizAnalytics;
}

const AVATAR_COLORS: { bg: string; text: string }[] = [
    { bg: 'bg-blue-100 dark:bg-blue-950/40', text: 'text-blue-600 dark:text-blue-400' },
    { bg: 'bg-emerald-100 dark:bg-emerald-950/40', text: 'text-emerald-600 dark:text-emerald-400' },
    { bg: 'bg-violet-100 dark:bg-violet-950/40', text: 'text-violet-600 dark:text-violet-400' },
    { bg: 'bg-amber-100 dark:bg-amber-950/40', text: 'text-amber-600 dark:text-amber-400' },
    { bg: 'bg-rose-100 dark:bg-rose-950/40', text: 'text-rose-600 dark:text-rose-400' },
    { bg: 'bg-cyan-100 dark:bg-cyan-950/40', text: 'text-cyan-600 dark:text-cyan-400' },
    { bg: 'bg-orange-100 dark:bg-orange-950/40', text: 'text-orange-600 dark:text-orange-400' },
    { bg: 'bg-teal-100 dark:bg-teal-950/40', text: 'text-teal-600 dark:text-teal-400' },
];

function getAvatarColor(index: number) {
    return AVATAR_COLORS[index % AVATAR_COLORS.length];
}

function getInitials(student: Student) {
    const first = student.first_name?.[0] ?? '';
    const last = student.last_name?.[0] ?? '';
    return (first + last).toUpperCase() || '?';
}

function studentName(student: Student) {
    return [student.last_name, student.first_name, student.middle_name].filter(Boolean).join(', ');
}

function formatDate(value?: string | null) {
    if (!value) return null;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return { date: value, time: '' };
    return {
        date: date.toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        time: date.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
}

function formatNumber(value?: string | number | null) {
    if (value === null || value === undefined || value === '') return '-';
    const numberValue = Number(value);
    if (Number.isNaN(numberValue)) {
        return String(value);
    }
    return numberValue.toLocaleString(undefined, {
        maximumFractionDigits: 2,
    });
}

function formatPercent(value?: number | null) {
    return value === null || value === undefined ? '-' : `${Math.round(value)}%`;
}

function responseId(response: QuizResponse) {
    return response.id ?? response.response_id;
}

function responseMeta(response: QuizResponse): Record<string, unknown> {
    return response.meta ?? {};
}

function responseAnswers(response: QuizResponse): Record<string, unknown> {
    const answers = responseMeta(response).answers;
    return answers && typeof answers === 'object' && !Array.isArray(answers) ? (answers as Record<string, unknown>) : {};
}

function answerValue(question: QuizQuestion, answers: Record<string, unknown>) {
    return answers[String(question.quiz_question_id)] ?? answers[String(question.question_id)] ?? '';
}

function formatAnswer(value: unknown) {
    if (Array.isArray(value)) return value.filter(Boolean).join(', ') || '-';
    if (value === null || value === undefined || value === '') return '-';
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
}

type SubmissionStatus = 'taken' | 'needs_review' | 'submitted' | 'pending';

function StatusBadge({ status }: { status: SubmissionStatus }) {
    if (status === 'taken')
        return (
            <span className="flex w-fit items-center gap-1 rounded-md border border-green-200 bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700 dark:border-emerald-900/30 dark:bg-emerald-950/20 dark:text-emerald-400">
                <CheckCircle2 className="size-3" />
                Taken
            </span>
        );
    if (status === 'needs_review')
        return (
            <span className="flex w-fit items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-600 dark:border-amber-900/30 dark:bg-amber-950/20 dark:text-amber-400">
                <AlertTriangle className="size-3" />
                Needs Review
            </span>
        );
    if (status === 'submitted')
        return (
            <span className="flex w-fit items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600 dark:border-blue-900/30 dark:bg-blue-950/20 dark:text-blue-400">
                <Clock3 className="size-3" />
                Submitted
            </span>
        );
    return (
        <span className="flex w-fit items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-400 dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-500">
            <div className="size-3 rounded-full border border-slate-300 dark:border-neutral-700" />
            Pending
        </span>
    );
}

function RowBorderAccent({ status }: { status: SubmissionStatus }) {
    if (status === 'needs_review') return <div className="absolute top-0 left-0 h-full w-1 rounded-l bg-amber-400" />;
    if (status === 'submitted') return <div className="absolute top-0 left-0 h-full w-1 rounded-l bg-blue-500" />;
    return null;
}

function ResponseReview({ quiz, response }: { quiz: Quiz; response: QuizResponse }) {
    const questions = quiz.questions ?? [];
    const meta = responseMeta(response);
    const answers = responseAnswers(response);
    const existingScores = (meta.manual_scores && typeof meta.manual_scores === 'object' ? meta.manual_scores : {}) as Record<
        string,
        string | number
    >;
    const [manualScores, setManualScores] = useState<Record<string, string | number>>(existingScores);
    const [manualFeedback, setManualFeedback] = useState(String(meta.manual_feedback ?? ''));
    const id = responseId(response);

    function saveManualGrade(event: React.FormEvent) {
        event.preventDefault();
        if (!id) return;
        router.post(
            `/quiz-responses/${id}/grade`,
            {
                manual_scores: manualScores,
                manual_feedback: manualFeedback,
            },
            {
                preserveScroll: true,
            },
        );
    }

    return (
        <form
            onSubmit={saveManualGrade}
            className="mx-4 my-2 rounded-md border border-slate-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
        >
            <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-neutral-200">Submitted Answers</p>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">
                        Objective score: {formatNumber(meta.objective_score as string | number | null)} / {formatNumber(quiz.total_points)}
                    </p>
                </div>
                <Button
                    type="submit"
                    size="sm"
                    className="h-8 bg-blue-900 text-xs text-white hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                    Save Manual Grade
                </Button>
            </div>

            <div className="space-y-3">
                {questions.map((question, index) => {
                    const isEssay = question.question_type === 'essay' || question.type === 'essay';
                    const key = String(question.quiz_question_id ?? question.question_id);

                    return (
                        <div key={key} className="rounded bg-slate-50 p-3 text-sm dark:bg-neutral-950">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                <div className="min-w-0">
                                    <p className="font-medium text-slate-800 dark:text-neutral-200">
                                        {index + 1}. {question.question_text}
                                    </p>
                                    <p className="mt-2 whitespace-pre-wrap text-slate-600 dark:text-neutral-300">
                                        {formatAnswer(answerValue(question, answers))}
                                    </p>
                                    {!isEssay && question.answer_key?.length ? (
                                        <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-400">
                                            Answer key: {question.answer_key.join(', ')}
                                        </p>
                                    ) : null}
                                </div>
                                <div className="shrink-0 text-xs text-slate-500 dark:text-neutral-500">{formatNumber(question.points)} pts</div>
                            </div>

                            {isEssay && (
                                <label className="mt-3 block text-xs text-slate-500 dark:text-neutral-400">
                                    Essay score
                                    <Input
                                        type="number"
                                        min="0"
                                        max={Number(question.points)}
                                        step="0.01"
                                        value={manualScores[key] ?? ''}
                                        onChange={(event) => setManualScores((current) => ({ ...current, [key]: event.target.value }))}
                                        className="focus-within:ring-blue/50 mt-1 h-9 w-32 border-slate-200 bg-white text-slate-800 shadow-none dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
                                    />
                                </label>
                            )}
                        </div>
                    );
                })}
            </div>

            <label className="mt-4 block text-xs text-slate-500 dark:text-neutral-400">
                Feedback
                <textarea
                    value={manualFeedback}
                    onChange={(event) => setManualFeedback(event.target.value)}
                    className="mt-1 min-h-20 w-full rounded border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:placeholder-neutral-600"
                    placeholder="Optional feedback for this attempt"
                />
            </label>
        </form>
    );
}

export default function QuizDetailPage({ section, quiz, students, responses, assessmentType, title, analytics }: QuizDetailPageProps) {
    const quizzesHref = `/instructor/classes/${section.section_id}/${assessmentType}`;
    const questionsHref = `${quizzesHref}/${quiz.quiz_id}/questions`;
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [sortOrder, setSortOrder] = useState('name');
    const [expandedResponseId, setExpandedResponseId] = useState<number | undefined>(undefined);

    const responseMap = useMemo(() => new Map(responses.map((response) => [response.user_id, response])), [responses]);
    const totalPoints = Number(quiz.total_points ?? 0);

    const filteredStudents = useMemo(() => {
        let list = students.map((student, originalIndex) => ({ student, originalIndex }));

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            list = list.filter(
                ({ student }) =>
                    studentName(student).toLowerCase().includes(q) ||
                    student.student_number?.toLowerCase().includes(q) ||
                    student.email?.toLowerCase().includes(q),
            );
        }

        if (statusFilter !== 'all') {
            list = list.filter(({ student }) => {
                const response = responseMap.get(student.user_id);
                const needsReview = Boolean(response ? responseMeta(response).manual_review_required : false);
                const hasScore = response?.score !== null && response?.score !== undefined && response?.score !== '';
                const status = response ? (needsReview ? 'needs_review' : hasScore ? 'taken' : 'submitted') : 'pending';
                return status === statusFilter;
            });
        }

        if (sortOrder === 'name') {
            list.sort((a, b) => studentName(a.student).localeCompare(studentName(b.student)));
        } else if (sortOrder === 'score') {
            list.sort((a, b) => {
                const ra = responseMap.get(a.student.user_id);
                const rb = responseMap.get(b.student.user_id);
                const sa = ra?.score !== null && ra?.score !== undefined ? parseFloat(String(ra.score)) : -1;
                const sb = rb?.score !== null && rb?.score !== undefined ? parseFloat(String(rb.score)) : -1;
                return sb - sa;
            });
        }

        return list;
    }, [students, searchQuery, statusFilter, sortOrder, responseMap]);

    const releaseFormatted = formatDate(quiz.opens_at);
    const deadlineFormatted = formatDate(quiz.closes_at);

    return (
        <InstructorClassroomLayout section={section} title={title} titleHref={quizzesHref} actionTitle="Scores">
            <div className="flex flex-col bg-white dark:bg-neutral-900">
                {/* Header */}
                <div className="flex justify-between">
                    <div className="flex items-center gap-3">
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-neutral-100">{quiz.title}</h1>
                            <p className="text-sm text-slate-400 dark:text-neutral-500">
                                {quiz.term ?? 'Preliminaries'} • {title} #{quiz.quiz_no}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            className="gap-1.5 bg-[#46bfd3] hover:bg-[#3ba2b3] dark:bg-cyan-700 dark:text-white dark:hover:bg-cyan-600"
                            onClick={() => router.visit(questionsHref)}
                        >
                            <ListChecks className="size-4" />
                            Questions
                        </Button>

                        <Button
                            variant="outline"
                            className="dark:text-neutral-350 dark:hover:bg-neutral-850 gap-1.5 border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-neutral-800"
                            asChild
                        >
                            <a href={`/instructor/classes/${section.section_id}/${assessmentType}/${quiz.quiz_id}/export`}>
                                <FileDown className="size-4" />
                                Export
                            </a>
                        </Button>

                        <Button variant="outline" className="border-slate-200 dark:border-neutral-800" onClick={() => router.visit(quizzesHref)}>
                            <X className="size-4" />
                        </Button>
                    </div>
                </div>{' '}
                {/* Info Cards */}
                <div className="mb-4 grid grid-cols-2 gap-3 py-4 lg:grid-cols-4">
                    <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                        <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/30">
                            <Calendar className="size-4 text-blue-500 dark:text-blue-400" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[12px] text-slate-400 dark:text-neutral-500">Release Date</p>
                            {releaseFormatted ? (
                                <p className="truncate text-sm font-normal text-slate-800 dark:text-neutral-200">
                                    {releaseFormatted.date} <span className="font-normal">{releaseFormatted.time}</span>
                                </p>
                            ) : (
                                <p className="text-sm font-normal text-slate-800 dark:text-neutral-200">—</p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                        <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-orange-50 dark:bg-orange-950/30">
                            <Clock className="size-4 text-orange-500 dark:text-orange-400" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[12px] text-slate-400 dark:text-neutral-500">Deadline</p>
                            {deadlineFormatted ? (
                                <p className="truncate text-sm font-normal text-slate-800 dark:text-neutral-200">
                                    {deadlineFormatted.date} <span className="font-normal">{deadlineFormatted.time}</span>
                                </p>
                            ) : (
                                <p className="text-sm font-normal text-slate-800 dark:text-neutral-200">—</p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                        <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-purple-50 dark:bg-purple-950/30">
                            <Target className="size-4 text-purple-500 dark:text-purple-400" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[12px] text-slate-400 dark:text-neutral-500">Total</p>
                            <p className="text-sm font-semibold text-slate-800 dark:text-neutral-200">
                                {totalPoints} <span className="font-normal text-slate-400 dark:text-neutral-500">points</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                        <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-green-50 dark:bg-emerald-950/30">
                            <Users className="size-4 text-green-500 dark:text-emerald-400" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[12px] text-slate-400 dark:text-neutral-500">Submissions</p>
                            <p className="text-sm font-semibold text-slate-800 dark:text-neutral-200">
                                {analytics.submitted_count} / {analytics.students_count}{' '}
                                <span className="font-normal text-slate-400 dark:text-neutral-500">submitted</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex min-h-0 flex-1 gap-4 bg-white pb-4 dark:bg-neutral-900">
                {/* Table Section */}
                <div className="flex min-w-0 flex-1 flex-col">
                    {/* Toolbar */}
                    <div className="mb-4 flex items-center gap-2">
                        <Input
                            startIcon={<Search className="size-4.5" />}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search student..."
                            className="w-45 border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
                        />

                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="h-9 w-32 border-neutral-200 text-sm dark:border-neutral-800">
                                <SelectValue placeholder="All Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="taken">Taken</SelectItem>
                                <SelectItem value="needs_review">Needs Review</SelectItem>
                                <SelectItem value="submitted">Submitted</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select value={sortOrder} onValueChange={setSortOrder}>
                            <SelectTrigger className="h-9 w-36 border-neutral-200 text-sm dark:border-neutral-800">
                                <SelectValue placeholder="Sort by Name" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="name">Sort by Name</SelectItem>
                                <SelectItem value="score">Sort by Score</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Table */}
                    <div className="flex min-h-0 flex-1 flex-col">
                        <div className="flex-1 overflow-hidden rounded-md border border-slate-200 dark:border-neutral-800">
                            {/* Table Header */}
                            <div className="grid grid-cols-[32px_1fr_130px_100px_110px_90px] items-center border-b border-slate-100 bg-slate-50/80 px-4 py-2.5 text-xs tracking-wider text-slate-500 uppercase dark:border-neutral-800 dark:bg-neutral-800/40 dark:text-neutral-400">
                                <span>#</span>
                                <span>Student</span>
                                <span>Score</span>
                                <span>Attempts</span>
                                <span>Status</span>
                                <span>Actions</span>
                            </div>

                            {/* Table Body */}
                            <div className="h-[calc(100vh-410px)] overflow-y-auto [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded hover:[&::-webkit-scrollbar-thumb]:bg-gray-400 [&::-webkit-scrollbar-track]:bg-transparent">
                                {filteredStudents.length === 0 ? (
                                    <EmptyTableState message="No student records found." />
                                ) : (
                                    <>
                                        {filteredStudents.map(({ student, originalIndex }, displayIndex) => {
                                            const response = responseMap.get(student.user_id);
                                            const hasScore = response?.score !== null && response?.score !== undefined && response?.score !== '';
                                            const score = hasScore ? Number(response?.score) : null;
                                            const percent = score !== null && totalPoints > 0 ? Math.round((score / totalPoints) * 100) : null;
                                            const needsReview = Boolean(response ? responseMeta(response).manual_review_required : false);
                                            const status = response ? (needsReview ? 'needs_review' : hasScore ? 'taken' : 'submitted') : 'pending';
                                            const id = response ? responseId(response) : undefined;
                                            const avatarColor = getAvatarColor(originalIndex);

                                            return (
                                                <Fragment key={student.student_id}>
                                                    <div className="dark:hover:bg-neutral-850/40 relative grid grid-cols-[32px_1fr_130px_100px_110px_90px] items-center border-b border-slate-50 px-4 py-3 text-sm last:border-0 hover:bg-slate-50/50 dark:border-neutral-800/30">
                                                        <RowBorderAccent status={status} />

                                                        {/* # */}
                                                        <span className="text-xs text-slate-400 dark:text-neutral-500">{displayIndex + 1}</span>

                                                        {/* Student */}
                                                        <div className="flex min-w-0 items-center gap-2.5">
                                                            <div
                                                                className={`flex size-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${avatarColor.bg} ${avatarColor.text}`}
                                                            >
                                                                {getInitials(student)}
                                                            </div>
                                                            <div className="min-w-0">
                                                                <p className="truncate text-sm font-medium text-slate-800 uppercase dark:text-neutral-200">
                                                                    {studentName(student)}
                                                                </p>
                                                                <p className="truncate text-[12px] text-slate-400 dark:text-neutral-500">
                                                                    {student.student_number ?? '—'}
                                                                </p>
                                                            </div>
                                                        </div>

                                                        {/* Score */}
                                                        <div className="flex flex-col">
                                                            <span className="font-semibold text-slate-700 dark:text-neutral-200">
                                                                {response?.score !== null && response?.score !== undefined
                                                                    ? `${formatNumber(response.score)} / ${formatNumber(totalPoints)}`
                                                                    : '—'}
                                                            </span>
                                                            {percent !== null && (
                                                                <span className="text-[11px] text-slate-400 dark:text-neutral-500">{percent}%</span>
                                                            )}
                                                        </div>

                                                        {/* Attempts */}
                                                        <span className="text-xs text-slate-500 dark:text-neutral-400">
                                                            {response?.attempts_count ?? 0} attempt
                                                            {(response?.attempts_count ?? 0) === 1 ? '' : 's'}
                                                        </span>

                                                        {/* Status */}
                                                        <StatusBadge status={status} />

                                                        {/* Actions */}
                                                        <div className="flex items-center gap-1.5">
                                                            {response && id && (
                                                                <Button
                                                                    type="button"
                                                                    size="sm"
                                                                    variant="outline"
                                                                    className="dark:hover:bg-neutral-850 h-8 gap-1 border-slate-200 text-xs text-slate-600 hover:bg-slate-50 dark:border-neutral-800 dark:text-neutral-300"
                                                                    onClick={() => setExpandedResponseId(expandedResponseId === id ? undefined : id)}
                                                                >
                                                                    <Eye className="size-3.5" />
                                                                    {expandedResponseId === id ? 'Close' : 'Review'}
                                                                </Button>
                                                            )}
                                                        </div>
                                                    </div>
                                                    {response && id === expandedResponseId && <ResponseReview quiz={quiz} response={response} />}
                                                </Fragment>
                                            );
                                        })}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </InstructorClassroomLayout>
    );
}
