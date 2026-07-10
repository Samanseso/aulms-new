import QuizController from '@/actions/App/Http/Controllers/QuizController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import type { Quiz, Section } from '@/types';
import { Form, Link } from '@inertiajs/react';
import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Bold,
    CalendarDays,
    Check,
    ChevronRight,
    Code,
    Expand,
    FileText,
    Image,
    Italic,
    Link2,
    List,
    ListOrdered,
    MoreHorizontal,
    Settings2,
    Strikethrough,
    Table,
    Underline,
} from 'lucide-react';
import { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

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

function SectionHeader({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
    return (
        <div className="mb-4 flex items-center gap-2.5">
            <Icon className="size-4 text-slate-500" />
            <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        </div>
    );
}

function Stepper({ activeStep }: { activeStep: 'header' | 'questions' | 'finalize' }) {
    const steps = [
        { key: 'header', label: 'Header' },
        { key: 'questions', label: 'Questions' },
        { key: 'finalize', label: 'Finalize' },
    ] as const;

    const activeIndex = steps.findIndex((s) => s.key === activeStep);

    return (
        <div className="mb-8">
            <div className="flex w-full items-center">
                {steps.map((step, index) => {
                    const isActive = step.key === activeStep;
                    const isComplete = index < activeIndex;

                    return (
                        <div key={step.key} className={cn('flex items-center', step.key != 'finalize' && 'flex-1')}>
                            <div className="flex items-center gap-3">
                                <div
                                    className={cn(
                                        'flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all',
                                        isComplete && 'border-emerald-500 bg-emerald-500 text-white',
                                        isActive && 'border-blue bg-blue shadow-blue/20 text-white shadow-lg',
                                        !isActive && !isComplete && 'border-slate-300 bg-white text-slate-500',
                                    )}
                                >
                                    {isComplete ? <Check className="size-5" /> : index + 1}
                                </div>

                                <div>
                                    <p
                                        className={cn(
                                            'text-sm font-semibold',
                                            isActive ? 'text-blue' : isComplete ? 'text-emerald-600' : 'text-slate-500',
                                        )}
                                    >
                                        {step.label}
                                    </p>

                                    <p className="text-xs text-slate-400">Step {index + 1}</p>
                                </div>
                            </div>

                            {index < steps.length - 1 && (
                                <div className="mx-4 flex-1">
                                    <div className="h-1 rounded-full bg-slate-200">
                                        <div
                                            className={cn(
                                                'h-1 rounded-full transition-all duration-500',
                                                index < activeIndex ? 'w-full bg-emerald-500' : 'w-0',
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

export function QuizForm({ section, quiz, assessmentType, title }: QuizFormProps) {
    const baseHref = `/instructor/classes/${section.section_id}/${assessmentType}`;
    const routeDef = quiz ? QuizController.update(quiz.quiz_id) : QuizController.store();

    const [wordCount, setWordCount] = useState(0);

    const handleInstructionsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const text = e.target.value.trim();
        setWordCount(text ? text.split(/\s+/).length : 0);
    };

    const toolbarGroups = [
        [Bold, Italic, Underline, Strikethrough],
        [List, ListOrdered],
        [AlignLeft, AlignCenter, AlignRight, AlignJustify],
        [Link2, Image, Table, Code],
    ];

    return (
        <Form action={routeDef.url} method={routeDef.method} options={{ preserveScroll: true }} className="flex h-full flex-col p-5">
            {({ processing, errors }) => (
                <>
                    <Stepper activeStep="header" />

                    <input type="hidden" name="section_id" value={section.section_id} />
                    <input type="hidden" name="type" value={quiz?.type ?? assessmentType} />
                    <input type="hidden" name="description" value={quiz?.description ?? ''} />
                    <input type="hidden" name="attempts_allowed" value={quiz?.attempts_allowed ? String(quiz.attempts_allowed) : ''} />
                    <input type="hidden" name="total_points" value={quiz?.total_points ? String(quiz.total_points) : ''} />
                    <input type="hidden" name="randomize_questions" value={Boolean(quiz?.randomize_questions) ? '1' : '0'} />
                    <input type="hidden" name="show_results_immediately" value={Boolean(quiz?.show_results_immediately) ? '1' : '0'} />

                    {/* Two-column body */}
                    <div className="flex min-h-0 flex-1 gap-4 overflow-hidden">
                        {/* ── Left panel ── */}
                        <div className="[&::-webkit-scrollbar-thumb]:transparent flex w-[400px] shrink-0 flex-col gap-0 overflow-y-auto rounded-lg border border-slate-200 py-3 ps-4 pe-3 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded hover:[&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-transparent">
                            {/* Quiz Details */}
                            <div className="pb-5">
                                <SectionHeader icon={Settings2} title={`${title} Details`} />

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Term <span className="text-red-500">*</span>
                                        </Label>
                                        <Select name="term" defaultValue={quiz?.term ?? TERM_OPTIONS[0]}>
                                            <SelectTrigger className="mt-1.5 h-10 text-sm">
                                                <SelectValue placeholder="Select term" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {TERM_OPTIONS.map((term) => (
                                                    <SelectItem key={term} value={term}>
                                                        {term}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.term} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            {title} No. <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="quiz_no"
                                            type="number"
                                            min={1}
                                            defaultValue={quiz?.quiz_no ? String(quiz.quiz_no) : ''}
                                            placeholder="1"
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.quiz_no} />
                                    </div>

                                    <div className="col-span-2">
                                        <Label className="text-xs font-medium text-slate-700">
                                            Title <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="title"
                                            defaultValue={quiz?.title ?? ''}
                                            placeholder={`${title} title`}
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.title} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Time Limit (Minutes) <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="time_limit_minutes"
                                            type="number"
                                            min={0}
                                            defaultValue={quiz?.time_limit_minutes ? String(quiz.time_limit_minutes) : ''}
                                            placeholder="60"
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.time_limit_minutes} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Status <span className="text-red-500">*</span>
                                        </Label>
                                        <Select name="status" defaultValue={quiz?.status ?? 'draft'}>
                                            <SelectTrigger className="mt-1.5 h-10 text-sm">
                                                <SelectValue placeholder="Select status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {STATUS_OPTIONS.map((status) => (
                                                    <SelectItem key={status.value} value={status.value}>
                                                        {status.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.status} />
                                    </div>

                                    <div className="col-span-2">
                                        <Label className="text-xs font-medium text-slate-700">
                                            Result After Days <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="show_results_after_days"
                                            type="number"
                                            min={0}
                                            defaultValue={
                                                quiz?.show_results_after_days !== null && quiz?.show_results_after_days !== undefined
                                                    ? String(quiz.show_results_after_days)
                                                    : ''
                                            }
                                            placeholder="0"
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.show_results_after_days} />
                                    </div>
                                </div>
                            </div>

                            {/* Schedule */}
                            <div className="flex flex-col gap-4">
                                <SectionHeader icon={CalendarDays} title="Schedule" />

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Release Date <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="opens_at"
                                            type="datetime-local"
                                            defaultValue={toDateTimeLocal(quiz?.opens_at)}
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.opens_at} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Deadline <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="closes_at"
                                            type="datetime-local"
                                            defaultValue={toDateTimeLocal(quiz?.closes_at)}
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.closes_at} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── Right panel: Instructions editor ── */}
                        <div className="flex flex-col gap-4">
                            <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-slate-200 bg-white">
                                {/* Editor header */}
                                <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <FileText className="size-4 text-slate-500" />
                                        <span className="text-sm font-semibold text-slate-800">Instructions</span>
                                    </div>
                                    <button
                                        type="button"
                                        className="flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-500 hover:bg-slate-50"
                                    >
                                        <Expand className="size-3.5" />
                                        Expand
                                    </button>
                                </div>

                                {/* Toolbar */}
                                <div className="flex flex-wrap items-center gap-0.5 border-b border-slate-200 bg-slate-50 px-3 py-1.5">
                                    <Select defaultValue="Paragraph">
                                        <SelectTrigger className="mr-1 h-7 w-28 rounded border border-slate-200 bg-white px-2 text-[11px] text-slate-600 shadow-none">
                                            <SelectValue placeholder="Format" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Paragraph">Paragraph</SelectItem>
                                            <SelectItem value="Heading 1">Heading 1</SelectItem>
                                            <SelectItem value="Heading 2">Heading 2</SelectItem>
                                            <SelectItem value="Heading 3">Heading 3</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    {toolbarGroups.map((group, gi) => (
                                        <div key={gi} className="flex items-center">
                                            {gi > 0 && <span className="mx-1 h-4 w-px bg-slate-300" />}
                                            {group.map((Icon, i) => (
                                                <button
                                                    key={i}
                                                    type="button"
                                                    className="flex size-7 items-center justify-center rounded text-slate-500 hover:bg-white hover:text-slate-900"
                                                >
                                                    <Icon className="size-3.5" />
                                                </button>
                                            ))}
                                        </div>
                                    ))}

                                    <span className="mx-1 h-4 w-px bg-slate-300" />
                                    <button
                                        type="button"
                                        className="flex size-7 items-center justify-center rounded text-slate-500 hover:bg-white hover:text-slate-900"
                                    >
                                        <MoreHorizontal className="size-3.5" />
                                    </button>
                                </div>

                                {/* Textarea */}
                                <div className="relative flex flex-1 flex-col">
                                    <textarea
                                        name="instructions"
                                        defaultValue={quiz?.instructions ?? ''}
                                        onChange={handleInstructionsChange}
                                        className="w-full flex-1 resize-none border-0 px-5 py-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:ring-0"
                                        placeholder="Write your instructions here..."
                                    />
                                    <div className="absolute right-4 bottom-3 text-xs text-slate-400">{wordCount} words</div>
                                </div>

                                <InputError message={errors.instructions} className="px-5 pb-2" />
                            </div>

                            {/* Action buttons */}
                            <div className="flex justify-between">
                                <Button type="button" variant="outline" className="h-9 gap-1.5 text-sm" disabled={processing} asChild>
                                    <Link href={baseHref}>Cancel</Link>
                                </Button>

                                <div className="flex gap-2">
                                    <Button type="submit" disabled={processing}>
                                        {processing && <Spinner />}
                                        Save
                                    </Button>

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
                        </div>
                    </div>
                </>
            )}
        </Form>
    );
}
