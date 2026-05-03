import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { Quiz, QuizQuestion, QuizResponse, Section } from '@/types';
import { Form, router } from '@inertiajs/react';
import { CalendarClock, CalendarDays, Clock, ListPlus } from 'lucide-react';

interface StudentQuizDetailPageProps {
    section: Section;
    quiz: Quiz;
    questions: QuizQuestion[];
    response?: QuizResponse | null;
    attemptsCount: number;
    assessmentType: string;
    title: string;
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function cleanText(value?: string | null) {
    return value?.replace(/<[^>]+>/g, '').trim() || 'No instructions provided.';
}

function totalPoints(questions: QuizQuestion[]) {
    return questions.reduce((sum, question) => sum + Number(question.points ?? 0), 0);
}

function QuestionInput({ question }: { question: QuizQuestion }) {
    const fieldName = `answers[${question.quiz_question_id}]`;

    if (question.question_type === 'multiple_choice') {
        return (
            <div className="space-y-2">
                {(question.options ?? []).map((option, index) => (
                    <label key={`${question.quiz_question_id}-${index}`} className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm text-slate-700">
                        <input name={fieldName} type="radio" value={option} className="size-4" />
                        {option}
                    </label>
                ))}
            </div>
        );
    }

    if (question.question_type === 'enumeration') {
        const count = Math.max(1, question.answer_key?.length ?? 3);

        return (
            <div className="space-y-2">
                {Array.from({ length: count }).map((_, index) => (
                    <input
                        key={`${question.quiz_question_id}-${index}`}
                        name={`${fieldName}[]`}
                        placeholder={`Answer ${index + 1}`}
                        className="h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                    />
                ))}
            </div>
        );
    }

    if (question.question_type === 'essay') {
        return (
            <textarea
                name={fieldName}
                rows={8}
                placeholder="Type your answer here..."
                className="w-full rounded-sm border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
            />
        );
    }

    return (
        <input
            name={fieldName}
            placeholder="Type your answer"
            className="h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
        />
    );
}

export default function StudentQuizDetailPage({ section, quiz, questions, response, attemptsCount, assessmentType, title }: StudentQuizDetailPageProps) {
    const href = `/lms/classes/${section.section_id}/${assessmentType}`;
    const allowedAttempts = Math.max(1, Number(quiz.attempts_allowed ?? 1));
    const canAnswer = attemptsCount < allowedAttempts && questions.length > 0;
    const points = Number(quiz.total_points ?? totalPoints(questions));

    return (
        <StudentClassroomLayout section={section} title={title} titleHref={href} actionTitle="Details">
            <div className="min-h-[640px] p-5">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="text-xs text-slate-400">
                            {quiz.term ?? 'Preliminaries'} · {title} #{quiz.quiz_no}
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold text-slate-900">{quiz.title}</h1>
                    </div>
                    <Button variant="secondary" onClick={() => router.visit(href)}>Back to {title}</Button>
                </div>

                <section className="mb-5 rounded-lg bg-slate-100 p-5 shadow-sm">
                    <div className="grid gap-3 text-sm text-slate-600 md:grid-cols-4">
                        <div className="flex items-center gap-2">
                            <CalendarDays className="size-4 text-slate-400" />
                            <span>{formatDate(quiz.opens_at)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CalendarClock className="size-4 text-slate-400" />
                            <span>{formatDate(quiz.closes_at)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="size-4 text-slate-400" />
                            <span>{quiz.time_limit_minutes ? `${quiz.time_limit_minutes} mins` : '-'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ListPlus className="size-4 text-slate-400" />
                            <span>{points} pts</span>
                        </div>
                    </div>
                    <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-700">{cleanText(quiz.instructions || quiz.description)}</p>
                </section>

                {response && (
                    <section className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-800">
                        <p className="font-semibold">Submitted</p>
                        <p className="mt-1">Score: {response.score ?? '-'} / {points}</p>
                    </section>
                )}

                <Form action={`/lms/classes/${section.section_id}/${assessmentType}/${quiz.quiz_id}`} method="post" options={{ preserveScroll: true }}>
                    {({ processing, errors }) => (
                        <>
                            <InputError message={errors.answers} />

                            <div className="space-y-4">
                                {questions.map((question, index) => (
                                    <article key={question.quiz_question_id} className="rounded-lg bg-slate-100 p-5 shadow-sm">
                                        <div className="mb-4 flex items-start justify-between gap-4">
                                            <div>
                                                <p className="text-xs font-semibold uppercase text-blue">{question.question_type.replace('_', ' ')}</p>
                                                <h2 className="mt-1 text-sm font-medium text-slate-800">
                                                    {index + 1}. {question.question_text}
                                                </h2>
                                            </div>
                                            <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-500">{question.points} pts</span>
                                        </div>

                                        {question.media_url && (
                                            <a href={question.media_url} target="_blank" rel="noreferrer" className="mb-4 block text-sm text-blue">
                                                Open attached media
                                            </a>
                                        )}

                                        <QuestionInput question={question} />
                                    </article>
                                ))}
                            </div>

                            <div className="mt-5 flex justify-end">
                                <Button disabled={processing || !canAnswer}>
                                    {processing && <Spinner />}
                                    {canAnswer ? 'Submit Your Answers' : 'No Attempts Available'}
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </StudentClassroomLayout>
    );
}
