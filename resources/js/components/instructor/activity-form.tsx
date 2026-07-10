import ActivityController from '@/actions/App/Http/Controllers/ActivityController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import type { Activity, Section } from '@/types';
import { Form, Link } from '@inertiajs/react';
import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Bold,
    CalendarDays,
    Code,
    Expand,
    FileText,
    Image,
    Italic,
    Link2,
    List,
    ListOrdered,
    MoreHorizontal,
    Save,
    Settings2,
    Strikethrough,
    Table,
    Underline,
} from 'lucide-react';
import { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface ActivityFormProps {
    section: Section;
    activity?: Activity | null;
}

const TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];

function toDateTimeLocal(value?: string | null) {
    if (!value) return '';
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

export function ActivityForm({ section, activity }: ActivityFormProps) {
    const [wordCount, setWordCount] = useState(0);

    const routeDef = activity ? ActivityController.update(activity.activity_id) : ActivityController.store();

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
        <Form action={routeDef.url} method={routeDef.method} options={{ preserveScroll: true }} className="flex h-full flex-col">
            {({ processing, errors }) => (
                <>
                    <input type="hidden" name="section_id" value={section.section_id} />
                    <input type="hidden" name="subject_id" value={activity?.subject_id ?? section.subject?.subject_id ?? ''} />
                    <input type="hidden" name="status" value={activity?.status ?? 'published'} />

                    {/* Two-column body */}
                    <div className="flex min-h-0 flex-1 gap-4 overflow-hidden p-5">
                        {/* ── Left panel ── */}
                        <div className="[&::-webkit-scrollbar-thumb]:transparent flex w-[400px] shrink-0 flex-col gap-0 overflow-y-auto rounded-lg border border-slate-200 py-3 ps-4 pe-3 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded hover:[&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-transparent">
                            {/* Activity Details section */}
                            <div className="pb-5">
                                <SectionHeader icon={Settings2} title="Activity Details" />

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Term <span className="text-red-500">*</span>
                                        </Label>
                                        <Select name="term" defaultValue={activity?.term ?? TERM_OPTIONS[0]}>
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
                                            Activity No. <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="activity_no"
                                            type="number"
                                            min={1}
                                            defaultValue={activity?.activity_no ? String(activity.activity_no) : ''}
                                            placeholder="1"
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.activity_no} />
                                    </div>

                                    <div className="col-span-2">
                                        <Label className="text-xs font-medium text-slate-700">
                                            Activity Title <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="title"
                                            defaultValue={activity?.title ?? ''}
                                            placeholder="Activity title"
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.title} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">Total Points</Label>
                                        <Input
                                            name="max_points"
                                            type="number"
                                            min={0}
                                            step={1}
                                            defaultValue={activity?.max_points ? String(activity.max_points) : ''}
                                            placeholder="0"
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.max_points} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">Submission Attempts</Label>
                                        <Input
                                            name="max_attempts"
                                            type="number"
                                            min={1}
                                            step={1}
                                            defaultValue={activity?.max_attempts ? String(activity.max_attempts) : ''}
                                            placeholder="Unlimited"
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <p className="mt-1 text-[11px] text-slate-400">
                                            Leave blank to allow unlimited submissions before the deadline.
                                        </p>
                                        <InputError message={errors.max_attempts} />
                                    </div>
                                </div>
                            </div>

                            {/* Scheduling section */}
                            <div className="flex flex-col gap-4">
                                <SectionHeader icon={CalendarDays} title="Schedule" />

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">Release Date</Label>
                                        <Input
                                            name="release_at"
                                            type="datetime-local"
                                            defaultValue={toDateTimeLocal(activity?.release_at)}
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.release_at} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">Deadline</Label>
                                        <Input
                                            name="due_at"
                                            type="datetime-local"
                                            defaultValue={toDateTimeLocal(activity?.due_at)}
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.due_at} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── Right panel: Instruction editor ── */}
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
                                        defaultValue={activity?.instructions ?? ''}
                                        onChange={handleInstructionsChange}
                                        className="w-full flex-1 resize-none border-0 px-5 py-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:ring-0"
                                        placeholder="Write your activity instructions here..."
                                    />
                                    <div className="absolute right-4 bottom-3 text-xs text-slate-400">{wordCount} words</div>
                                </div>

                                <InputError message={errors.instructions} className="px-5 pb-2" />
                            </div>

                            {/* Action buttons */}
                            <div className="flex justify-between">
                                <Button type="button" variant="outline" className="h-9 gap-1.5 text-sm" disabled={processing} asChild>
                                    <Link href={route('instructor.classes.activity', { section: section.section_id })}>Cancel</Link>
                                </Button>

                                <div className="flex gap-2">
                                    <Button
                                        type="submit"
                                        name="action"
                                        value="draft"
                                        variant="outline"
                                        className="h-9 gap-1.5 text-sm"
                                        disabled={processing}
                                    >
                                        <Save className="size-3.5" />
                                        Save Draft
                                    </Button>

                                    <Button type="submit" name="action" value="publish" disabled={processing}>
                                        {processing && <Spinner />}
                                        {activity ? 'Update Activity' : 'Publish Activity'}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </Form>
    );
}
