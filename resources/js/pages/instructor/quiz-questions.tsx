import QuizController from '@/actions/App/Http/Controllers/QuizController';
import InputError from '@/components/input-error';
import CreateQuestionModal from '@/components/instructor/create-question-modal';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import { cn, QUESTION_TYPES } from '@/lib/utils';
import type { Quiz, QuizQuestion, Section } from '@/types';
import { Form, Link, router } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { QuestionPreview } from './quiz-question-preview';

interface QuizQuestionsPageProps {
    section: Section;
    quiz: Quiz;
    questions: QuizQuestion[];
    assessmentType: string;
    title: string;
}

type BuilderStep = 'questions' | 'finalize';

const STATUS_OPTIONS = [
    { value: 'draft', label: 'Draft' },
    { value: 'published', label: 'Published' },
    { value: 'closed', label: 'Closed' },
];

function countByType(questions: QuizQuestion[], type: string) {
    return questions.filter((question) => question.question_type === type).length;
}

function Stepper({ activeStep }: { activeStep: BuilderStep }) {
    const steps = [
        { key: 'header', number: 1, label: 'Header' },
        { key: 'questions', number: 2, label: 'Questions' },
        { key: 'finalize', number: 3, label: 'Finalize' },
    ] as const;

    const activeIndex = activeStep === 'questions' ? 1 : 2;

    return (
        <div className="my-9 grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-3 text-sm">
            {steps.map((step, index) => {
                const isActive = index === activeIndex;
                const isComplete = index < activeIndex;

                return (
                    <div key={step.key} className="contents">
                        <div className="flex items-center gap-3 whitespace-nowrap">
                            <span
                                className={cn(
                                    'flex size-6 items-center justify-center rounded-full text-xs font-semibold text-white',
                                    isActive && 'bg-blue',
                                    isComplete && 'bg-emerald-500',
                                    !isActive && !isComplete && 'bg-slate-500',
                                )}
                            >
                                {step.number}
                            </span>
                            <span className={cn('font-medium text-slate-600', isActive && 'text-blue')}>{step.label}</span>
                        </div>
                        {index < steps.length - 1 && <div className="h-px bg-slate-200" />}
                    </div>
                );
            })}
        </div>
    );
}

function QuizCounters({ questions }: { questions: QuizQuestion[] }) {
    const totalScore = questions.reduce((sum, question) => sum + Number(question.points ?? 0), 0);

    const stats = [
        { label: 'Items', value: questions.length },
        { label: 'Score', value: totalScore.toLocaleString() }
    ];

    return (
        <div className="flex flex-wrap items-center gap-3">
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className="inline-flex h-9 items-center gap-2 rounded-lg bg-slate-100 px-3 text-xs shadow-sm"
                >
                    <span className="max-w-[6rem] truncate text-slate-400">
                        {stat.label}
                    </span>

                    <span className="font-semibold text-slate-800">
                        {stat.value}
                    </span>
                </div>
            ))}
        </div>
    );
}   



export default function QuizQuestionsPage({ section, quiz, questions, assessmentType, title }: QuizQuestionsPageProps) {
    const quizHref = `/instructor/classes/${section.section_id}/${assessmentType}`;
    const totalPoints = useMemo(() => questions.reduce((sum, question) => sum + Number(question.points ?? 0), 0), [questions]);
    const [builderStep, setBuilderStep] = useState<BuilderStep>('questions');
    const [questionModalOpen, setQuestionModalOpen] = useState(false);
    const [finalPoints, setFinalPoints] = useState(() => String(quiz.total_points ?? totalPoints));
    const [finalStatus, setFinalStatus] = useState(() => (quiz.status === 'draft' ? 'published' : quiz.status ?? 'published'));
    const finalizeRoute = QuizController.finalize(quiz.quiz_id);

    function deleteQuestion(question: QuizQuestion) {
        if (!window.confirm('Delete this question?')) {
            return;
        }

        router.delete(QuizController.destroyQuestion(question.quiz_question_id).url, {
            preserveScroll: true,
        });
    }

    return (
        <InstructorClassroomLayout
            section={section}
            title={title}
            titleHref={quizHref}
            actionTitle={builderStep === 'finalize' ? 'Finalize' : 'Questions'}
        >
            <div className="min-h-[640px] p-5">

                <Stepper activeStep={builderStep} />

                {/* ================= QUESTIONS ================= */}
                {builderStep === 'questions' ? (
                    <>
                        <div className="mb-5 flex flex-col gap-4 rounded-lg bg-white lg:flex-row lg:items-center lg:justify-between">
                            <QuizCounters questions={questions} />

                            <Button type="button" onClick={() => setQuestionModalOpen(true)}>
                                <Plus className="size-4" />
                                Add Question
                            </Button>
                        </div>

                        <CreateQuestionModal
                            open={questionModalOpen}
                            setOpen={setQuestionModalOpen}
                            quizId={quiz.quiz_id}
                            questionNumber={questions.length + 1}
                        />

                        {/* PREVIEW */}
                        <div className="mt-5 rounded-lg bg-white">
                            <QuestionPreview
                                questions={questions}
                                onDelete={deleteQuestion}
                            />
                        </div>

                        {/* NAV */}
                        <div className="mt-5 flex justify-between">
                            <Button asChild variant="outline">
                                <Link href={`${quizHref}/${quiz.quiz_id}/edit`}>
                                    <ChevronLeft className="size-4" />
                                    Back
                                </Link>
                            </Button>

                            <Button
                                variant="outline"
                                onClick={() => setBuilderStep('finalize')}
                            >
                                Next
                                <ChevronRight className="size-4" />
                            </Button>
                        </div>
                    </>
                ) : (
                    /* ================= FINALIZE ================= */
                    <Form
                        action={finalizeRoute.url}
                        method={finalizeRoute.method}
                        options={{ preserveScroll: true }}
                        transform={(data) => ({
                            ...data,
                            total_points: data.total_points || String(totalPoints),
                            status: data.status || finalStatus,
                        })}
                        className="space-y-5 rounded-lg bg-white p-5 shadow-sm"
                    >
                        {({ processing, errors }) => (
                            <>
                                <QuizCounters questions={questions} />

                                <div>
                                    <label className="text-xs text-slate-500">Total Points</label>
                                    <input
                                        name="total_points"
                                        type="number"
                                        value={finalPoints}
                                        onChange={(e) => setFinalPoints(e.target.value)}
                                        className="mt-1 h-10 w-full rounded border px-3"
                                    />
                                    <InputError message={errors.total_points} />
                                </div>

                                <div>
                                    <label className="text-xs text-slate-500">Student Access</label>
                                    <select
                                        name="status"
                                        value={finalStatus}
                                        onChange={(e) => setFinalStatus(e.target.value)}
                                        className="mt-1 h-10 w-full rounded border px-3 text-sm text-slate-900"
                                    >
                                        {STATUS_OPTIONS.map((status) => (
                                            <option key={status.value} value={status.value}>
                                                {status.label}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.status} />
                                </div>

                                <div className="flex justify-between">
                                    <Button type="button" variant="outline" onClick={() => setBuilderStep('questions')}>
                                        Back
                                    </Button>

                                    <Button type="submit" disabled={processing}>
                                        {processing && <Spinner />}
                                        Save Final Setup
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                )}
            </div>
        </InstructorClassroomLayout>
    );
}
