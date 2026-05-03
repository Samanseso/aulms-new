import PerformanceTaskController from '@/actions/App/Http/Controllers/PerformanceTaskController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import type { PerformanceTask, Rubric, Section } from '@/types';
import { Form, Link } from '@inertiajs/react';
import { AlignLeft, Bold, CalendarDays, FileText, Italic, LinkIcon, List, ListOrdered, Paperclip, Search, Underline, Upload } from 'lucide-react';
import { useState } from 'react';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface PerformanceTaskFormProps {
    section: Section;
    rubrics: Rubric[];
    performanceTask?: PerformanceTask | null;
}

const TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];

function toDateTimeLocal(value?: string | null) {
    if (!value) {
        return '';
    }

    return value.replace(' ', 'T').slice(0, 16);
}

export function PerformanceTaskForm({ section, rubrics, performanceTask }: PerformanceTaskFormProps) {
    const [term, setTerm] = useState(performanceTask?.term ?? TERM_OPTIONS[0]);
    const [useRubric, setUseRubric] = useState(Boolean(performanceTask?.rubric_id));
    const [attachmentName, setAttachmentName] = useState<string | null>(null);
    const toolbar = [Bold, Italic, Underline, List, ListOrdered, AlignLeft, LinkIcon, FileText];
    const routeDef = performanceTask
        ? PerformanceTaskController.update(performanceTask.performance_task_id)
        : PerformanceTaskController.store();
    const formMethod = performanceTask ? 'post' : routeDef.method;

    return (
        <Form action={routeDef.url} method={formMethod} options={{ preserveScroll: true }} className="relative min-h-[720px] bg-white p-5 shadow-sm">
            {({ processing, errors }) => (
                <>
                    <div className="grid gap-x-6 gap-y-5 pb-8 lg:grid-cols-12">
                        {performanceTask && <input type="hidden" name="_method" value="patch" />}
                        <input type="hidden" name="section_id" value={section.section_id} />
                        <input type="hidden" name="subject_id" value={performanceTask?.subject_id ?? section.subject?.subject_id ?? ''} />
                        <input type="hidden" name="term" value={term} />
                        <input type="hidden" name="status" value={performanceTask?.status ?? 'published'} />
                        <input type="hidden" name="allow_late_submission" value={performanceTask?.allow_late_submission ? '1' : '0'} />
                        {!useRubric && <input type="hidden" name="rubric_id" value="" />}

                        <div className="lg:col-span-2">
                            <Label className="text-xs font-medium uppercase text-slate-600">
                                Term <span className="text-red">*</span>
                            </Label>
                            <Select value={term} onValueChange={setTerm}>
                                <SelectTrigger className="mt-2 py-5">
                                    <SelectValue placeholder="Select term" />
                                </SelectTrigger>
                                <SelectContent>
                                    {TERM_OPTIONS.map((termOption) => (
                                        <SelectItem key={termOption} value={termOption}>
                                            {termOption}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.term} />
                        </div>

                        <div className="lg:col-span-2">
                            <Label className="text-xs font-medium uppercase text-slate-600">
                                Perf. Task No. <span className="text-red">*</span>
                            </Label>
                            <input
                                name="task_no"
                                type="number"
                                min={1}
                                defaultValue={performanceTask?.task_no ? String(performanceTask.task_no) : ''}
                                className="mt-2 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                            />
                            <InputError message={errors.task_no} />
                        </div>

                        <div className="lg:col-span-6">
                            <Label className="text-xs font-medium uppercase text-slate-600">
                                Perf. Task Title <span className="text-red">*</span>
                            </Label>
                            <input
                                name="title"
                                defaultValue={performanceTask?.title ?? ''}
                                className="mt-2 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                            />
                            <InputError message={errors.title} />
                        </div>

                        <div className="lg:col-span-2">
                            <Label className="text-xs font-medium uppercase text-slate-600">
                                Total Points <span className="text-red">*</span>
                            </Label>
                            <input
                                name="max_points"
                                type="number"
                                min={0}
                                step={1}
                                defaultValue={performanceTask?.max_points ? String(performanceTask.max_points) : ''}
                                className="mt-2 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                            />
                            <InputError message={errors.max_points} />
                        </div>

                        <div className="lg:col-span-12">
                            <Label className="text-xs font-medium uppercase text-slate-600">
                                Instruction <span className="text-red">*</span>
                            </Label>
                            <div className="mt-2 rounded-sm border border-slate-200">
                                <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-3 py-2">
                                    {toolbar.map((Icon, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            className="flex size-7 items-center justify-center rounded-sm text-slate-500 hover:bg-white hover:text-slate-900"
                                        >
                                            <Icon className="size-4" />
                                        </button>
                                    ))}
                                    <span className="ml-2 text-xs text-slate-500">Styles</span>
                                    <span className="text-xs text-slate-400">|</span>
                                    <span className="text-xs text-slate-500">Format</span>
                                </div>
                                <textarea
                                    name="instructions"
                                    defaultValue={performanceTask?.instructions ?? ''}
                                    rows={14}
                                    className="w-full resize-y border-0 px-4 py-4 text-sm outline-none focus:ring-0"
                                    placeholder="Input the instructions for this performance task"
                                />
                            </div>
                            <InputError message={errors.instructions} />
                        </div>

                        <div className="lg:col-span-4">
                            <Label className="flex items-center gap-2 text-xs font-medium uppercase text-slate-600">
                                <Paperclip className="size-3.5" />
                                Attach File
                            </Label>
                            <Label className="mt-2 flex h-10 cursor-pointer items-center overflow-hidden rounded-sm border border-slate-200 bg-slate-100 text-sm text-slate-500">
                                <span className="flex h-full w-12 items-center justify-center border-r border-slate-200">
                                    <Upload className="size-4 text-slate-600" />
                                </span>
                                <span className="min-w-0 flex-1 truncate px-3">
                                    {attachmentName ?? performanceTask?.files?.[0]?.original_name ?? 'No file chosen'}
                                </span>
                                <input
                                    name="attachment"
                                    type="file"
                                    onChange={(event) => setAttachmentName(event.target.files?.[0]?.name ?? null)}
                                    className="sr-only"
                                />
                            </Label>
                            <InputError message={errors.attachment} />
                        </div>

                        <div className="lg:col-span-4">
                            <Label className="flex items-center gap-2 text-xs font-medium uppercase text-slate-600">
                                <CalendarDays className="size-3.5" />
                                Release Date <span className="text-red">*</span>
                            </Label>
                            <input
                                name="release_at"
                                type="datetime-local"
                                defaultValue={toDateTimeLocal(performanceTask?.release_at)}
                                className="mt-2 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                            />
                            <InputError message={errors.release_at} />
                        </div>

                        <div className="lg:col-span-4">
                            <Label className="flex items-center gap-2 text-xs font-medium uppercase text-slate-600">
                                <CalendarDays className="size-3.5" />
                                Deadline <span className="text-red">*</span>
                            </Label>
                            <input
                                name="due_at"
                                type="datetime-local"
                                defaultValue={toDateTimeLocal(performanceTask?.due_at)}
                                className="mt-2 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                            />
                            <InputError message={errors.due_at} />
                        </div>

                        <div className="lg:col-span-12">
                            <Label className="flex items-center gap-2 text-sm text-slate-600">
                                <input
                                    type="checkbox"
                                    checked={useRubric}
                                    onChange={(event) => setUseRubric(event.target.checked)}
                                    className="size-4 rounded border-slate-300"
                                />
                                Use a rubric for this task.
                            </Label>
                            {useRubric && (
                                <div className="mt-3 max-w-md">
                                    <Label className="mb-2 inline-flex h-9 items-center gap-2 rounded-sm bg-slate-500 px-4 text-sm font-medium text-white">
                                        <Search className="size-4" />
                                        Choose Rubric
                                    </Label>
                                    <select
                                        name="rubric_id"
                                        defaultValue={performanceTask?.rubric_id ?? ''}
                                        className="h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                    >
                                        <option value="">Selected Rubric</option>
                                        {rubrics.map((rubric) => (
                                            <option key={rubric.rubric_id} value={rubric.rubric_id}>
                                                {rubric.title}
                                                {rubric.is_public ? ' (Public)' : ''}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}
                            <InputError message={errors.rubric_id} />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border-t border-slate-200 bg-white py-4">
                        <Button type="submit" disabled={processing} className="min-w-24">
                            {processing && <Spinner />}
                            Submit
                        </Button>
                        <Button type="button" variant="secondary" asChild>
                            <Link href={route("instructor.classes.performance-tasks", { section: section.section_id })}>
                                Cancel
                            </Link>
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
