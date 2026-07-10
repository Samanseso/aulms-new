import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem, Section } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import {
    BookOpen,
    ClipboardCheck,
    FilePenLine,
    FileQuestion,
    ListChecks,
    MessageSquareText,
    Pencil,
    ScrollText,
    Users,
    Video,
    X,
} from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';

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

    const [isEditing, setIsEditing] = useState(false);
    const [editUrl, setEditUrl] = useState(section.meeting_url ?? '');
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        setEditUrl(section.meeting_url ?? '');
    }, [section.meeting_url]);

    const handleSaveMeetingUrl = () => {
        setError('');
        setIsSaving(true);

        router.put(
            route('section.update_meeting', section.section_id),
            { meeting_url: editUrl },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setIsEditing(false);
                    setIsSaving(false);
                },
                onError: (errors) => {
                    setError(errors.meeting_url ?? 'An error occurred.');
                    setIsSaving(false);
                },
            },
        );
    };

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
        { label: 'Activity', href: `${baseHref}/activity`, icon: FilePenLine },
        { label: 'Performance Tasks', href: `${baseHref}/performance-tasks`, icon: ListChecks },
        { label: 'Quiz', href: `${baseHref}/quiz`, icon: ScrollText },
        { label: 'Exam', href: `${baseHref}/exam`, icon: FileQuestion },
        { label: 'Forum', href: `${baseHref}/forum`, icon: MessageSquareText },
        { label: 'Meeting Link', href: section.meeting_url ?? '', icon: Video, external: true },
    ];

    const utilityTabs = [
        { label: 'Class List', href: `${baseHref}/class-list`, icon: Users },
        // { label: 'Student Progress', href: `${baseHref}/student-progress`, icon: TrendingUp },
    ];

    function isActive(href: string) {
        return currentPath === href || currentPath.startsWith(`${href}/`);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${section.code} ${title}${actionTitle ? ` ${actionTitle}` : ''}`} />

            <div className="h-full px-4 py-4">
                <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white lg:flex-row dark:border-neutral-800 dark:bg-neutral-900">
                    {/* LEFT NAV */}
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
                                    {primaryTabs.map((item) => {
                                        if ('external' in item && item.external) {
                                            const hasLink = Boolean(item.href);
                                            return (
                                                <div key={item.label} className="flex gap-1">
                                                    <div className="w-2" />
                                                    <div className="group/meet me-3 flex flex-1 items-center justify-between rounded-md pr-2 transition hover:bg-slate-100 dark:hover:bg-neutral-800">
                                                        {hasLink ? (
                                                            <a
                                                                href={item.href}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="dark:text-neutral-450 flex flex-1 items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:text-slate-600 dark:hover:text-neutral-200"
                                                            >
                                                                <item.icon className="size-4" />
                                                                <span>{item.label}</span>
                                                            </a>
                                                        ) : (
                                                            <button
                                                                type="button"
                                                                onClick={() => setIsEditing(true)}
                                                                className="flex flex-1 cursor-pointer items-center gap-2 px-3 py-2 text-sm font-medium text-slate-400 dark:text-neutral-500"
                                                            >
                                                                <item.icon className="size-4 text-slate-300 dark:text-neutral-600" />
                                                                <span>
                                                                    {item.label} <span className="text-[10px] italic">(Not set)</span>
                                                                </span>
                                                            </button>
                                                        )}
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                e.stopPropagation();
                                                                setIsEditing(true);
                                                            }}
                                                            className="flex size-7 cursor-pointer items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-700 dark:text-neutral-500 dark:hover:bg-neutral-700 dark:hover:text-neutral-200"
                                                            tooltip="Edit Meeting Link"
                                                        >
                                                            <Pencil className="size-3.5" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            );
                                        }

                                        const active = isActive(item.href);

                                        return (
                                            <div key={item.label} className="flex gap-1">
                                                <div className={cn('w-2', active && 'bg-blue/70 rounded-e')} />
                                                <Link
                                                    key={item.label}
                                                    href={item.href}
                                                    className={[
                                                        'me-3 flex flex-1 items-center gap-2 rounded-md px-3 py-2 text-sm transition',
                                                        !active &&
                                                            'text-slate-600 hover:bg-slate-100 hover:text-slate-600 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-200',
                                                    ].join(' ')}
                                                >
                                                    <item.icon className="size-4" />
                                                    <span>{item.label}</span>
                                                </Link>
                                            </div>
                                        );
                                    })}

                                    <div className="my-2 border-t border-slate-200 dark:border-neutral-800" />

                                    {utilityTabs.map((item) => {
                                        const active = isActive(item.href);

                                        return (
                                            <div key={item.label} className="flex gap-1">
                                                <div className={cn('w-2', active && 'bg-blue/70 rounded-e')} />
                                                <Link
                                                    key={item.label}
                                                    href={item.href}
                                                    className={[
                                                        'me-3 flex flex-1 items-center gap-2 rounded-md px-3 py-2 text-sm transition',
                                                        !active &&
                                                            'text-slate-600 hover:bg-slate-100 hover:text-slate-600 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-200',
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
                                <div className="my-2 border-t border-slate-200 dark:border-neutral-800" />
                                <Link
                                    href="/my-classes"
                                    className="mx-3 mb-3 flex items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 transition hover:bg-red-50 dark:hover:bg-red-950/20"
                                >
                                    <X className="size-4" />
                                    <span>Close Workspace</span>
                                </Link>
                            </div>
                        </div>
                    </aside>

                    {/* RIGHT CONTENT */}
                    <main className="max-h-[calc(100vh-114px)] min-h-0 flex-1 overflow-auto rounded-r-lg p-5 [&::-webkit-scrollbar]:w-0">
                        {children}
                    </main>
                </div>
            </div>
            {/* Edit Meeting Link Modal */}
            <Dialog
                open={isEditing}
                onOpenChange={(open) => {
                    if (!open) {
                        setIsEditing(false);
                        setError('');
                        setEditUrl(section.meeting_url ?? '');
                    }
                }}
            >
                <DialogContent className="border-neutral-200 bg-white sm:max-w-md dark:border-neutral-800 dark:bg-neutral-900">
                    <DialogHeader>
                        <DialogTitle>Edit Meeting Link</DialogTitle>
                        <DialogDescription className="text-slate-500 dark:text-neutral-400">
                            Configure the meeting link for <strong>{section.code}</strong>.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-2">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-500 dark:text-neutral-400">Google Meet URL</label>
                            <Input
                                value={editUrl}
                                onChange={(e) => setEditUrl(e.target.value)}
                                placeholder="https://meet.google.com/abc-defg-hij"
                                className="focus-visible:ring-blue/50 h-10 border-slate-200 bg-white text-sm text-slate-800 shadow-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200"
                                disabled={isSaving}
                                autoFocus
                            />
                            {error && <p className="dark:text-rose-455 text-xs leading-tight text-rose-500">{error}</p>}
                        </div>
                    </div>

                    <DialogFooter className="border-t border-slate-100 pt-4 dark:border-neutral-800">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setIsEditing(false);
                                setError('');
                                setEditUrl(section.meeting_url ?? '');
                            }}
                            disabled={isSaving}
                        >
                            Cancel
                        </Button>
                        <Button onClick={handleSaveMeetingUrl} disabled={isSaving}>
                            {isSaving && <Spinner className="size-4" />}
                            Save Link
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
