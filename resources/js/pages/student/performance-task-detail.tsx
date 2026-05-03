import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { PerformanceTask, PerformanceTaskGrade, PerformanceTaskSubmission, Section } from '@/types';
import { Form, router } from '@inertiajs/react';
import { CalendarClock, CalendarDays, FileText, LinkIcon, Upload } from 'lucide-react';
import { useState } from 'react';

interface StudentPerformanceTaskDetailPageProps {
    section: Section;
    performanceTask: PerformanceTask;
    submission?: PerformanceTaskSubmission | null;
    grade?: PerformanceTaskGrade | null;
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function cleanText(value?: string | null) {
    return value?.replace(/<[^>]+>/g, '').trim() || 'No instructions provided.';
}

export default function StudentPerformanceTaskDetailPage({ section, performanceTask, submission, grade }: StudentPerformanceTaskDetailPageProps) {
    const href = `/lms/classes/${section.section_id}/performance-tasks`;
    const [fileName, setFileName] = useState<string | null>(null);

    return (
        <StudentClassroomLayout section={section} title="Performance Tasks" titleHref={href} actionTitle="Details">
            <div className="min-h-[640px] p-5">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="text-xs text-slate-400">
                            {performanceTask.term ?? 'Preliminaries'} · Task #{performanceTask.task_no}
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold text-slate-900">{performanceTask.title}</h1>
                    </div>
                    <Button variant="secondary" onClick={() => router.visit(href)}>Back to Tasks</Button>
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_22rem]">
                    <section className="rounded-lg bg-slate-100 p-5 shadow-sm">
                        <h2 className="text-sm font-semibold uppercase text-slate-800">Task Details</h2>
                        <div className="mt-5 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
                            <div className="flex items-center gap-2">
                                <CalendarDays className="size-4 text-slate-400" />
                                <span className="text-slate-400">Release</span>
                                <span>{formatDate(performanceTask.release_at)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CalendarClock className="size-4 text-slate-400" />
                                <span className="text-slate-400">Deadline</span>
                                <span>{formatDate(performanceTask.due_at)}</span>
                            </div>
                            <div>
                                <span className="text-slate-400">Total Points</span>
                                <span className="ml-2 font-medium text-slate-800">{performanceTask.max_points ?? '-'}</span>
                            </div>
                            {grade && (
                                <div>
                                    <span className="text-slate-400">Score</span>
                                    <span className="ml-2 font-medium text-slate-800">{grade.score ?? '-'}</span>
                                </div>
                            )}
                        </div>

                        <div className="mt-6 border-t border-slate-200 pt-5">
                            <h3 className="text-sm font-semibold uppercase text-slate-800">Instructions</h3>
                            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-700">{cleanText(performanceTask.instructions)}</p>
                        </div>

                        {performanceTask.files && performanceTask.files.length > 0 && (
                            <div className="mt-6 border-t border-slate-200 pt-5">
                                <h3 className="text-sm font-semibold uppercase text-slate-800">Attachments</h3>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {performanceTask.files.map((file) => (
                                        <Button key={file.performance_task_file_id} asChild variant="secondary">
                                            <a href={file.url} target="_blank" rel="noreferrer">
                                                <FileText className="size-4" />
                                                {file.original_name || 'Open attachment'}
                                            </a>
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>

                    <section className="rounded-lg bg-slate-100 p-5 shadow-sm">
                        <h2 className="text-sm font-semibold uppercase text-slate-800">My Submission</h2>

                        {submission && (
                            <div className="mt-4 rounded-md bg-white p-4 text-sm text-slate-600">
                                <p className="font-medium text-slate-800">Submitted {formatDate(submission.submitted_at)}</p>
                                {submission.file_path && (
                                    <a href={submission.file_path} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2 text-blue">
                                        <FileText className="size-4" />
                                        {submission.original_name || 'Open submitted file'}
                                    </a>
                                )}
                                {submission.submission_url && (
                                    <a href={submission.submission_url} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2 text-blue">
                                        <LinkIcon className="size-4" />
                                        Open submitted link
                                    </a>
                                )}
                                {grade?.feedback && <p className="mt-3 text-slate-500">Feedback: {grade.feedback}</p>}
                            </div>
                        )}

                        <Form
                            action={`/lms/classes/${section.section_id}/performance-tasks/${performanceTask.performance_task_id}/submissions`}
                            method="post"
                            options={{ preserveScroll: true }}
                            className="mt-5 space-y-4"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div>
                                        <label className="text-xs font-medium text-slate-500">Shareable Link</label>
                                        <input
                                            name="submission_url"
                                            placeholder="https://drive.google.com/..."
                                            className="mt-1 h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                        />
                                        <InputError message={errors.submission_url} />
                                    </div>

                                    <div>
                                        <label className="text-xs font-medium text-slate-500">Upload File</label>
                                        <label className="mt-1 flex h-24 cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-blue/50 bg-white text-sm text-slate-500">
                                            <Upload className="size-5 text-blue" />
                                            <span className="mt-2">{fileName ?? 'Drop file or click to browse'}</span>
                                            <input
                                                name="submission_file"
                                                type="file"
                                                className="sr-only"
                                                onChange={(event) => setFileName(event.target.files?.[0]?.name ?? null)}
                                            />
                                        </label>
                                        <InputError message={errors.submission_file} />
                                    </div>

                                    <Button disabled={processing} className="w-full">
                                        {processing && <Spinner />}
                                        Submit
                                    </Button>
                                </>
                            )}
                        </Form>
                    </section>
                </div>
            </div>
        </StudentClassroomLayout>
    );
}
