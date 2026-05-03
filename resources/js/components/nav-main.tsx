import { InstructorSectionSidebar } from '@/components/instructor/instructor-section-sidebar';
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { useActiveUrl } from '@/hooks/use-active-url';
import { cn } from '@/lib/utils';
import { Section, SharedData, User } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    BookMarked,
    BookText,
    Calendar,
    GraduationCap,
    IdCard,
    KeyRound,
    LayoutGrid,
    LayoutPanelLeft,
    Logs,
    Settings,
    ShieldCheck,
    University,
    UserCog,
    UserIcon,
    Users,
} from 'lucide-react';
import { useState } from 'react';

export function NavMain() {
    const [hovering, setHovering] = useState<boolean | null>(sessionStorage.getItem('hovering-sidebar') ? true : null);
    const currentUrl = typeof window !== 'undefined' ? window.location.pathname : '';
    const { urlIsActive } = useActiveUrl();
    const { auth, instructor_sections, student_sections } = usePage<{
        auth: { user: User };
        instructor_sections: Section[];
        student_sections: Section[];
    }>().props;
    const role = String(auth?.user?.role || '').toLowerCase();
    const isAdmin = role === 'admin' || role === 'administrator';
    const isInstructor = role === 'instructor';
    const isStudent = role === 'student';

    const platformItems = isStudent
        ? [
              { label: 'My Classes', href: '/lms/my-classes', icon: LayoutGrid },
              { label: 'Grades', href: '/lms/grades', icon: GraduationCap },
              { label: 'Profile', href: '/settings/profile', icon: Settings },
              { label: 'Password', href: '/settings/password', icon: KeyRound },
          ]
        : isInstructor
          ? [
                { label: 'My Classes', href: '/my-classes', icon: LayoutGrid },
                // { label: 'Profile', href: '/settings/profile', icon: Settings },
                // { label: 'Password', href: '/settings/password', icon: KeyRound },
            ]
          : [
                { label: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
                { label: 'Profile', href: '/settings/profile', icon: Settings },
                { label: 'Password', href: '/settings/password', icon: KeyRound },
            ];

    const instructorItems = isInstructor
        ? [
              //   { label: 'Teaching Hub', href: '/instructor/my-classes', icon: BookOpenText },
              { label: 'Rubrics', href: '/instructor/rubrics', icon: ShieldCheck },
          ]
        : [];

    const adminUserItems = isAdmin
        ? [
              { label: 'Students', href: '/user/student', icon: UserIcon },
              { label: 'Instructors', href: '/user/instructor', icon: IdCard },
              { label: 'Admin', href: '/user/admin', icon: UserCog },
          ]
        : [];

    const adminAcademicItems = isAdmin
        ? [
              { label: 'Section', href: '/academic/section', icon: Users },
              { label: 'Subjects', href: '/academic/subject', icon: BookMarked },
              { label: 'School Year', href: '/academic/school-year', icon: Calendar },
          ]
        : [];

    const adminUtilityItems = isAdmin
        ? [
              { label: 'Course', href: '/academic/course', icon: GraduationCap },
              { label: 'Department', href: '/utility/department', icon: LayoutPanelLeft },
              { label: 'Branch', href: '/utility/branch', icon: University },
              { label: 'LMS Dashboard', href: '/admin/lms/dashboard', icon: ShieldCheck },
              { label: 'System Logs', href: '/utility/system-logs', icon: Logs },
          ]
          : [];

    const classSections = isStudent ? student_sections ?? [] : isInstructor ? instructor_sections ?? [] : [];
    const classBaseHref = isStudent ? '/lms/classes' : '/instructor/classes';

    return (
        <SidebarGroup
            onMouseEnter={() => {
                sessionStorage.setItem('hovering-sidebar', 'true');
                setHovering(true);
            }}
            onMouseLeave={() => {
                sessionStorage.removeItem('hovering-sidebar');
                setHovering(false);
            }}
            className={cn(
                'scroll-area flex-1 overflow-auto px-2 py-0 [&::-webkit-scrollbar]:w-1.5',
                '[&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-track]:bg-transparent',
                hovering ? '[&::-webkit-scrollbar-thumb]:bg-gray-300' : '[&::-webkit-scrollbar-thumb]:bg-transparent',
            )}
        >
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
                {platformItems.map((item) => (
                    <SidebarMenuItem key={item.label}>
                        <SidebarMenuButton
                            asChild
                            isActive={urlIsActive(item.href) || currentUrl.includes(item.href)}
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

            {classSections.length > 0 && (
                <>
                    <SidebarGroupLabel>Classes</SidebarGroupLabel>
                    <SidebarMenu>
                        {[...classSections].sort((a, b) => a.section_id - b.section_id).map((section) => (
                            <SidebarMenuItem key={section.section_id}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={currentUrl.includes(`${classBaseHref}/${section.section_id}`)}
                                    tooltip={{ children: section.code }}
                                >
                                    <Link href={`${classBaseHref}/${section.section_id}/lessons`} prefetch>
                                        <BookText />
                                        <span>{section.code}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </>
            )}

            {adminUserItems.length > 0 && (
                <>
                    <SidebarGroupLabel className="mt-5">User Management</SidebarGroupLabel>
                    <SidebarMenu>
                        {adminUserItems.map((item) => (
                            <SidebarMenuItem key={item.label}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={urlIsActive(item.href) || currentUrl.includes(item.href)}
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
            )}

            {adminAcademicItems.length > 0 && (
                <>
                    <SidebarGroupLabel className="mt-5">Academic</SidebarGroupLabel>
                    <SidebarMenu>
                        {adminAcademicItems.map((item) => (
                            <SidebarMenuItem key={item.label}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={urlIsActive(item.href) || currentUrl.includes(item.href)}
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
            )}

            {adminUtilityItems.length > 0 && (
                <>
                    <SidebarGroupLabel className="mt-5">Utilities</SidebarGroupLabel>
                    <SidebarMenu>
                        {adminUtilityItems.map((item) => (
                            <SidebarMenuItem key={item.label}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={urlIsActive(item.href) || currentUrl.includes(item.href)}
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
            )}
        </SidebarGroup>
    );
}
