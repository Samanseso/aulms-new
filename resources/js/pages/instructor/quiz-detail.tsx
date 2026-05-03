import { Button } from '@/components/ui/button';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Quiz, QuizResponse, Section, Student } from '@/types';
import { router } from '@inertiajs/react';
import { CheckCircle2, Clock3, ListChecks } from 'lucide-react';
import type { ReactNode } from 'react';

interface QuizDetailPageProps {
    section: Section;
    quiz: Quiz;
    students: Student[];
    responses: QuizResponse[];
    assessmentType: string;
    title: string;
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

function InfoCard({ label, value }: { label: string; value: ReactNode }) {
    return (
        <div className="rounded-lg bg-slate-50 px-5 py-4 shadow-sm">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="mt-1 text-sm text-slate-800">{value}</p>
        </div>
    );
}

export default function QuizDetailPage({ section, quiz, students, responses, assessmentType, title }: QuizDetailPageProps) {
    const quizzesHref = `/instructor/classes/${section.section_id}/${assessmentType}`;
    const questionsHref = `${quizzesHref}/${quiz.quiz_id}/questions`;
    const responseMap = new Map(responses.map((response) => [response.user_id, response]));
    const totalPoints = Number(quiz.total_points ?? 0);

    return (
        <InstructorClassroomLayout section={section} title={title} titleHref={quizzesHref} actionTitle="Scores">
            <div className="min-h-[640px] p-5 pb-24">
                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                        <p className="text-xs text-slate-400">
                            {quiz.term ?? 'Preliminaries'} - {title} #{quiz.quiz_no}
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold text-slate-900">{quiz.title}</h1>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button variant="secondary" onClick={() => router.visit(quizzesHref)}>
                            Back
                        </Button>

                        <Button className="gap-2 rounded-full bg-[#46bfd3]" onClick={() => router.visit(questionsHref)}>
                            <ListChecks className="size-4" />
                            Questions
                        </Button>
                    </div>
                </div>

                <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <InfoCard label="Term" value={quiz.term} />
                    <InfoCard label="Release" value={formatDate(quiz.opens_at)} />
                    <InfoCard label="Deadline" value={formatDate(quiz.closes_at)} />
                    <InfoCard label="Duration" value={quiz.time_limit_minutes ? `${quiz.time_limit_minutes} mins` : '-'} />
                    <InfoCard label="Points" value={formatNumber(quiz.total_points)} />
                </div>

                <div className="mb-5 rounded-lg bg-slate-50 px-5 py-4 shadow-sm">
                    <p className="mb-2 text-xs text-slate-400">Instructions</p>
                    <p className="text-sm text-slate-700">{cleanText(quiz.instructions || quiz.description)}</p>
                </div>

                <div className="rounded-lg bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <div>
                            <h2 className="text-sm font-semibold uppercase text-slate-900">Quiz Takers</h2>
                            <p className="text-xs text-slate-400">
                                {responses.length} of {students.length} students have a recorded score
                            </p>
                        </div>
                    </div>

                    <div className="space-y-2 p-5">
                        {students.length === 0 ? (
                            <p className="py-10 text-center text-slate-400">Empty Record...</p>
                        ) : (
                            students.map((student, index) => {
                                const response = responseMap.get(student.user_id);
                                const hasScore = response?.score !== null && response?.score !== undefined && response?.score !== '';
                                const score = hasScore ? Number(response?.score) : null;
                                const percent = score !== null && totalPoints > 0 ? Math.round((score / totalPoints) * 100) : null;
                                const statusText = response ? (hasScore ? 'Taken' : 'Submitted') : 'Pending';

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
                                                    {response ? ` - Submitted ${formatDate(response.updated_at ?? response.created_at)}` : ''}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <div className="min-w-24 rounded bg-white px-3 py-1 text-center text-xs font-semibold text-slate-800">
                                                {formatNumber(response?.score)} {totalPoints > 0 ? `/ ${formatNumber(totalPoints)}` : ''}
                                            </div>

                                            <div className="min-w-16 rounded bg-white px-3 py-1 text-center text-xs text-slate-500">
                                                {percent !== null ? `${percent}%` : '-'}
                                            </div>

                                            <div className="min-w-20 rounded bg-white px-3 py-1 text-center text-xs text-slate-500">
                                                {response?.attempts_count ?? 0} attempt{(response?.attempts_count ?? 0) === 1 ? '' : 's'}
                                            </div>

                                            <span
                                                className={`inline-flex min-w-24 items-center justify-center gap-1 rounded px-2 py-1 text-[10px] font-semibold ${
                                                    response
                                                        ? 'bg-green-600 text-white'
                                                        : 'bg-slate-200 text-slate-600'
                                                }`}
                                            >
                                                {response ? <CheckCircle2 className="size-3" /> : <Clock3 className="size-3" />}
                                                {statusText}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </InstructorClassroomLayout>
    );
}
