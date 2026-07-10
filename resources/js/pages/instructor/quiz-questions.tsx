import QuizController from '@/actions/App/Http/Controllers/QuizController';
import InputError from '@/components/input-error';
import CreateQuestionModal from '@/components/instructor/create-question-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import { cn, QUESTION_TYPES } from '@/lib/utils';
import type { Quiz, QuizQuestion, Section } from '@/types';
import { Form, Link, router } from '@inertiajs/react';
import { Check, ChevronLeft, ChevronRight, FileSpreadsheet, Info, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { QuestionPreview } from './quiz-question-preview';
import { useConfirmAction } from '@/components/context/confirm-action-context';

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

function Stepper({
    activeStep,
}: {
    activeStep: 'header' | 'questions' | 'finalize';
}) {
    const steps = [
        { key: 'header', label: 'Header' },
        { key: 'questions', label: 'Questions' },
        { key: 'finalize', label: 'Finalize' },
    ] as const;

    const activeIndex = steps.findIndex((s) => s.key === activeStep);

    return (
        <div className="mb-8">
            <div className="flex items-center w-full">
                {steps.map((step, index) => {
                    const isActive = step.key === activeStep;
                    const isComplete = index < activeIndex;

                    return (
                        <div key={step.key} className={cn("flex items-center", step.key != "finalize" && "flex-1")}>
                            <div className="flex items-center gap-3">
                                <div
                                    className={cn(
                                        'flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all',
                                        isComplete &&
                                            'border-emerald-500 bg-emerald-500 text-white',
                                        isActive &&
                                            'border-blue bg-blue text-white shadow-lg shadow-blue/20',
                                        !isActive &&
                                            !isComplete &&
                                            'border-slate-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-slate-500 dark:text-neutral-400',
                                    )}
                                >
                                    {isComplete ? (
                                        <Check className="size-5" />
                                    ) : (
                                        index + 1
                                    )}
                                </div>
 
                                <div>
                                    <p
                                        className={cn(
                                            'text-sm font-semibold',
                                            isActive
                                                ? 'text-blue'
                                                : isComplete
                                                  ? 'text-emerald-600'
                                                  : 'text-slate-500 dark:text-neutral-400',
                                        )}
                                    >
                                        {step.label}
                                    </p>
 
                                    <p className="text-xs text-slate-400 dark:text-neutral-500">
                                        Step {index + 1}
                                    </p>
                                </div>
                            </div>
 
                            {index < steps.length - 1 && (
                                <div className="mx-4 flex-1">
                                    <div className="h-1 rounded-full bg-slate-200 dark:bg-neutral-800">
                                        <div
                                            className={cn(
                                                'h-1 rounded-full transition-all duration-500',
                                                index < activeIndex
                                                    ? 'w-full bg-emerald-500'
                                                    : 'w-0',
                                            )}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function QuizCounters({ questions }: { questions: QuizQuestion[] }) {
    const totalScore = questions.reduce((sum, question) => sum + Number(question.points ?? 0), 0);

    const stats = [
        // { label: 'Items', value: questions.length },
        { label: 'Total score', value: totalScore.toLocaleString() }
    ];

    return (
        <div className="flex flex-wrap items-center gap-3">
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className="inline-flex h-9 items-center gap-2 rounded-lg bg-slate-100 dark:bg-neutral-800 px-3 text-sm"
                >
                    <span className="max-w-[6rem] truncate text-slate-400 dark:text-neutral-500">
                        {stat.label}
                    </span>

                    <span className="font-semibold text-slate-800 dark:text-neutral-200">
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

    const { setConfirmActionContent } = useConfirmAction();

    function deleteQuestion(question: QuizQuestion) {
        setConfirmActionContent({
            url: QuizController.destroyQuestion(question.quiz_question_id),
            action: 'Delete',
            message: 'Delete this question?',
        });
    }

    function moveQuestion(question: QuizQuestion, direction: 'up' | 'down') {
        const currentIndex = questions.findIndex((item) => item.quiz_question_id === question.quiz_question_id);
        const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

        if (currentIndex < 0 || targetIndex < 0 || targetIndex >= questions.length) {
            return;
        }

        const reordered = [...questions];
        const [moved] = reordered.splice(currentIndex, 1);
        reordered.splice(targetIndex, 0, moved);

        router.patch(`/quizzes/${quiz.quiz_id}/questions/reorder`, {
            question_ids: reordered.map((item) => item.quiz_question_id),
        }, {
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
            <div className='p-5 h-full flex flex-col'>

                <Stepper activeStep={builderStep} />

                {/* ================= QUESTIONS ================= */}
                {builderStep === 'questions' ? (
                    <>
                        <div className='flex-1'>
                            <div className="mb-5 flex flex-col gap-4 rounded-lg bg-white dark:bg-neutral-900 lg:flex-row lg:items-center lg:justify-between">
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
                            <div className="mt-5 rounded-lg bg-white dark:bg-neutral-900">
                                <QuestionPreview
                                    questions={questions}
                                    onDelete={deleteQuestion}
                                    onMove={moveQuestion}
                                />
                            </div>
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
                        className='h-full flex flex-col'
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className='flex-1'>
                                    <QuizCounters questions={questions} />

                                    <div>
                                        <label className="text-xs text-slate-500 dark:text-neutral-400 font-medium">Total Points</label>
                                        <Input
                                            name="total_points"
                                            type="number"
                                            value={finalPoints}
                                            onChange={(e) => setFinalPoints(e.target.value)}
                                            className="mt-1 h-10 w-full border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-slate-800 dark:text-neutral-200 shadow-none focus-within:ring-blue/50"
                                        />
                                        <InputError message={errors.total_points} />
                                    </div>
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
