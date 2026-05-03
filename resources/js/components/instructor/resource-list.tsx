import { Badge } from '@/components/ui/badge';
import type { ClassResource, Section } from '@/types';
import { Link, router } from '@inertiajs/react';
import { Copy, Download, FileText, LinkIcon, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CopyClassworkDialog } from './copy-classwork-dialog';

interface ResourceListProps {
    resources: ClassResource[];
    sections: Section[];
    section: Section;
}

function formatDate(value?: string | null) {
    if (!value) {
        return '-';
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value.slice(0, 10)
        : date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function statusLabel(value?: string | null) {
    return value === 'published' ? 'Active' : value ? value.charAt(0).toUpperCase() + value.slice(1) : 'Draft';
}

export function ResourceList({ resources, sections, section }: ResourceListProps) {
    const [copyResource, setCopyResource] = useState<ClassResource | null>(null);
    const [search, setSearch] = useState('');
    const baseHref = `/instructor/classes/${section.section_id}/resources`;

    const filteredResources = useMemo(() => {
        const needle = search.trim().toLowerCase();

        if (!needle) {
            return resources;
        }

        return resources.filter((resource) =>
            [resource.title, resource.resource_type, resource.original_name, resource.status].filter(Boolean).join(' ').toLowerCase().includes(needle),
        );
    }, [resources, search]);

    function deleteResource(resource: ClassResource) {
        if (!window.confirm(`Delete "${resource.title}"?`)) {
            return;
        }

        router.delete(route('class-resources.destroy', resource.class_resource_id), {
            preserveScroll: true,
        });
    }

    return (
        <div className="relative min-h-[640px] p-5 pb-24">
            {/* HEADER */}
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search resource..."
                            className="h-10 w-[12rem] rounded-md border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-blue"
                        />
                    </div>
                </div>

                <Link
                    href={`${baseHref}/create`}
                    className="inline-flex items-center gap-2 rounded-md bg-blue px-4 py-2 text-sm text-white"
                >
                    <Plus className="size-4" />
                    Add Resource
                </Link>
            </div>

            {/* EMPTY */}
            {filteredResources.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-20 text-slate-400">
                    <p className="text-sm">No resources found.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredResources.map((resource) => (
                        <div
                            key={resource.class_resource_id}
                            className="flex flex-col rounded-lg bg-slate-100 shadow-sm"
                        >
                            {/* HEADER */}
                            <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-2">
                                <div className="min-w-0 flex-1">
                                    <p className="mb-1 text-xs text-slate-400 capitalize">
                                        {resource.resource_type}
                                    </p>

                                    <p className="truncate font-semibold text-slate-800">
                                        {resource.title}
                                    </p>
                                </div>

                                <span className="rounded-sm bg-[#00443f] px-2 py-1 text-[10px] text-white">
                                    {statusLabel(resource.status)}
                                </span>
                            </div>

                            {/* BODY */}
                            <div className="flex flex-col gap-2 px-5 py-4 text-xs text-slate-500">
                                <div className="flex items-center gap-2">
                                    {resource.resource_type === 'link' ? (
                                        <LinkIcon className="size-3.5 text-slate-400" />
                                    ) : (
                                        <FileText className="size-3.5 text-slate-400" />
                                    )}
                                    <span className="truncate">
                                        {resource.original_name ?? resource.url ?? '-'}
                                    </span>
                                </div>

                                <div>
                                    <span className="text-slate-400">Created: </span>
                                    {formatDate(resource.created_at ?? resource.published_at)}
                                </div>
                            </div>

                            {/* ACTIONS */}
                            <div className="mt-auto flex items-center justify-end gap-2 border-t border-slate-300 px-5 py-3">
                                {resource.url && (
                                    <a
                                        href={resource.url}
                                        target="_blank"
                                        className="flex size-8 items-center justify-center rounded-full bg-slate-600 text-white"
                                    >
                                        <Download className="size-4" />
                                    </a>
                                )}

                                <button
                                    onClick={() => setCopyResource(resource)}
                                    className="flex size-8 items-center justify-center rounded-full bg-blue text-white"
                                >
                                    <Copy className="size-4" />
                                </button>

                                <Link
                                    href={`${baseHref}/${resource.class_resource_id}/edit`}
                                    className="flex size-8 items-center justify-center rounded-full bg-yellow-500 text-white"
                                >
                                    <Pencil className="size-4" />
                                </Link>

                                <button
                                    onClick={() => deleteResource(resource)}
                                    className="flex size-8 items-center justify-center rounded-full bg-rose-500 text-white"
                                >
                                    <Trash2 className="size-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* COPY */}
            {copyResource && (
                <CopyClassworkDialog
                    dialogTitle="COPY RESOURCE"
                    itemTitle={copyResource.title}
                    copyLabel="Resource"
                    routeName="class-resources.copy"
                    routeId={copyResource.class_resource_id}
                    sections={sections}
                    currentSectionId={section.section_id}
                    onOpenChange={(open) => !open && setCopyResource(null)}
                />
            )}
        </div>
    );
}
