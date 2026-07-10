import { EmptyTableState } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { PerformanceTask, PerformanceTaskGrade, PerformanceTaskSubmission, Section, Student } from '@/types';
import { router, useForm } from '@inertiajs/react';
import {
    AlertTriangle,
    Calendar,
    CheckCircle2,
    Clock,
    ExternalLink,
    FileText,
    MessageSquareText,
    Save,
    Search,
    Target,
    Users,
    X,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';

interface PerformanceTaskDetailPageProps {
    section: Section;
    performanceTask: PerformanceTask;
    students: Student[];
    grades: PerformanceTaskGrade[];
    submissions: PerformanceTaskSubmission[];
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

type SubmissionStatus = 'checked' | 'pending' | 'late' | 'not_submitted';

function getStatus(submission: PerformanceTaskSubmission | undefined, score: string, dueAt: string | null | undefined): SubmissionStatus {
    const hasScore = String(score ?? '').trim() !== '';
    if (hasScore) return 'checked';
    if (!submission?.submitted_at) return 'not_submitted';
    const due = dueAt ? new Date(dueAt) : null;
    const submitted = new Date(submission.submitted_at);
    if (due && submitted > due) return 'late';
    return 'pending';
}

function StatusBadge({ status }: { status: SubmissionStatus }) {
    if (status === 'checked')
        return (
            <span className="flex w-fit items-center gap-1 rounded-md border border-green-200 bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700 dark:border-emerald-900/30 dark:bg-emerald-950/20 dark:text-emerald-400">
                <CheckCircle2 className="size-3" />
                Checked
            </span>
        );
    if (status === 'pending')
        return (
            <span className="flex w-fit items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-600 dark:border-amber-900/30 dark:bg-amber-950/20 dark:text-amber-400">
                <Clock className="size-3" />
                Pending
            </span>
        );
    if (status === 'late')
        return (
            <span className="flex w-fit items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400">
                <AlertTriangle className="size-3" />
                Late
            </span>
        );
    return (
        <span className="flex w-fit items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-400 dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-500">
            <div className="size-3 rounded-full border border-slate-300 dark:border-neutral-700" />
            Not Submitted
        </span>
    );
}

function RowBorderAccent({ status }: { status: SubmissionStatus }) {
    if (status === 'pending') return <div className="absolute top-0 left-0 h-full w-1 rounded-l bg-amber-400" />;
    if (status === 'late') return <div className="absolute top-0 left-0 h-full w-1 rounded-l bg-red-500" />;
    return null;
}

export default function PerformanceTaskDetailPage({ section, performanceTask, students, grades, submissions }: PerformanceTaskDetailPageProps) {
    const performanceTasksHref = `/instructor/classes/${section.section_id}/performance-tasks`;
    const [searchQuery, setSearchQuery] = useState('');
    const [editingFeedback, setEditingFeedback] = useState<{ originalIndex: number; studentName: string; feedback: string } | null>(null);
    const [statusFilter, setStatusFilter] = useState('all');
    const [sortOrder, setSortOrder] = useState('name');
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

    const submissionMap = useMemo(() => {
        const map = new Map<number, PerformanceTaskSubmission>();
        submissions?.forEach((s) => {
            if (!map.has(s.student_id)) map.set(s.student_id, s);
        });
        return map;
    }, [submissions]);

    const gradeMap = useMemo(() => new Map(grades.map((g) => [g.student_id, g])), [grades]);

    const initialGrades = useMemo(
        () =>
            students.map((student) => ({
                student_id: student.student_id,
                score: String(gradeMap.get(student.student_id)?.score ?? ''),
                feedback: gradeMap.get(student.student_id)?.feedback ?? '',
            })),
        [students, gradeMap],
    );

    const { data, setData, post, processing } = useForm({
        grades: students.map((student) => ({
            student_id: student.student_id,
            score: String(gradeMap.get(student.student_id)?.score ?? ''),
            feedback: gradeMap.get(student.student_id)?.feedback ?? '',
        })),
    });

    function updateGrade(index: number, key: 'score' | 'feedback', value: string) {
        setData(
            'grades',
            data.grades.map((g, i) => (i === index ? { ...g, [key]: value } : g)),
        );
        setHasUnsavedChanges(true);
    }

    function submit(e?: FormEvent<HTMLFormElement>) {
        e?.preventDefault();
        post(route('performance-tasks.grades', performanceTask.performance_task_id), {
            preserveScroll: true,
            onSuccess: () => setHasUnsavedChanges(false),
        });
    }

    const submittedCount = submissions?.length ?? 0;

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
            list = list.filter(({ student, originalIndex }) => {
                const score = data.grades[originalIndex]?.score ?? '';
                const submission = submissionMap.get(student.student_id);
                return getStatus(submission, score, performanceTask.due_at) === statusFilter;
            });
        }

        if (sortOrder === 'name') {
            list.sort((a, b) => studentName(a.student).localeCompare(studentName(b.student)));
        } else if (sortOrder === 'score') {
            list.sort((a, b) => {
                const sa = parseFloat(data.grades[a.originalIndex]?.score ?? '') || -1;
                const sb = parseFloat(data.grades[b.originalIndex]?.score ?? '') || -1;
                return sb - sa;
            });
        }

        return list;
    }, [students, searchQuery, statusFilter, sortOrder, data.grades, submissionMap, performanceTask.due_at]);

    const unsavedCount = data.grades.filter((g, i) => g.score !== initialGrades[i]?.score || g.feedback !== initialGrades[i]?.feedback).length;

    const releaseFormatted = formatDate(performanceTask.release_at);
    const deadlineFormatted = formatDate(performanceTask.due_at);

    return (
        <InstructorClassroomLayout section={section} title="Performance Tasks" titleHref={performanceTasksHref} actionTitle="Submissions">
            <div className="ark:bg-neutral-900 flex flex-col bg-white">
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-neutral-100">{performanceTask.title}</h1>
                            <p className="text-sm text-slate-400 dark:text-neutral-500">
                                {performanceTask.term ?? 'Preliminaries'} • Task #{performanceTask.task_no}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* <Button variant="outline" className="border-red-200 dark:border-red-900/50 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600 dark:hover:text-red-300">
                            <Trash2 className="size-4" />
                            Abandon Task
                        </Button> */}
                        <Button variant="outline" onClick={() => router.visit(performanceTasksHref)}>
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
                                {performanceTask.max_points ?? '—'} <span className="dark:text-neutral-550 font-normal text-slate-400">points</span>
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
                                {submittedCount} / {students.length}{' '}
                                <span className="dark:text-neutral-550 font-normal text-slate-400">submitted</span>
                            </p>
                        </div>
                    </div>
                </div>{' '}
            </div>

            {/* Main Content */}
            <div className="flex min-h-0 flex-1 gap-4 pb-4">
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
                            <SelectTrigger className="h-9 w-32 text-sm">
                                <SelectValue placeholder="All Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="checked">Checked</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="late">Late</SelectItem>
                                <SelectItem value="not_submitted">Not Submitted</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select value={sortOrder} onValueChange={setSortOrder}>
                            <SelectTrigger className="h-9 w-36 text-sm">
                                <SelectValue placeholder="Sort by Name" />
                            </SelectTrigger>
                            <SelectContent className="border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                                <SelectItem value="name">Sort by Name</SelectItem>
                                <SelectItem value="score">Sort by Score</SelectItem>
                            </SelectContent>
                        </Select>

                        <div className="ml-auto">
                            <Button
                                onClick={() => submit()}
                                disabled={processing || students.length === 0}
                                className="h-9 bg-blue-900 text-white hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600"
                            >
                                <Save className="size-4" />
                                Save Changes {unsavedCount > 0 ? `(${unsavedCount})` : ''}
                            </Button>
                        </div>
                    </div>

                    {/* Table */}
                    <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
                        <div className="flex-1 overflow-hidden rounded-md border border-slate-200 dark:border-neutral-800">
                            {/* Table Header */}
                            <div className="font- grid grid-cols-[32px_1fr_130px_140px_70px] items-center border-b border-slate-100 bg-slate-50/80 px-4 py-2.5 text-xs tracking-wider text-slate-500 uppercase dark:border-neutral-800 dark:bg-neutral-800/40 dark:text-neutral-400">
                                <span>#</span>
                                <span>Student</span>
                                <span>Score</span>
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
                                            const submission = submissionMap.get(student.student_id);
                                            const score = data.grades[originalIndex]?.score ?? '';
                                            const status = getStatus(submission, score, performanceTask.due_at);
                                            const feedbackCount = data.grades[originalIndex]?.feedback ? 1 : 0;
                                            const avatarColor = getAvatarColor(originalIndex);

                                            return (
                                                <div
                                                    key={student.student_id}
                                                    className="dark:border-neutral-850/40 dark:hover:bg-neutral-850/40 relative grid grid-cols-[32px_1fr_130px_140px_70px] items-center border-b border-slate-50 px-4 py-3 text-sm last:border-0 hover:bg-slate-50/50"
                                                >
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
                                                    <div className="flex items-center gap-1.5">
                                                        <Input
                                                            type="number"
                                                            value={score}
                                                            onChange={(e) => updateGrade(originalIndex, 'score', e.target.value)}
                                                            placeholder="Grade"
                                                            min={0}
                                                            max={performanceTask.max_points ?? 100}
                                                            className="w-18 text-end"
                                                        />
                                                        <span className="text-xs text-slate-400 dark:text-neutral-500">
                                                            / {performanceTask.max_points ?? 100}
                                                        </span>
                                                    </div>

                                                    {/* Status */}
                                                    <StatusBadge status={status} />

                                                    {/* Actions */}
                                                    <div className="flex items-center gap-1.5">
                                                        {/* Feedback button with badge */}
                                                        <div className="relative">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setEditingFeedback({
                                                                        originalIndex,
                                                                        studentName: studentName(student),
                                                                        feedback: data.grades[originalIndex]?.feedback ?? '',
                                                                    })
                                                                }
                                                                className="dark:hover:bg-neutral-850 flex size-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
                                                                title="Add/Edit feedback"
                                                            >
                                                                <MessageSquareText className="size-3.5" />
                                                            </button>
                                                            {feedbackCount > 0 && (
                                                                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                                                                    {feedbackCount}
                                                                </span>
                                                            )}
                                                        </div>

                                                        {/* File/Link button */}
                                                        {submission?.file_path ? (
                                                            <a
                                                                href={submission.file_path}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="dark:hover:bg-neutral-850 flex size-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-blue-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-blue-400"
                                                                title={submission.original_name || 'Open submission file'}
                                                            >
                                                                <FileText className="size-3.5" />
                                                            </a>
                                                        ) : submission?.submission_url ? (
                                                            <a
                                                                href={submission.submission_url}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="dark:hover:bg-neutral-850 flex size-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-blue-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-blue-400"
                                                                title="Open submission link"
                                                            >
                                                                <ExternalLink className="size-3.5" />
                                                            </a>
                                                        ) : (
                                                            <button
                                                                type="button"
                                                                className="flex size-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-700"
                                                                disabled
                                                                aria-label="No submission"
                                                            >
                                                                <FileText className="size-3.5" />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            <Dialog open={editingFeedback !== null} onOpenChange={(open) => !open && setEditingFeedback(null)}>
                <DialogContent className="max-h-[90vh] overflow-y-auto bg-white sm:max-w-md dark:bg-neutral-900">
                    <DialogHeader className="-m-6 mb-0 border-b border-slate-200 px-6 py-4 text-left dark:border-neutral-800">
                        <DialogTitle className="mt-2 text-base font-bold text-slate-800 dark:text-white">
                            Feedback for {editingFeedback?.studentName}
                        </DialogTitle>
                        <DialogDescription className="dark:text-neutral-450 mt-1 text-xs text-slate-500">
                            Provide comments or feedback for this student's submission.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="mt-4 space-y-4">
                        <textarea
                            value={editingFeedback?.feedback ?? ''}
                            onChange={(e) => setEditingFeedback((prev) => (prev ? { ...prev, feedback: e.target.value } : null))}
                            className="min-h-24 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:placeholder-neutral-600"
                            placeholder="Type feedback here..."
                        />
                        <div className="flex justify-end gap-2">
                            <Button variant="outline" size="sm" onClick={() => setEditingFeedback(null)}>
                                Cancel
                            </Button>
                            <Button
                                size="sm"
                                className="bg-blue-900 text-white hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600"
                                onClick={() => {
                                    if (editingFeedback) {
                                        updateGrade(editingFeedback.originalIndex, 'feedback', editingFeedback.feedback);
                                        setEditingFeedback(null);
                                    }
                                }}
                            >
                                Save Feedback
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </InstructorClassroomLayout>
    );
}
