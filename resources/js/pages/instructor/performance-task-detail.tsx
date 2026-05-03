import { Button } from '@/components/ui/button';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { PerformanceTask, PerformanceTaskGrade, Section, Student } from '@/types';
import { router, useForm } from '@inertiajs/react';
import { FileText, MessageSquareText, X } from 'lucide-react';
import type { FormEvent } from 'react';

interface PerformanceTaskDetailPageProps {
    section: Section;
    performanceTask: PerformanceTask;
    students: Student[];
    grades: PerformanceTaskGrade[];
}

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

function InfoCard({ label, value }: { label: string; value: any }) {
    return (
        <div className="rounded-lg bg-slate-50 px-5 py-4 shadow-sm">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="mt-1 text-sm text-slate-800">{value}</p>
        </div>
    );
}




export default function PerformanceTaskDetailPage({
    section,
    performanceTask,
    students,
    grades,
}: PerformanceTaskDetailPageProps) {
    const performanceTasksHref = `/instructor/classes/${section.section_id}/performance-tasks`;

    const gradeMap = new Map(grades.map((g) => [g.student_id, g]));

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
    }

    function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('performance-tasks.grades', performanceTask.performance_task_id), {
            preserveScroll: true,
        });
    }

    return (
        <InstructorClassroomLayout
            section={section}
            title="Performance Tasks"
            titleHref={performanceTasksHref}
            actionTitle="Submissions"
        >
            <div className="min-h-[640px] p-5 pb-24">
                {/* HEADER */}
                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                        <p className="text-xs text-slate-400">
                            {performanceTask.term ?? 'Preliminaries'} · Task #{performanceTask.task_no}
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
                            {performanceTask.title}
                        </h1>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button variant="secondary" onClick={() => router.visit(performanceTasksHref)}>
                            Back
                        </Button>

                        <Button className="gap-2 rounded-full bg-rose-500 hover:bg-rose-600">
                            <X className="size-4" />
                            Abandon
                        </Button>
                    </div>
                </div>

                {/* INFO */}
                <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <InfoCard label="Term" value={performanceTask.term} />
                    <InfoCard label="Release" value={formatDate(performanceTask.release_at)} />
                    <InfoCard label="Deadline" value={formatDate(performanceTask.due_at)} />
                    <InfoCard label="Points" value={performanceTask.max_points ?? '-'} />
                </div>

                {/* INSTRUCTIONS */}
                <div className="mb-5 rounded-lg bg-slate-50 px-5 py-4 shadow-sm">
                    <p className="mb-2 text-xs text-slate-400">Instructions</p>
                    <p className="text-sm text-slate-700">{cleanText(performanceTask.instructions)}</p>
                </div>

                {/* SUBMISSIONS */}
                <form onSubmit={submit} className="rounded-lg bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <div>
                            <h2 className="text-sm font-semibold uppercase text-slate-900">
                                Submissions
                            </h2>
                            <p className="text-xs text-slate-400">
                                Grade the students
                            </p>
                        </div>

                        <Button disabled={processing || students.length === 0}>
                            Save Grades
                        </Button>
                    </div>

                    <div className="p-5 space-y-2">
                        {students.length === 0 ? (
                            <p className="text-center text-slate-400 py-10">Empty Record...</p>
                        ) : (
                            students.map((student, index) => {
                                const score = data.grades[index]?.score ?? '';
                                const checked = String(score).trim() !== '';

                                return (
                                    <div
                                        key={student.student_id}
                                        className="flex items-center justify-between rounded-md bg-slate-50 px-4 py-2 text-sm"
                                    >
                                        {/* LEFT */}
                                        <div className="flex items-center gap-3 min-w-0">
                                            <span className="text-xs text-slate-400 w-5">
                                                {index + 1}
                                            </span>

                                            <div className="min-w-0">
                                                <p className="truncate font-medium uppercase text-slate-800">
                                                    {studentName(student)}
                                                </p>
                                                <p className="text-[11px] text-slate-400">
                                                    {student.student_number}
                                                </p>
                                            </div>
                                        </div>

                                        {/* RIGHT */}
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                value={score}
                                                onChange={(e) =>
                                                    updateGrade(index, 'score', e.target.value)
                                                }
                                                className="h-8 w-14 rounded border text-center text-xs"
                                            />

                                            <button
                                                type="button"
                                                className="flex size-8 items-center justify-center rounded-full bg-white"
                                                onClick={() =>
                                                    updateGrade(
                                                        index,
                                                        'feedback',
                                                        data.grades[index]?.feedback ? '' : 'Checked'
                                                    )
                                                }
                                            >
                                                <MessageSquareText className="size-3.5" />
                                            </button>

                                            <button className="flex size-8 items-center justify-center rounded-full bg-white">
                                                <FileText className="size-3.5" />
                                            </button>

                                            <span
                                                className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                                                    checked
                                                        ? 'bg-green-600 text-white'
                                                        : 'bg-slate-200 text-slate-600'
                                                }`}
                                            >
                                                {checked ? 'Checked' : 'Pending'}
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
