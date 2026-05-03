import { Button } from '@/components/ui/button';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { ClassResource, Section } from '@/types';
import { CalendarDays, ExternalLink, FileText } from 'lucide-react';

interface StudentResourcesPageProps {
    section: Section;
    resources: ClassResource[];
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function StudentResourcesPage({ section, resources }: StudentResourcesPageProps) {
    const href = `/lms/classes/${section.section_id}/resources`;

    return (
        <StudentClassroomLayout section={section} title="Resources" titleHref={href}>
            <div className="min-h-[640px] p-5">
                {resources.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-20 text-slate-400">
                        <p className="text-sm">No resources uploaded yet.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {resources.map((resource) => (
                            <article key={resource.class_resource_id} className="rounded-lg bg-slate-100 p-5 shadow-sm">
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <p className="text-xs text-slate-400">
                                            {resource.term ?? 'Preliminaries'} · Resource #{resource.resource_no}
                                        </p>
                                        <h2 className="mt-1 text-lg font-semibold text-slate-800">{resource.title}</h2>
                                        {resource.description && <p className="mt-2 text-sm text-slate-600">{resource.description}</p>}
                                    </div>

                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <CalendarDays className="size-3.5 text-slate-400" />
                                        {formatDate(resource.published_at)}
                                    </div>
                                </div>

                                {resource.url && (
                                    <div className="mt-4">
                                        <Button asChild>
                                            <a href={resource.url} target="_blank" rel="noreferrer">
                                                {resource.resource_type === 'link' ? <ExternalLink className="size-4" /> : <FileText className="size-4" />}
                                                {resource.original_name || (resource.resource_type === 'link' ? 'Open link' : 'Open file')}
                                            </a>
                                        </Button>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </StudentClassroomLayout>
    );
}
