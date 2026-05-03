import QuizController from '@/actions/App/Http/Controllers/QuizController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import type { Quiz, Section } from '@/types';
import { Form, Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

interface QuizFormProps {
    section: Section;
    quiz?: Quiz | null;
    assessmentType: string;
    title: string;
}

const TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
const STATUS_OPTIONS = [
    { value: 'draft', label: 'Draft' },
    { value: 'published', label: 'Published' },
    { value: 'closed', label: 'Closed' },
];

function toDateTimeLocal(value?: string | null) {
    if (!value) {
        return '';
    }

    return value.replace(' ', 'T').slice(0, 16);
}

function Stepper({ activeStep }: { activeStep: 'header' | 'questions' | 'finalize' }) {
    const steps = [
        { key: 'header', number: 1, label: 'Header' },
        { key: 'questions', number: 2, label: 'Questions' },
        { key: 'finalize', number: 3, label: 'Finalize' },
    ] as const;

    const activeIndex = steps.findIndex((step) => step.key === activeStep);

    return (
        <div className="my-9 grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-3 text-sm">
            {steps.map((step, index) => {
                const isActive = step.key === activeStep;
                const isComplete = index < activeIndex;

                return (
                    <div key={step.key} className={cn('contents', index === steps.length - 1 && '[&_.step-line]:hidden')}>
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
                        {index < steps.length - 1 && <div className="step-line h-px bg-slate-200" />}
                    </div>
                );
            })}
        </div>
    );
}

export function QuizForm({ section, quiz, assessmentType, title }: QuizFormProps) {
    const baseHref = `/instructor/classes/${section.section_id}/${assessmentType}`;
    const itemLabel = title.toUpperCase();
    const routeDef = quiz ? QuizController.update(quiz.quiz_id) : QuizController.store();

    return (
        <Form action={routeDef.url} method={routeDef.method} options={{ preserveScroll: true }} className="min-h-[640px] p-5">
            {({ processing, errors }) => (
                <>
                    <Stepper activeStep="header" />

                    <input type="hidden" name="section_id" value={section.section_id} />
                    <input type="hidden" name="type" value={quiz?.type ?? assessmentType} />
                    <input type="hidden" name="description" value={quiz?.description ?? ''} />
                    <input type="hidden" name="instructions" value={quiz?.instructions ?? ''} />
                    <input type="hidden" name="attempts_allowed" value={quiz?.attempts_allowed ? String(quiz.attempts_allowed) : ''} />
                    <input type="hidden" name="total_points" value={quiz?.total_points ? String(quiz.total_points) : ''} />
                    <input type="hidden" name="randomize_questions" value={Boolean(quiz?.randomize_questions) ? '1' : '0'} />
                    <input type="hidden" name="show_results_immediately" value={Boolean(quiz?.show_results_immediately) ? '1' : '0'} />

                    <div className="">
                        <div className="grid gap-4 p-5 md:grid-cols-2 lg:grid-cols-3">
                            <div>
                                <label className="text-xs font-medium text-slate-500">
                                    Term <span className="text-red">*</span>
                                </label>
                                <select
                                    name="term"
                                    defaultValue={quiz?.term ?? TERM_OPTIONS[0]}
                                    className="mt-1 h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                >
                                    {TERM_OPTIONS.map((term) => (
                                        <option key={term} value={term}>
                                            {term}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.term} />
                            </div>

                            <div>
                                <label className="text-xs font-medium text-slate-500">
                                    {title} No <span className="text-red">*</span>
                                </label>
                                <input
                                    name="quiz_no"
                                    type="number"
                                    min={1}
                                    defaultValue={quiz?.quiz_no ? String(quiz.quiz_no) : ''}
                                    className="mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                />
                                <InputError message={errors.quiz_no} />
                            </div>

                            <div>
                                <label className="text-xs font-medium text-slate-500">
                                    Result After Days <span className="text-red">*</span>
                                </label>
                                <input
                                    name="show_results_after_days"
                                    type="number"
                                    min={0}
                                    defaultValue={
                                        quiz?.show_results_after_days !== null && quiz?.show_results_after_days !== undefined
                                            ? String(quiz.show_results_after_days)
                                            : ''
                                    }
                                    className="mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                />
                                <InputError message={errors.show_results_after_days} />
                            </div>

                            <div>
                                <label className="text-xs font-medium text-slate-500">
                                    Release Date <span className="text-red">*</span>
                                </label>
                                <input
                                    name="opens_at"
                                    type="datetime-local"
                                    defaultValue={toDateTimeLocal(quiz?.opens_at)}
                                    className="mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                />
                                <InputError message={errors.opens_at} />
                            </div>

                            <div>
                                <label className="text-xs font-medium text-slate-500">
                                    Deadline <span className="text-red">*</span>
                                </label>
                                <input
                                    name="closes_at"
                                    type="datetime-local"
                                    defaultValue={toDateTimeLocal(quiz?.closes_at)}
                                    className="mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                />
                                <InputError message={errors.closes_at} />
                            </div>

                            <div>
                                <label className="text-xs font-medium text-slate-500">
                                    Status <span className="text-red">*</span>
                                </label>
                                <select
                                    name="status"
                                    defaultValue={quiz?.status ?? 'draft'}
                                    className="mt-1 h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                >
                                    {STATUS_OPTIONS.map((status) => (
                                        <option key={status.value} value={status.value}>
                                            {status.label}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.status} />
                            </div>

                            <div>
                                <label className="text-xs font-medium text-slate-500">
                                    Time Limit <span className="text-red">*</span>
                                </label>
                                <input
                                    name="time_limit_minutes"
                                    type="number"
                                    min={0}
                                    defaultValue={quiz?.time_limit_minutes ? String(quiz.time_limit_minutes) : ''}
                                    className="mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                />
                                <InputError message={errors.time_limit_minutes} />
                            </div>

                            <div className="md:col-span-2 lg:col-span-3">
                                <label className="text-xs font-medium text-slate-500">
                                    Title <span className="text-red">*</span>
                                </label>
                                <input
                                    name="title"
                                    defaultValue={quiz?.title ?? ''}
                                    className="mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                />
                                <InputError message={errors.title} />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex gap-3">
                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    Save
                                </Button>

                                <Button type="button" variant="secondary" asChild>
                                    <Link href={baseHref}>
                                        Cancel
                                    </Link>
                                </Button>
                            </div>

                            {quiz ? (
                                <Button asChild variant="outline">
                                    <Link href={`${baseHref}/${quiz.quiz_id}/questions`}>
                                        Next Step
                                        <ChevronRight className="size-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <Button type="button" variant="outline" disabled>
                                    Next Step
                                    <ChevronRight className="size-4" />
                                </Button>
                            )}
                        </div>
                    </div>
                </>
            )}
        </Form>
    );
}
