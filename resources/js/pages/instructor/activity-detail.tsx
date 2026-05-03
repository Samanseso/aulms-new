import { Button } from '@/components/ui/button';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Activity, ActivitySubmission, Section, Student } from '@/types';
import { router, useForm } from '@inertiajs/react';
import { FileText, MessageSquareText, X } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';

interface ActivityDetailPageProps {
    section: Section;
    activity: Activity;
    students: Student[];
    submissions: ActivitySubmission[];
}

type GradeFormRow = {
    student_id: number;
    score: string;
    feedback: string;
};

function cleanText(value?: string | null) {
    return (value ?? '').replace(/<[^>]*>/g, '').trim() || 'No instructions added yet.';
}

function studentName(student: Student) {
    return [student.last_name, student.first_name, student.middle_name].filter(Boolean).join(', ');
}

function formatDate(value?: string | null) {
    if (!value) return '-';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

function fileHref(filePath?: string | null) {
    if (!filePath) return null;
    if (/^(https?:)?\/\//.test(filePath) || filePath.startsWith('/')) return filePath;

    return `/storage/${filePath.replace(/^public\//, '')}`;
}

function InfoCard({ label, value }: { label: string; value: ReactNode }) {
    return (
        <div className="rounded-lg bg-slate-50 px-5 py-4 shadow-sm">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="mt-1 text-sm text-slate-800">{value}</p>
        </div>
    );
}

export default function ActivityDetailPage({ section, activity, students, submissions }: ActivityDetailPageProps) {
    const activitiesHref = `/instructor/classes/${section.section_id}/written-works`;
    const submissionMap = new Map<number, ActivitySubmission>();

    submissions.forEach((submission) => {
        if (!submissionMap.has(submission.student_id)) {
            submissionMap.set(submission.student_id, submission);
        }
    });

    const { data, setData, post, processing } = useForm<{ grades: GradeFormRow[] }>({
        grades: students.map((student) => {
            const submission = submissionMap.get(student.student_id);

            return {
                student_id: student.student_id,
                score: String(submission?.score ?? ''),
                feedback: submission?.feedback ?? '',
            };
        }),
    });

    function updateGrade(index: number, key: 'score' | 'feedback', value: string) {
        setData(
            'grades',
            data.grades.map((grade, gradeIndex) => (gradeIndex === index ? { ...grade, [key]: value } : grade)),
        );
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        post(route('activities.grades', activity.activity_id), {
            preserveScroll: true,
        });
    }

    return (
        <InstructorClassroomLayout section={section} title="Written" titleHref={activitiesHref} actionTitle="Submissions">
            <div className="min-h-[640px] p-5 pb-24">
                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                        <p className="text-xs text-slate-400">
                            {activity.term ?? 'Preliminaries'} - Activity #{activity.activity_no}
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold text-slate-900">{activity.title}</h1>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button variant="secondary" onClick={() => router.visit(activitiesHref)}>
                            Back
                        </Button>

                        <Button className="gap-2 rounded-full bg-rose-500 hover:bg-rose-600">
                            <X className="size-4" />
                            Abandon
                        </Button>
                    </div>
                </div>

                <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <InfoCard label="Term" value={activity.term} />
                    <InfoCard label="Release" value={formatDate(activity.release_at)} />
                    <InfoCard label="Deadline" value={formatDate(activity.due_at)} />
                    <InfoCard label="Points" value={activity.max_points ?? '-'} />
                </div>

                <div className="mb-5 rounded-lg bg-slate-50 px-5 py-4 shadow-sm">
                    <p className="mb-2 text-xs text-slate-400">Instructions</p>
                    <p className="text-sm text-slate-700">{cleanText(activity.instructions)}</p>
                </div>

                <form onSubmit={submit} className="rounded-lg bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <div>
                            <h2 className="text-sm font-semibold uppercase text-slate-900">Submissions</h2>
                            <p className="text-xs text-slate-400">Grade the students</p>
                        </div>

                        <Button disabled={processing || students.length === 0}>Save Grades</Button>
                    </div>

                    <div className="space-y-2 p-5">
                        {students.length === 0 ? (
                            <p className="py-10 text-center text-slate-400">Empty Record...</p>
                        ) : (
                            students.map((student, index) => {
                                const submission = submissionMap.get(student.student_id);
                                const score = data.grades[index]?.score ?? '';
                                const checked = String(score).trim() !== '';
                                const submitted = Boolean(submission?.submitted_at);
                                const submittedFile = fileHref(submission?.files?.[0]?.file_path);
                                const statusText = checked ? 'Checked' : submitted ? 'Submitted' : 'Pending';

                                return (
                                    <div
                                        key={student.student_id}
                                        className="flex items-center justify-between rounded-md bg-slate-50 px-4 py-2 text-sm"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className="w-5 text-xs text-slate-400">{index + 1}</span>

                                            <div className="min-w-0">
                                                <p className="truncate font-medium uppercase text-slate-800">{studentName(student)}</p>
                                                <p className="truncate text-[11px] text-slate-400">
                                                    {student.student_number}
                                                    {submitted ? ` - Submitted ${formatDate(submission?.submitted_at)}` : ''}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                value={score}
                                                onChange={(event) => updateGrade(index, 'score', event.target.value)}
                                                className="h-8 w-14 rounded border text-center text-xs"
                                            />

                                            <button
                                                type="button"
                                                className="flex size-8 items-center justify-center rounded-full bg-white"
                                                onClick={() => updateGrade(index, 'feedback', data.grades[index]?.feedback ? '' : 'Checked')}
                                                aria-label="Toggle feedback"
                                            >
                                                <MessageSquareText className="size-3.5" />
                                            </button>

                                            {submittedFile ? (
                                                <a
                                                    href={submittedFile}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="flex size-8 items-center justify-center rounded-full bg-white text-slate-700"
                                                    aria-label="Open submission file"
                                                >
                                                    <FileText className="size-3.5" />
                                                </a>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="flex size-8 items-center justify-center rounded-full bg-white text-slate-300"
                                                    aria-label="No submission file"
                                                    disabled
                                                >
                                                    <FileText className="size-3.5" />
                                                </button>
                                            )}

                                            <span
                                                className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                                                    checked
                                                        ? 'bg-green-600 text-white'
                                                        : submitted
                                                          ? 'bg-blue text-white'
                                                          : 'bg-slate-200 text-slate-600'
                                                }`}
                                            >
                                                {statusText}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </form>
            </div>
        </InstructorClassroomLayout>
    );
}
