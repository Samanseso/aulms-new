import LessonController from '@/actions/App/Http/Controllers/LessonController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import type { Lesson, Section } from '@/types';
import { Form, Link } from '@inertiajs/react';
import { AlignLeft, Bold, CalendarDays, CodeXml, FileText, Image, Italic, LinkIcon, List, ListOrdered, Plus, Underline } from 'lucide-react';
import { Input } from '../ui/input';

interface LessonFormProps {
    section: Section;
    lesson?: Lesson | null;
}

const TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];

function toDateTimeLocal(value?: string | null) {
    if (!value) {
        return '';
    }

    return value.replace(' ', 'T').slice(0, 16);
}

export function LessonForm({ section, lesson }: LessonFormProps) {
    const toolbar = [Bold, Italic, Underline, List, ListOrdered, AlignLeft, LinkIcon, Image, FileText];
    const routeDef = lesson ? LessonController.update(lesson.lesson_id) : LessonController.store();
    const formMethod = lesson ? 'post' : routeDef.method;

    return (
        <Form
            action={routeDef.url}
            method={formMethod}
            options={{ preserveScroll: true }}
            className="relative min-h-[720px] rounded-sm bg-white shadow-sm"
        >
            {({ processing, errors }) => (
                <>
                    <div className="grid gap-5 px-5 py-8 lg:grid-cols-2">
                        {lesson && <input type="hidden" name="_method" value="patch" />}
                        <input type="hidden" name="section_id" value={section.section_id} />
                        <input type="hidden" name="subject_id" value={lesson?.subject_id ?? section.subject?.subject_id ?? ''} />

                        <div className="space-y-5">
                            <div>
                                <label className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    Term <span className="text-red">*</span>
                                </label>
                                <select
                                    name="term"
                                    defaultValue={lesson?.term ?? TERM_OPTIONS[0]}
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:ring-2"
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
                                    Lesson no. <span className="text-red">*</span>
                                </label>
                                <input
                                    name="lesson_no"
                                    type="number"
                                    min={1}
                                    defaultValue={lesson?.lesson_no ? String(lesson.lesson_no) : ''}
                                    placeholder="Lesson 1"
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.lesson_no} />
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    <CalendarDays className="size-3.5" />
                                    Publish Date <span className="text-red">*</span>
                                </label>
                                <input
                                    name="published_at"
                                    type="datetime-local"
                                    defaultValue={toDateTimeLocal(lesson?.published_at)}
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.published_at} />
                            </div>

                            <div>
                                <label className="text-xs font-medium text-slate-500">Lesson Material (optional)</label>
                                <input
                                    name="lesson_material"
                                    type="file"
                                    className="mt-1 block h-10 w-full rounded-sm border border-slate-200 bg-slate-50 text-sm text-slate-500 file:mr-4 file:h-full file:border-0 file:bg-slate-200 file:px-4 file:text-sm file:font-medium file:text-slate-700"
                                />
                                <p className="mt-1 text-[11px] text-slate-500">
                                    <span className="text-red font-semibold">NOTE:</span> PDF, MS WORD, EXCEL & POWERPOINT files are allowed with maximum size
                                    of 45MB
                                </p>
                                <InputError message={errors.lesson_material} />
                            </div>
                        </div>

                        <div className="lg:col-span-2">
                            <label className="text-xs font-medium text-slate-500">
                                Title <span className="text-red">*</span>
                            </label>
                            <input
                                name="title"
                                defaultValue={lesson?.title ?? ''}
                                placeholder="Chapter 1"
                                className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                            />
                            <InputError message={errors.title} />
                        </div>

                        <div className="lg:col-span-2">
                            <div className="mb-1 flex flex-wrap items-center gap-3">
                                <label className="text-xs font-medium text-slate-500">Embed Code (optional)</label>
                                <p className="text-[11px] text-slate-500">
                                    <span className="text-red font-semibold">Note:</span> Make sure you already uploaded the video.
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant="secondary"
                                    type="button"
                                    size="icon"
                                    tooltip="Add embed code"
                                >
                                    <CodeXml className="size-4" />
                                </Button>
                                <Input
                                    name="embed_code"
                                    defaultValue={lesson?.embed_code ?? ''}
                                    placeholder="Paste embedded code here..."
                                />
                            </div>
                            <InputError message={errors.embed_code} />
                        </div>

                        <div className="lg:col-span-2">
                            <label className="text-xs font-medium text-slate-500">
                                Description <span className="text-red">*</span>
                            </label>
                            <div className="mt-1 rounded-sm border border-slate-200">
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
                                    name="description"
                                    defaultValue={lesson?.description ?? ''}
                                    rows={10}
                                    className="w-full resize-y border-0 px-4 py-4 text-sm outline-none focus:ring-0"
                                    placeholder="Input a description of the lesson"
                                />
                            </div>
                            <InputError message={errors.description} />
                        </div>
                    </div>

                    <div className="justify-end flex items-center gap-3 border-t border-slate-200 bg-white px-5 py-4">
                        <Button type="button" variant="secondary" asChild>
                            <Link href={route('instructor.classes.lessons', { section: section.section_id })}>
                                Cancel
                            </Link>
                        </Button>
                        <Button type="submit" disabled={processing} className="min-w-24">
                            {processing && <Spinner />}
                            Submit
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
