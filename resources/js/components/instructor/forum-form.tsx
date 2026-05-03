import ForumTopicController from '@/actions/App/Http/Controllers/ForumTopicController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import type { ForumTopic, Section } from '@/types';
import { Form, Link } from '@inertiajs/react';
import { AlignLeft, Bold, CalendarDays, FileText, Italic, List, ListOrdered, Underline } from 'lucide-react';

interface ForumFormProps {
    section: Section;
    forumTopic?: ForumTopic | null;
}

const TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
const STATUS_OPTIONS = ['draft', 'published', 'closed'];

function toDateTimeLocal(value?: string | null) {
    if (!value) {
        return '';
    }

    return value.replace(' ', 'T').slice(0, 16);
}

export function ForumForm({ section, forumTopic }: ForumFormProps) {
    const toolbar = [Bold, Italic, Underline, List, ListOrdered, AlignLeft, FileText];
    const routeDef = forumTopic ? ForumTopicController.update(forumTopic.forum_topic_id) : ForumTopicController.store();

    return (
        <Form action={routeDef.url} method={routeDef.method} options={{ preserveScroll: true }} className="relative min-h-[720px] rounded-sm bg-white shadow-sm">
            {({ processing, errors }) => (
                <>
                    <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                        <div>
                            <h2 className="text-sm font-semibold text-slate-900">{forumTopic ? 'EDIT FORUM TOPIC' : 'NEW FORUM TOPIC'}</h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Indicates required fields <span className="text-red">*</span>
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 px-5 py-8 lg:grid-cols-2">
                        <input type="hidden" name="section_id" value={section.section_id} />
                        <input type="hidden" name="subject_id" value={forumTopic?.subject_id ?? section.subject?.subject_id ?? ''} />

                        <div className="space-y-5">
                            <div>
                                <label className="text-xs font-medium text-slate-500">
                                    Term <span className="text-red">*</span>
                                </label>
                                <select
                                    name="term"
                                    defaultValue={forumTopic?.term ?? TERM_OPTIONS[0]}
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
                                    Topic no. <span className="text-red">*</span>
                                </label>
                                <input
                                    name="topic_no"
                                    type="number"
                                    min={1}
                                    defaultValue={forumTopic?.topic_no ? String(forumTopic.topic_no) : ''}
                                    placeholder="Topic 1"
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.topic_no} />
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    <CalendarDays className="size-3.5" />
                                    Post Date
                                </label>
                                <input
                                    name="posted_at"
                                    type="datetime-local"
                                    defaultValue={toDateTimeLocal(forumTopic?.posted_at)}
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.posted_at} />
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    <CalendarDays className="size-3.5" />
                                    Close Date
                                </label>
                                <input
                                    name="closes_at"
                                    type="datetime-local"
                                    defaultValue={toDateTimeLocal(forumTopic?.closes_at)}
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.closes_at} />
                            </div>

                            <div>
                                <label className="text-xs font-medium text-slate-500">
                                    Status <span className="text-red">*</span>
                                </label>
                                <select
                                    name="status"
                                    defaultValue={forumTopic?.status ?? 'draft'}
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm text-slate-900 capitalize outline-none focus:ring-2"
                                >
                                    {STATUS_OPTIONS.map((status) => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.status} />
                            </div>
                        </div>

                        <div className="lg:col-span-2">
                            <label className="text-xs font-medium text-slate-500">
                                Title <span className="text-red">*</span>
                            </label>
                            <input
                                name="title"
                                defaultValue={forumTopic?.title ?? ''}
                                placeholder="Discussion topic"
                                className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                            />
                            <InputError message={errors.title} />
                        </div>

                        <div className="lg:col-span-2">
                            <label className="text-xs font-medium text-slate-500">Description</label>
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
                                    defaultValue={forumTopic?.description ?? ''}
                                    rows={10}
                                    className="w-full resize-y border-0 px-4 py-4 text-sm outline-none focus:ring-0"
                                    placeholder="Input the discussion prompt"
                                />
                            </div>
                            <InputError message={errors.description} />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border-t border-slate-200 bg-white px-5 py-4">
                        <Button type="submit" disabled={processing} className="min-w-24">
                            {processing && <Spinner />}
                            Submit
                        </Button>
                        <Button type="button" variant="secondary" asChild>
                            <Link href={route("instructor.classes.forum", { section: section.section_id })}>
                                Cancel
                            </Link>
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
