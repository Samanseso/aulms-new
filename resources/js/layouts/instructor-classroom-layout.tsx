import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem, Section } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    BookOpen,
    ClipboardCheck,
    ClipboardList,
    FilePenLine,
    FileQuestion,
    Files,
    ListChecks,
    MessageSquareText,
    ScrollText,
    TrendingUp,
    Users,
    X,
} from 'lucide-react';
import type { ReactNode } from 'react';

interface InstructorClassroomLayoutProps {
    children: ReactNode;
    section: Section;
    title: string;
    actionTitle?: string;
    titleHref?: string;
}

export default function InstructorClassroomLayout({ children, section, title, actionTitle, titleHref }: InstructorClassroomLayoutProps) {
    const sectionHref = `/instructor/classes/${section.section_id}/lessons`;
    const contentHref = titleHref ?? sectionHref;
    const baseHref = `/instructor/classes/${section.section_id}`;
    const currentPath = typeof window !== 'undefined' ? window.location.pathname : contentHref;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'My Classes', href: '/my-classes' },
        { title: section.code, href: sectionHref },
        { title, href: contentHref },
    ];

    if (actionTitle) {
        breadcrumbs.push({ title: actionTitle, href: typeof window !== 'undefined' ? window.location.pathname : contentHref });
    }

    const primaryTabs = [
        { label: 'Lessons', href: `${baseHref}/lessons`, icon: BookOpen },
        { label: 'Attendance', href: `${baseHref}/attendance`, icon: ClipboardCheck },
        { label: 'Written', href: `${baseHref}/written-works`, icon: FilePenLine },
        { label: 'Performance Tasks', href: `${baseHref}/performance-tasks`, icon: ListChecks },
        { label: 'Quiz', href: `${baseHref}/quiz`, icon: ScrollText },
        { label: 'Exam', href: `${baseHref}/exam`, icon: FileQuestion },
        { label: 'Forum', href: `${baseHref}/forum`, icon: MessageSquareText },
    ];

    const utilityTabs = [
        { label: 'Resources', href: `${baseHref}/resources`, icon: Files },
        // { label: 'Daily Attendance', href: `${baseHref}/attendance`, icon: ClipboardList },
        { label: 'Class List', href: `${baseHref}/class-list`, icon: Users },
        { label: 'Student Progress', href: `${baseHref}/student-progress`, icon: TrendingUp },
    ];

    function isActive(href: string) {
        return currentPath === href || currentPath.startsWith(`${href}/`);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${section.code} ${title}${actionTitle ? ` ${actionTitle}` : ''}`} />

            <div className="px-4 py-4">
                <div className="flex flex-col gap-2 bg-white lg:flex-row border border-slate-200 rounded-lg">
                    {/* LEFT NAV */}
                    <aside className="w-full h-[calc(100vh-120px)] shrink-0 lg:w-60">
                        <div className="flex flex-col justify-between rounded-l-lg h-full">
                            <div>
                                <div className="mb-3 px-6 py-3">
                                    <h2 className="text-lg truncate font-semibold text-slate-800">
                                        {section.code}
                                    </h2>
                                    <p className="truncate text-xs text-slate-500">
                                        {section.subject?.name ?? section.subject?.code ?? 'Class workspace'}
                                    </p>
                                </div>

                                <nav className="flex h-full flex-col gap-1">
                                    {primaryTabs.map((item) => {
                                        const active = isActive(item.href);

                                        return (
                                            <div key={item.label} className='flex gap-1'>
                                                <div className={cn(
                                                    "w-2",
                                                    active && "bg-blue/70 rounded-e"
                                                )} />
                                                <Link
                                                    key={item.label}
                                                    href={item.href}
                                                    className={[
                                                        'flex-1 flex items-center gap-2 rounded-md px-3 py-2 text-sm transition me-3',
                                                        !active && "text-slate-600 hover:bg-slate-100 hover:text-slate-600"
                                                    ].join(' ')}
                                                >
                                                    <item.icon className="size-4" />
                                                    <span>{item.label}</span>
                                                </Link>
                                            </div>
                                        );
                                    })}

                                    <div className="my-2 border-t border-slate-200 " />

                                    {utilityTabs.map((item) => {
                                        const active = isActive(item.href);

                                        return (
                                            <div key={item.label} className='flex gap-1'>
                                                <div className={cn(
                                                    "w-2",
                                                    active && "bg-blue/70 rounded-e"
                                                )} />
                                                <Link
                                                    key={item.label}
                                                    href={item.href}
                                                    className={[
                                                        'flex-1 flex items-center gap-2 rounded-md px-3 py-2 text-sm transition me-3',
                                                        !active && "text-slate-600 hover:bg-slate-100 hover:text-slate-600"
                                                    ].join(' ')}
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
                                <div className="my-2 border-t border-slate-200" />
                                <Link
                                    href="/my-classes"
                                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 transition hover:bg-red-50 mx-3 mb-3"
                                >
                                    <X className="size-4" />
                                    <span>Close Workspace</span>
                                </Link>
                            </div>
                        </div>
                    </aside>

                    {/* RIGHT CONTENT */}
                    <main className="min-h-0 flex-1 overflow-auto rounded-r-lg max-h-[calc(100vh-120px)] [&::-webkit-scrollbar]:w-0">
                        {children}
                    </main>
                </div>
            </div>
        </AppLayout>
    );
}