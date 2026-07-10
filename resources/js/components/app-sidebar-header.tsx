import { Breadcrumbs } from '@/components/breadcrumbs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { Calendar, Check, ChevronDown, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NotificationDropdown } from './notification-dropdown';
import { TopNavUser } from './top-nav-user';

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    const { auth, school_years = [], selected_school_year_id } = usePage<any>().props;
    const role = String(auth?.user?.role || '').toLowerCase();
    const isAdmin = role === 'admin' || role === 'administrator';
    const isInstructor = role === 'instructor';

    const currentSy =
        school_years.find((sy: any) => sy.school_year_id === selected_school_year_id) ||
        school_years.find((sy: any) => sy.is_active) ||
        school_years[0];
    const currentLabel = currentSy ? currentSy.label : 'Select Year';

    const [timeString, setTimeString] = useState('');
    useEffect(() => {
        setTimeString(
            new Date().toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
            }),
        );
        const timer = setInterval(() => {
            setTimeString(
                new Date().toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true,
                }),
            );
        }, 60000);
        return () => clearInterval(timer);
    }, []);

    const handleSchoolYearChange = (schoolYearId: number) => {
        router.post(
            '/api/admin/set-active-school-year',
            { school_year_id: schoolYearId },
            {
                onSuccess: () => {
                    router.reload();
                },
            },
        );
    };

    return (
        <header className="border-sidebar-border/50 m-4 mb-0 flex h-16 shrink-0 items-center justify-between gap-2 rounded-lg border-b bg-white px-3 shadow transition-[width,height] ease-linear md:px-4 dark:border-neutral-700/50 dark:bg-neutral-900 dark:shadow-neutral-950/30">
            <div className="flex flex-1 items-center gap-4">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1" />
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
            </div>

            <div className="flex items-center justify-between gap-2">
                {/* {isInstructor && timeString && (
                    <div className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500 select-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400 lg:flex">
                        <Clock size={12} className="text-slate-400 dark:text-neutral-500" />
                        <span>{timeString}</span>
                    </div>
                )} */}

                {isAdmin && school_years.length > 0 && (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button
                                type="button"
                                className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
                            >
                                <Calendar size={14} className="text-indigo-600" />
                                <span>{currentLabel}</span>
                                <ChevronDown size={12} className="text-slate-400 dark:text-neutral-500" />
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            align="end"
                            className="w-48 rounded-lg border border-slate-200 bg-white shadow-md dark:border-neutral-700 dark:bg-neutral-800"
                        >
                            {school_years.map((sy: any) => (
                                <DropdownMenuItem
                                    key={sy.school_year_id}
                                    onClick={() => handleSchoolYearChange(sy.school_year_id)}
                                    className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 dark:text-neutral-300 dark:hover:bg-neutral-700"
                                >
                                    <span>{sy.label}</span>
                                    {sy.school_year_id === selected_school_year_id && <Check size={14} className="text-emerald-600" />}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}

                {!isAdmin && !isInstructor && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                        <MessageSquare size={18} className="mt-0.25" />
                    </div>
                )}

                <NotificationDropdown />

                <TopNavUser />
            </div>
        </header>
    );
}
