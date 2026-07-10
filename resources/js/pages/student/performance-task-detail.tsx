import { useConfirmAction } from '@/components/context/confirm-action-context';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { PerformanceTask, PerformanceTaskGrade, PerformanceTaskSubmission, Section } from '@/types';
import { Form, router } from '@inertiajs/react';
import { CalendarClock, CalendarDays, Check, CheckCircle2, ExternalLink, FileText, HelpCircle, LinkIcon, Trophy, Upload, X } from 'lucide-react';
import { useRef, useState } from 'react';

interface StudentPerformanceTaskDetailPageProps {
    section: Section;
    performanceTask: PerformanceTask;
    submission?: PerformanceTaskSubmission | null;
    grade?: PerformanceTaskGrade | null;
}

function formatDate(value?: string | null) {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
}

function formatDateShort(value?: string | null): { datePart: string; timePart: string } | string {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    const datePart = date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const timePart = date.toLocaleString('en-US', { hour: 'numeric', minute: '2-digit' });
    return { datePart, timePart };
}

function cleanText(value?: string | null) {
    return value?.replace(/<[^>]+>/g, '').trim() || 'No instructions provided.';
}

function getDueBadge(dueAt?: string | null) {
    if (!dueAt) return null;
    const due = new Date(dueAt);
    const now = new Date();
    const diffMs = due.getTime() - now.getTime();
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffMs < 0) {
        return { label: 'Past Due', color: 'bg-red-50 text-red-500 border border-red-200' };
    }
    if (diffDays <= 1) {
        return { label: `Due Tomorrow · ${formatDate(dueAt)}`, color: 'bg-red-50 text-red-500 border border-red-200' };
    }
    if (diffDays <= 3) {
        return { label: `Due Soon · ${formatDate(dueAt)}`, color: 'bg-orange-50 text-orange-500 border border-orange-200' };
    }
    return null;
}

