import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem, Section } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { BookOpen, ClipboardCheck, FilePenLine, FileQuestion, Files, ListChecks, MessageSquareText, ScrollText, Video, X } from 'lucide-react';
import type { ReactNode } from 'react';

interface StudentClassroomLayoutProps {
    children: ReactNode;
    section: Section;
    title: string;
    actionTitle?: string;
    titleHref?: string;
}

export default function StudentClassroomLayout({ children, section, title, actionTitle, titleHref }: StudentClassroomLayoutProps) {
    const sectionHref = `/lms/classes/${section.section_id}/lessons`;
    const contentHref = titleHref ?? sectionHref;
    const baseHref = `/lms/classes/${section.section_id}`;
    const currentPath = typeof window !== 'undefined' ? window.location.pathname : contentHref;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'My Classes', href: '/lms/my-classes' },
        { title: section.code, href: sectionHref },
        { title, href: contentHref },
    ];

    if (actionTitle) {
        breadcrumbs.push({ title: actionTitle, href: typeof window !== 'undefined' ? window.location.pathname : contentHref });
    }

    const tabs = [
        { label: 'Lessons', href: `${baseHref}/lessons`, icon: BookOpen },
        { label: 'Activities', href: `${baseHref}/activity`, icon: FilePenLine },
        { label: 'Performance Tasks', href: `${baseHref}/performance-tasks`, icon: ListChecks },
        { label: 'Quiz', href: `${baseHref}/quiz`, icon: ScrollText },
        { label: 'Exam', href: `${baseHref}/exam`, icon: FileQuestion },
        { label: 'Attendance', href: `${baseHref}/attendance`, icon: ClipboardCheck },
        { label: 'Forum', href: `${baseHref}/forum`, icon: MessageSquareText },
        { label: 'Resources', href: `${baseHref}/resources`, icon: Files },
        { label: 'Meeting Link', href: section.meeting_url ?? '', icon: Video, external: true },
    ];

    function isActive(href: string) {
        return currentPath === href || currentPath.startsWith(`${href}/`);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${section.code} ${title}${actionTitle ? ` ${actionTitle}` : ''}`} />

            <div className="px-4 py-4">
                <div className="flex flex-col gap-2 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 lg:flex-row">
                    <aside className="h-[calc(100vh-120px)] w-full shrink-0 lg:w-60">
                        <div className="flex h-full flex-col justify-between rounded-l-lg">
                            <div>
                                <div className="p-6">
                                    <h2 className="truncate text-lg font-semibold text-slate-800 dark:text-neutral-200">{section.code}</h2>
                                    <p className="truncate text-xs text-slate-500 dark:text-neutral-400">
                                        {section.subject?.name ?? section.subject?.code ?? 'Class workspace'}
                                    </p>
                                </div>

                                <nav className="flex h-full flex-col gap-1">
                                    {tabs.map((item) => {
                                        if ('external' in item && item.external) {
                                            const hasLink = Boolean(item.href);
                                            return (
                                                <div key={item.label} className="flex gap-1">
                                                    <div className="w-2" />
                                                    {hasLink ? (
                                                        <a
                                                            href={item.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="me-3 flex flex-1 items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-600 dark:text-neutral-400 transition hover:bg-slate-100 dark:hover:bg-neutral-800 hover:text-slate-600 dark:hover:text-neutral-200"
                                                        >
                                                            <item.icon className="size-4" />
                                                            <span>{item.label}</span>
                                                        </a>
                                                    ) : (
                                                        <div
                                                            className="me-3 flex flex-1 cursor-not-allowed items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-400 dark:text-neutral-500 opacity-60 select-none"
                                                            title="No meeting link configured by instructor"
                                                        >
                                                            <item.icon className="size-4 text-slate-300 dark:text-neutral-600" />
                                                            <span>
                                                                {item.label} <span className="text-[10px] italic">(Not set)</span>
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        }

                                        const active = isActive(item.href);

                                        return (
                                            <div key={item.label} className="flex gap-1">
                                                <div className={cn('w-2', active && 'bg-blue/70 rounded-e')} />
                                                <Link
                                                    href={item.href}
                                                    className={cn(
                                                        'me-3 flex flex-1 items-center gap-2 rounded-md px-3 py-2 text-sm transition',
                                                        !active && 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800 hover:text-slate-600 dark:hover:text-neutral-200',
                                                    )}
                                                >
                                                    <item.icon className="size-4" />
                                                    <span>{item.label}</span>
                                                </Link>
                                            </div>
                                        );
                                    })}
                                </nav>
                            </div>

                            <div>
                                <div className="my-2 border-t border-slate-200 dark:border-neutral-800" />
                                <Link
                                    href="/lms/my-classes"
                                    className="mx-3 mb-3 flex items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 transition hover:bg-red-50 dark:hover:bg-red-950/20"
                                >
                                    <X className="size-4" />
                                    <span>Close Workspace</span>
                                </Link>
                            </div>
                        </div>
                    </aside>

                    <main className="max-h-[calc(100vh-120px)] min-h-0 flex-1 overflow-auto rounded-r-lg [&::-webkit-scrollbar]:w-0">{children}</main>
                </div>
            </div>
        </AppLayout>
    );
}
