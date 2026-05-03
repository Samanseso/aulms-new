import { SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import type { SharedData, Subject } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    ClipboardCheck,
    FilePenLine,
    FileQuestion,
    GraduationCap,
    HelpCircle,
    ListChecks,
    MessageSquareText,
    NotebookTabs,
    ScrollText,
    Users,
} from 'lucide-react';

type ActiveSection = {
    section_id: number;
    code: string;
    subject?: Subject | null;
};

export function InstructorSectionSidebar() {
    const currentUrl = typeof window !== 'undefined' ? window.location.pathname : '';
    const { activeSection } = usePage<SharedData & { activeSection?: ActiveSection }>().props;

    if (!activeSection) {
        return null;
    }

    const baseHref = `/instructor/classes/${activeSection.section_id}`;
    const items = [
        { label: 'Lessons', href: `${baseHref}/lessons`, icon: NotebookTabs },
        { label: 'Attendance', href: `${baseHref}/attendance`, icon: ClipboardCheck },
        { label: 'Written', href: `${baseHref}/written-works`, icon: FilePenLine },
        { label: 'Performance Tasks', href: `${baseHref}/performance-tasks`, icon: ListChecks },
        { label: 'Quiz', href: `${baseHref}/quiz`, icon: ScrollText },
        { label: 'Exam', href: `${baseHref}/exam`, icon: FileQuestion },
        { label: 'Resources', href: `${baseHref}/resources`, icon: FilePenLine },
        { label: 'Forum', href: `${baseHref}/forum`, icon: MessageSquareText },
        { label: 'Class List', href: `${baseHref}/class-list`, icon: Users },
        { label: 'Student Progress', href: `${baseHref}/student-progress`, icon: GraduationCap },
        { label: 'Class Record', href: `${baseHref}/class-record`, icon: ClipboardCheck },
        { label: 'Support', href: `${baseHref}/support`, icon: HelpCircle },
    ];

    return (
        <>
            <SidebarGroupLabel className="mt-5">Selected Class</SidebarGroupLabel>
            <div className="mb-2 rounded-md border border-slate-200 bg-white px-3 py-2">
                <p className="truncate text-xs font-semibold text-slate-900">{activeSection.code}</p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500">
                    {activeSection.subject?.code ?? activeSection.subject?.name ?? 'Class workspace'}
                </p>
            </div>
            <SidebarMenu>
                {items.map((item) => (
                    <SidebarMenuItem key={item.label}>
                        <SidebarMenuButton
                            asChild
                            isActive={currentUrl === item.href || currentUrl.startsWith(`${item.href}/`)}
                            tooltip={{ children: item.label }}
                        >
                            <Link href={item.href} prefetch>
                                <item.icon />
                                <span>{item.label}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </>
    );
}