export default function StudentPerformanceTaskDetailPage({ section, performanceTask, submission, grade }: StudentPerformanceTaskDetailPageProps) {
    const href = `/lms/classes/${section.section_id}/performance-tasks`;
    const [fileName, setFileName] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { setConfirmActionContent } = useConfirmAction();

    const dueBadge = getDueBadge(performanceTask.due_at);
    const releaseParts = formatDateShort(performanceTask.release_at);
    const deadlineParts = formatDateShort(performanceTask.due_at);
    const hasGrade = !!grade?.score;

    function handleDragOver(e: React.DragEvent) {
        e.preventDefault();
        setIsDragging(true);
    }

    function handleDragLeave() {
        setIsDragging(false);
    }

    function handleDrop(e: React.DragEvent) {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) {
            setFileName(file.name);
            if (fileInputRef.current) {
                const dt = new DataTransfer();
                dt.items.add(file);
                fileInputRef.current.files = dt.files;
            }
        }
    }

    return (
        <StudentClassroomLayout section={section} title="Performance Tasks" titleHref={href} actionTitle="Details">
            <div className="flex flex-col p-5 pb-6">
                {/* Top bar */}
                <div className="mb-6 flex justify-between gap-5">
                    {/* Title block */}
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{performanceTask.title}</h1>
                    </div>

                    <Button variant="outline" onClick={() => router.visit(route('student.classes.performance-tasks', section.section_id))}>
                        <X className="size-4" />
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_350px]">
                    {/* ── LEFT COLUMN ── */}
                    <div className="min-w-0 space-y-5">
                        {/* Meta cards */}
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-2">
                            {/* Release */}
                            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                                <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/30">
                                    <CalendarDays className="size-4 text-blue-500" />
                                </div>
                                <div className="min-w-0">
                                    <p className="mb-1 text-xs text-slate-400 dark:text-neutral-500">Release</p>
                                    <p className="text-xs font-semibold text-slate-800 dark:text-neutral-200">
                                        {formatDate(performanceTask.release_at)}
                                    </p>
                                </div>
                            </div>

                            {/* Deadline */}
                            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                                <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-green-50 dark:bg-green-950/30">
                                    <CalendarClock className="size-4 text-green-500" />
                                </div>
                                <div className="min-w-0">
                                    <p className="mb-1 text-xs text-slate-400 dark:text-neutral-500">Deadline</p>
                                    <p className="text-xs font-semibold text-slate-800 dark:text-neutral-200">{formatDate(performanceTask.due_at)}</p>
                                </div>
                            </div>

                            {/* Total Points */}
                            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                                <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-amber-50 dark:bg-amber-950/30">
                                    <Trophy className="size-4 text-amber-500" />
                                </div>
                                <div>
                                    <p className="mb-1 text-xs text-slate-400 dark:text-neutral-500">Total Points</p>
                                    <p className="text-xs font-semibold text-slate-800 dark:text-neutral-200">
                                        {performanceTask.max_points ?? '—'} pts
                                    </p>
                                </div>
                            </div>

                            {/* Score */}
                            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                                <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-purple-50 dark:bg-purple-950/30">
                                    <CheckCircle2 className="size-4 text-purple-500" />
                                </div>
                                <div>
                                    <p className="mb-1 text-xs text-slate-400 dark:text-neutral-500">Score</p>
                                    {hasGrade ? (
                                        <p className="text-xs font-semibold text-slate-800 dark:text-neutral-200">
                                            {grade.score} / {performanceTask.max_points ?? '?'}
                                        </p>
                                    ) : (
                                        <p className="text-xs font-semibold text-slate-800 dark:text-neutral-200">Not graded</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 pt-3">
                            <div className="mb-4 flex items-center gap-2">
                                <div className="bg-blue/10 flex size-8 items-center justify-center rounded-lg dark:bg-blue-950/40">
                                    <FileText className="text-blue size-4" />
                                </div>
                                <h2 className="text-sm font-semibold tracking-wide text-slate-700 dark:text-neutral-300">Instructions</h2>
                            </div>
                            <p className="text-sm leading-relaxed whitespace-pre-line text-slate-700 dark:text-neutral-300">
                                {cleanText(performanceTask.instructions)}
                            </p>

                            {performanceTask.files && performanceTask.files.length > 0 && (
                                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-neutral-800">
                                    <p className="mb-2 text-xs font-medium tracking-wide text-slate-400 uppercase dark:text-neutral-500">
                                        Attachments
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {performanceTask.files.map((file) => (
                                            <Button key={file.performance_task_file_id} asChild variant="secondary" size="sm">
                                                <a href={file.url} target="_blank" rel="noreferrer">
                                                    <FileText className="size-4.5" />
                                                    {file.original_name || 'Open attachment'}
                                                </a>
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {submission ? (
                            <div className="border-border overflow-hidden rounded-xl border bg-green-100 dark:border-neutral-800 dark:bg-emerald-950/20">
                                <div className="border-border flex items-center justify-between px-3.5 py-2.5 dark:border-neutral-800">
                                    <div className="flex items-center gap-2">
                                        <div className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-900/30">
                                            <Check className="size-3 text-emerald-600 dark:text-emerald-400" />
                                        </div>
                                        <span className="text-[13px] font-medium dark:text-emerald-400">Submitted</span>
                                    </div>
                                    <span className="text-muted-foreground text-xs">{formatDate(submission.submitted_at)}</span>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5 px-3.5 py-2.5">
                                    {submission.file_path && (
                                        <a
                                            href={submission.file_path}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="border-border bg-muted/60 text-foreground hover:bg-background flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
                                        >
                                            <FileText className="size-3 text-blue-500" />
                                            <span className="max-w-[140px] truncate">{submission.original_name || 'Submitted file'}</span>
                                            <ExternalLink className="text-muted-foreground size-2.5" />
                                        </a>
                                    )}
                                    {submission.submission_url && (
                                        <a
                                            href={submission.submission_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="border-border bg-muted/60 text-foreground hover:bg-background flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
                                        >
                                            <LinkIcon className="size-3 text-amber-500" />
                                            <span>View link</span>
                                            <ExternalLink className="text-muted-foreground size-2.5" />
                                        </a>
                                    )}
                                    {!hasGrade && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="ml-auto h-auto shrink-0 rounded-full border border-red-200 px-2.5 py-1 text-xs text-red-500 hover:bg-red-50 hover:text-red-600 dark:border-red-900 dark:hover:bg-red-950"
                                            onClick={() =>
                                                setConfirmActionContent({
                                                    url: {
                                                        url: `/lms/classes/${section.section_id}/performance-tasks/${performanceTask.performance_task_id}/submissions`,
                                                        method: 'delete',
                                                    },
                                                    action: 'Delete',
                                                    message: 'Are you sure you want to cancel your submission? This action cannot be undone.',
                                                })
                                            }
                                        >
                                            <X className="size-3" />
                                            Cancel
                                        </Button>
                                    )}
                                </div>

                                {grade?.feedback && (
                                    <div className="border-border bg-muted/50 mx-3.5 mb-2.5 rounded-lg border px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900/50">
                                        <p className="text-muted-foreground mb-0.5 text-[11px] dark:text-neutral-500">Instructor feedback</p>
                                        <p className="text-foreground text-xs leading-relaxed dark:text-neutral-200">{grade.feedback}</p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="relative">
                                <div className="flex items-start gap-3">
                                    <div className="bg-blue/10 flex size-8 shrink-0 items-center justify-center rounded-full dark:bg-blue-950/40">
                                        <HelpCircle className="text-blue size-4" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800 dark:text-neutral-200">Need help?</p>
                                        <p className="mt-0.5 text-xs text-slate-500 dark:text-neutral-400">
                                            If you have any questions about this task, &nbsp;
                                            <a
                                                href={`/lms/classes/${section.section_id}/forum`}
                                                className="text-blue underline-offset-2 hover:underline"
                                            >
                                                contact your instructor.
                                            </a>
                                        </p>
                                    </div>
                                </div>
                                <div className="pointer-events-none absolute right-5 bottom-0 text-5xl opacity-20 select-none">📚🌱</div>
                            </div>
                        )}
                    </div>

                    <div className="h-full lg:sticky lg:top-6 lg:self-start">
                        <div className="bg-blue/5 flex h-full flex-col rounded-xl border border-slate-200 p-5 dark:border-neutral-800 dark:bg-neutral-900/40">
                            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-neutral-800">
                                <div className="bg-blue/10 flex size-10 shrink-0 items-center justify-center rounded-full dark:bg-blue-950/40">
                                    <Upload className="text-blue size-5" />
                                </div>
                                <div>
                                    <h2 className="text-sm font-semibold text-slate-800 dark:text-neutral-200">My Submission</h2>
                                    <p className="mb-1 text-xs text-slate-400 dark:text-neutral-500">Submit your work using the options below.</p>
                                </div>
                            </div>

                            <Form
                                action={`/lms/classes/${section.section_id}/performance-tasks/${performanceTask.performance_task_id}/submissions`}
                                method="post"
                                options={{ preserveScroll: true }}
                                className="flex flex-1 flex-col gap-5"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-neutral-300">
                                                Shareable Link{' '}
                                                <span className="dark:text-neutral-550 font-normal text-slate-400">
                                                    (Google Drive, OneDrive, etc.)
                                                </span>
                                            </label>
                                            <Input
                                                name="submission_url"
                                                placeholder="https://drive.google.com/..."
                                                startIcon={<LinkIcon className="dark:text-neutral-550 size-4 text-slate-400" />}
                                                className="focus-within:ring-blue/15 h-10 w-full border-slate-200 bg-white pr-3 shadow-none dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
                                            />
                                            <p className="mt-1.5 mb-1 text-xs text-slate-400 dark:text-neutral-500">
                                                Anyone with the link can access your file.
                                            </p>
                                            <InputError message={errors.submission_url} />
                                        </div>

                                        <div>
                                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-neutral-300">
                                                Upload File
                                            </label>
                                            <label
                                                className={`flex h-35 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed transition ${
                                                    isDragging
                                                        ? 'border-blue bg-blue/5 dark:bg-blue-950/20'
                                                        : 'hover:border-blue/40 hover:bg-blue/5 border-slate-200 bg-slate-50 dark:border-neutral-800 dark:bg-neutral-900'
                                                }`}
                                                onDragOver={handleDragOver}
                                                onDragLeave={handleDragLeave}
                                                onDrop={handleDrop}
                                            >
                                                <Upload
                                                    className={`size-6 transition ${isDragging ? 'text-blue' : 'text-slate-400 dark:text-neutral-500'}`}
                                                />
                                                {fileName ? (
                                                    <span className="px-4 text-center text-sm font-medium break-all text-slate-700 dark:text-neutral-300">
                                                        {fileName}
                                                    </span>
                                                ) : (
                                                    <>
                                                        <span className="text-sm text-slate-500 dark:text-neutral-400">
                                                            Drag and drop your file here
                                                        </span>
                                                        <span className="text-blue text-sm font-medium">or click to browse</span>
                                                    </>
                                                )}
                                                <input
                                                    ref={fileInputRef}
                                                    name="submission_file"
                                                    type="file"
                                                    className="sr-only"
                                                    onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                                                />
                                            </label>
                                            <div className="mt-1.5 mb-1 space-y-0.5 text-xs text-slate-400 dark:text-neutral-500">
                                                <p>Accepted file types: PDF, DOCX, PPTX, XLSX, ZIP</p>
                                                <p>Maximum file size: 100 MB</p>
                                            </div>
                                            <InputError message={errors.submission_file} />
                                        </div>

                                        <div className="flex-1" />
                                        <Button disabled={processing} className="w-full gap-2">
                                            {processing ? <Spinner /> : <Upload className="size-4" />}
                                            {submission ? 'Resubmit Assignment' : 'Submit Assignment'}
                                        </Button>
                                    </>
                                )}
                            </Form>
                        </div>
                    </div>
                </div>
            </div>
        </StudentClassroomLayout>
    );
}
