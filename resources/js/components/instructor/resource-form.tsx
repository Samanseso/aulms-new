import ClassResourceController from '@/actions/App/Http/Controllers/ClassResourceController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import type { ClassResource, Section } from '@/types';
import { Form, Link } from '@inertiajs/react';
import { FileText, LinkIcon, Upload } from 'lucide-react';
import { useState } from 'react';

interface ResourceFormProps {
    section: Section;
    resource?: ClassResource | null;
}

const TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
const TYPE_OPTIONS = [
    { value: 'file', label: 'File' },
    { value: 'link', label: 'Link' },
];
const STATUS_OPTIONS = [
    { value: 'published', label: 'Active' },
    { value: 'draft', label: 'Inactive' },
];

function toDateTimeLocal(value?: string | null) {
    if (!value) {
        return '';
    }

    return value.replace(' ', 'T').slice(0, 16);
}

export function ResourceForm({ section, resource }: ResourceFormProps) {
    const [resourceType, setResourceType] = useState(resource?.resource_type ?? 'file');
    const [resourceFileName, setResourceFileName] = useState<string | null>(null);
    const routeDef = resource ? ClassResourceController.update(resource.class_resource_id) : ClassResourceController.store();
    const formMethod = resource ? 'post' : routeDef.method;

    return (
        <Form action={routeDef.url} method={formMethod} options={{ preserveScroll: true }} className="relative min-h-[560px] bg-white shadow-sm">
            {({ processing, errors }) => (
                <>
                    <div className="flex items-start justify-between px-8 py-10">
                        <h2 className="text-base font-semibold uppercase text-slate-900">{resource ? 'EDIT RESOURCES' : 'NEW RESOURCES'}</h2>
                        <p className="text-xs text-slate-500">
                            Indicates required fields <span className="text-red">*</span>
                        </p>
                    </div>

                    <div className="grid gap-x-5 gap-y-4 px-8 pb-10 lg:grid-cols-12">
                        {resource && <input type="hidden" name="_method" value="patch" />}
                        <input type="hidden" name="section_id" value={section.section_id} />
                        <input type="hidden" name="subject_id" value={resource?.subject_id ?? section.subject?.subject_id ?? ''} />
                        <input type="hidden" name="term" value={resource?.term ?? TERM_OPTIONS[0]} />
                        <input type="hidden" name="resource_no" value={resource?.resource_no ? String(resource.resource_no) : '1'} />
                        <input type="hidden" name="published_at" value={toDateTimeLocal(resource?.published_at)} />

                        <div className="lg:col-span-7">
                            <label className="text-xs font-medium text-slate-500">
                                Title <span className="text-red">*</span>
                            </label>
                            <input
                                name="title"
                                defaultValue={resource?.title ?? ''}
                                className="mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                            />
                            <InputError message={errors.title} />
                        </div>

                        <div className="lg:col-span-4 lg:col-start-9">
                            <label className="text-xs font-medium text-slate-500">
                                Status <span className="text-red">*</span>
                            </label>
                            <select
                                name="status"
                                defaultValue={resource?.status ?? 'published'}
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

                        <div className="lg:col-span-4">
                            <label className="text-xs font-medium text-slate-500">
                                Resource Type <span className="text-red">*</span>
                            </label>
                            <select
                                name="resource_type"
                                value={resourceType}
                                onChange={(event) => setResourceType(event.target.value)}
                                className="mt-1 h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                            >
                                {TYPE_OPTIONS.map((type) => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                            <InputError message={errors.resource_type} />
                        </div>

                        {resourceType === 'link' ? (
                            <div className="lg:col-span-8">
                                <label className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    <LinkIcon className="size-3.5" />
                                    Resource Link <span className="text-red">*</span>
                                </label>
                                <input
                                    name="url"
                                    defaultValue={resource?.url ?? ''}
                                    placeholder="https://..."
                                    className="mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                />
                                <InputError message={errors.url} />
                            </div>
                        ) : (
                            <div className="lg:col-span-8">
                                <label className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    <FileText className="size-3.5" />
                                    Resource Material (File) <span className="text-red">*</span>
                                </label>
                                <label className="mt-1 flex h-10 cursor-pointer items-center overflow-hidden rounded-sm border border-slate-200 bg-slate-100 text-sm text-slate-500">
                                    <span className="flex h-full w-12 items-center justify-center border-r border-slate-200 bg-slate-100">
                                        <Upload className="size-4 text-slate-600" />
                                    </span>
                                    <span className="min-w-0 flex-1 truncate px-3">
                                        {resourceFileName ?? resource?.original_name ?? 'No file chosen'}
                                    </span>
                                    <input
                                        name="resource_file"
                                        type="file"
                                        onChange={(event) => setResourceFileName(event.target.files?.[0]?.name ?? null)}
                                        className="sr-only"
                                    />
                                </label>
                                <p className="mt-1 text-[11px] text-slate-500">
                                    <span className="font-semibold text-red">NOTE:</span> PDF, MS WORD, EXCEL & POWERPOINT files are allowed with maximum size of 45MB
                                </p>
                                <InputError message={errors.resource_file} />
                            </div>
                        )}

                        <div className="lg:col-span-12">
                            <label className="text-xs font-medium text-slate-500">Description</label>
                            <textarea
                                name="description"
                                defaultValue={resource?.description ?? ''}
                                rows={5}
                                className="mt-1 w-full resize-y rounded-sm border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                            />
                            <InputError message={errors.description} />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border-t border-slate-200 bg-white px-8 py-4">
                        <Button type="submit" disabled={processing} className="min-w-24">
                            {processing && <Spinner />}
                            Submit
                        </Button>
                        <Button type="button" variant="secondary" asChild>
                            <Link href={route("instructor.classes.resources", { section: section.section_id })}>
                                Cancel
                            </Link>
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
