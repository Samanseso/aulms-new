import { EmptyTableState } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, Section } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { BookOpen, Clock3, Video } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'My Classes', href: '/lms/my-classes' }];

function subjectDescription(section: Section) {
    return section.subject?.name ?? section.subject?.code ?? 'Subject details';
}

export default function StudentMyClassesPage({ sections }: { sections: Section[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Classes" />

            <div className="min-h-[calc(100vh-112px)] p-5 pb-24">
                {sections.length === 0 ? (
                    <EmptyTableState message="No enrolled classes yet." />
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {sections.map((section) => (
                            <article key={section.section_id} className="group flex flex-col overflow-hidden rounded-lg bg-slate-100 dark:bg-neutral-800 shadow-sm">
                                <Link href={`/lms/classes/${section.section_id}/lessons`} className="block">
                                    <div className="relative h-40 overflow-hidden bg-slate-200 dark:bg-neutral-900">
                                        <img
                                            src="/assets/images/module-bg.jpg"
                                            alt=""
                                            className="h-full w-full object-cover transition duration-300 group-hover:scale-103 opacity-90 dark:opacity-75"
                                        />
                                    </div>

                                    <div className="px-5 pt-5 pb-4">
                                        <h3 className="truncate font-semibold text-slate-800 dark:text-neutral-200">{section.code}</h3>
                                        <p className="mt-1 truncate text-sm text-slate-500 dark:text-neutral-400">{subjectDescription(section)}</p>

                                        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400">
                                            <Clock3 className="size-3.5 text-slate-400 dark:text-neutral-500" />
                                            <span className="truncate">
                                                {section.schedule || 'No schedule'} {section.meeting_starts_at || ''}
                                                {section.meeting_ends_at ? `-${section.meeting_ends_at}` : ''}
                                            </span>
                                        </div>
                                    </div>
                                </Link>

                                <div className="mt-auto flex items-center justify-end gap-2 border-t border-slate-300 dark:border-neutral-700 px-5 py-3">
                                    {section.meeting_url && (
                                        <Button asChild size="icon" tooltip="Open meeting" className="rounded-full bg-[#46bfd3] hover:bg-[#2faabe]">
                                            <a href={section.meeting_url} target="_blank" rel="noreferrer" aria-label="Open meeting">
                                                <Video className="size-4" />
                                            </a>
                                        </Button>
                                    )}

                                    <Button asChild>
                                        <Link href={`/lms/classes/${section.section_id}/lessons`}>
                                            <BookOpen className="size-4" />
                                            Open Class
                                        </Link>
                                    </Button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
