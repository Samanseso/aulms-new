import { Button } from '@/components/ui/button';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { Quiz, Section } from '@/types';
import { Link } from '@inertiajs/react';
import { CalendarClock, CalendarDays, Clock, ListPlus } from 'lucide-react';

interface StudentQuizzesPageProps {
    section: Section;
    quizzes: (Quiz & { questions_count?: number })[];
    assessmentType: string;
    title: string;
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function StudentQuizzesPage({ section, quizzes, assessmentType, title }: StudentQuizzesPageProps) {
    const href = `/lms/classes/${section.section_id}/${assessmentType}`;

    return (
        <StudentClassroomLayout section={section} title={title} titleHref={href}>
            <div className="min-h-[640px] p-5">
                {quizzes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-20 text-slate-400">
                        <p className="text-sm">No {title.toLowerCase()} posted yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        {quizzes.map((quiz) => (
                            <article key={quiz.quiz_id} className="rounded-lg bg-slate-100 p-5 shadow-sm">
                                <p className="text-xs text-slate-400">
                                    {quiz.term ?? 'Preliminaries'} · {title} #{quiz.quiz_no}
                                </p>
                                <h2 className="mt-1 truncate text-lg font-semibold text-slate-800">{quiz.title}</h2>

                                <div className="mt-5 space-y-2 text-xs text-slate-500">
                                    <div className="flex items-center gap-2">
                                        <CalendarDays className="size-3.5 text-slate-400" />
                                        <span className="w-20 text-slate-400">Release</span>
                                        <span>{formatDate(quiz.opens_at)}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CalendarClock className="size-3.5 text-slate-400" />
                                        <span className="w-20 text-slate-400">Deadline</span>
                                        <span>{formatDate(quiz.closes_at)}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="size-3.5 text-slate-400" />
                                        <span className="w-20 text-slate-400">Time Limit</span>
                                        <span>{quiz.time_limit_minutes ? `${quiz.time_limit_minutes} mins` : '-'}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <ListPlus className="size-3.5 text-slate-400" />
                                        <span className="w-20 text-slate-400">Questions</span>
                                        <span>{quiz.questions_count ?? quiz.questions?.length ?? 0}</span>
                                    </div>
                                </div>

                                <div className="mt-5">
                                    <Button asChild>
                                        <Link href={`${href}/${quiz.quiz_id}`}>Open {title}</Link>
                                    </Button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </StudentClassroomLayout>
    );
}
