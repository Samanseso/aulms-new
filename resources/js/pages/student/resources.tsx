import { EmptyTableState } from '@/components/empty-table-state';
import { TablePagination } from '@/components/table-pagination';
import { Button } from '@/components/ui/button';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { ClassResource, Pagination, Section } from '@/types';
import { CalendarDays, ExternalLink, FileText } from 'lucide-react';

interface StudentResourcesPageProps {
    section: Section;
    resources: ClassResource[] | Pagination<ClassResource[]>;
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function StudentResourcesPage({ section, resources }: StudentResourcesPageProps) {
    const resourceItems = Array.isArray(resources) ? resources : resources.data;
    const pagination = Array.isArray(resources) ? null : resources;
    const href = `/lms/classes/${section.section_id}/resources`;

    return (
        <StudentClassroomLayout section={section} title="Resources" titleHref={href}>
            <div className="min-h-[640px] p-5">
                {resourceItems.length === 0 ? (
                    <EmptyTableState message="No resources uploaded yet." />
                ) : (
                    <div className="space-y-4">
                        {resourceItems.map((resource) => (
                            <article key={resource.class_resource_id} className="rounded-lg bg-slate-100 dark:bg-neutral-800 p-5 shadow-sm">
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <p className="text-xs text-slate-400 dark:text-neutral-500">
                                            {resource.term ?? 'Preliminaries'} · Resource #{resource.resource_no}
                                        </p>
                                        <h2 className="mt-1 text-lg font-semibold text-slate-800 dark:text-neutral-200">{resource.title}</h2>
                                        {resource.description && <p className="mt-2 text-sm text-slate-600 dark:text-neutral-450">{resource.description}</p>}
                                    </div>

                                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400">
                                        <CalendarDays className="size-3.5 text-slate-400 dark:text-neutral-500" />
                                        {formatDate(resource.published_at)}
                                    </div>
                                </div>

                                {resource.url && (
                                    <div className="mt-4">
                                        <Button asChild>
                                            <a href={resource.url} target="_blank" rel="noreferrer">
                                                {resource.resource_type === 'link' ? (
                                                    <ExternalLink className="size-4" />
                                                ) : (
                                                    <FileText className="size-4" />
                                                )}
                                                {resource.original_name || (resource.resource_type === 'link' ? 'Open link' : 'Open file')}
                                            </a>
                                        </Button>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                )}

                {pagination && pagination.last_page > 1 && (
                    <div className="mt-6 flex justify-end">
                        <TablePagination data={pagination} />
                    </div>
                )}
            </div>
        </StudentClassroomLayout>
    );
}
