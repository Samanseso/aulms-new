import ActivityController from '@/actions/App/Http/Controllers/ActivityController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import type { Activity, Section } from '@/types';
import { Form, Link } from '@inertiajs/react';
import { AlignLeft, Bold, FileText, Italic, List, ListOrdered, Underline } from 'lucide-react';

interface ActivityFormProps {
    section: Section;
    activity?: Activity | null;
}

const TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];

function toDateTimeLocal(value?: string | null) {
    if (!value) {
        return '';
    }

    return value.replace(' ', 'T').slice(0, 16);
}

export function ActivityForm({ section, activity }: ActivityFormProps) {
    const toolbar = [Bold, Italic, Underline, List, ListOrdered, AlignLeft, FileText];
    const routeDef = activity ? ActivityController.update(activity.activity_id) : ActivityController.store();

    return (
        <Form action={routeDef.url} method={routeDef.method} options={{ preserveScroll: true }} className="relative min-h-[720px] rounded-sm bg-white p-5 shadow-sm">
            {({ processing, errors }) => (
                <>
                    <div className="pb-8">
                        <input type="hidden" name="section_id" value={section.section_id} />
                        <input type="hidden" name="subject_id" value={activity?.subject_id ?? section.subject?.subject_id ?? ''} />
                        <input type="hidden" name="status" value={activity?.status ?? 'published'} />

                        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_2fr_1fr]">
                            <div>
                                <label className="text-xs font-medium uppercase text-slate-500">
                                    Term <span className="text-red">*</span>
                                </label>
                                <select
                                    name="term"
                                    defaultValue={activity?.term ?? TERM_OPTIONS[0]}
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
                                <label className="text-xs font-medium uppercase text-slate-500">
                                    Activity No. <span className="text-red">*</span>
                                </label>
                                <input
                                    name="activity_no"
                                    type="number"
                                    min={1}
                                    defaultValue={activity?.activity_no ? String(activity.activity_no) : ''}
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.activity_no} />
                            </div>

                            <div>
                                <label className="text-xs font-medium uppercase text-slate-500">
                                    Activity Title <span className="text-red">*</span>
                                </label>
                                <input
                                    name="title"
                                    defaultValue={activity?.title ?? ''}
                                    placeholder="Written activity title"
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.title} />
                            </div>

                            <div>
                                <label className="text-xs font-medium uppercase text-slate-500">Total Points</label>
                                <input
                                    name="max_points"
                                    type="number"
                                    min={0}
                                    step={1}
                                    defaultValue={activity?.max_points ? String(activity.max_points) : ''}
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.max_points} />
                            </div>
                        </div>

                        <div className="mt-5">
                            <label className="text-xs font-medium uppercase text-slate-500">Instruction</label>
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
                                    <span className="text-xs text-slate-500">Normal</span>
                                </div>
                                <textarea
                                    name="instructions"
                                    defaultValue={activity?.instructions ?? ''}
                                    rows={14}
                                    className="min-h-80 w-full resize-y border-0 px-4 py-4 text-sm outline-none focus:ring-0"
                                    placeholder="Input written activity instructions"
                                />
                            </div>
                            <InputError message={errors.instructions} />
                        </div>

                        <div className="mt-5 grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="text-xs font-medium uppercase text-slate-500">Release Date</label>
                                <input
                                    name="release_at"
                                    type="datetime-local"
                                    defaultValue={toDateTimeLocal(activity?.release_at)}
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.release_at} />
                            </div>

                            <div>
                                <label className="text-xs font-medium uppercase text-slate-500">Deadline</label>
                                <input
                                    name="due_at"
                                    type="datetime-local"
                                    defaultValue={toDateTimeLocal(activity?.due_at)}
                                    className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <InputError message={errors.due_at} />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border-t border-slate-200 bg-white px-5 py-4">
                        <Button type="submit" disabled={processing} className="min-w-24">
                            {processing && <Spinner />}
                            {activity ? 'Update' : 'Submit'}
                        </Button>


                        <Button type="button" variant="secondary" asChild>
                            <Link href={route("instructor.classes.written-works", { section: section.section_id })}>
                                Cancel
                            </Link>
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
