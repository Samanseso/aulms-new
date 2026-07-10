import { Link } from '@inertiajs/react';
import { CheckedState } from '@radix-ui/react-checkbox';
import { EllipsisVertical, ExternalLink, PenBox, Trash, TriangleAlert } from 'lucide-react';
import { type Dispatch, type SetStateAction } from 'react';

import { cn } from '@/lib/utils';
import { destroy, show } from '@/routes/section';
import type { Section } from '@/types';

import { useConfirmAction } from './context/confirm-action-context';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface SectionTableProps {
    sections: Section[];
    columns: string[];
    selectedData: number[];
    setSelectedData: Dispatch<SetStateAction<number[]>>;
    showAcademicContext?: boolean;
}

function instructorName(section: Section) {
    if (!section.instructor) {
        return 'No instructor';
    }

    return [section.instructor.first_name, section.instructor.last_name].filter(Boolean).join(' ');
}

function formatSchedule(schedule: Section['schedule']) {
    if (Array.isArray(schedule)) {
        return schedule.join(', ');
    }

    return schedule?.trim() || '';
}

function formatMeetingTime(value?: string | null) {
    if (!value) {
        return '';
    }

    const match = value.match(/(?:T|\s|^)(\d{1,2}):(\d{2})/);

    if (!match) {
        return value;
    }

    const hour = Number(match[1]);
    const minute = match[2];
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;

    return `${displayHour}:${minute} ${period}`;
}

function scheduleDescription(section: Section) {
    const schedule = formatSchedule(section.schedule);
    const startsAt = formatMeetingTime(section.meeting_starts_at);
    const endsAt = formatMeetingTime(section.meeting_ends_at);
    const time = startsAt && endsAt ? `${startsAt} - ${endsAt}` : startsAt || endsAt;

    return (
        <>
            <div className="font-medium">{schedule}</div>
            <div className="text-xs text-slate-500 dark:text-neutral-400">{time}</div>
        </>
    );
    // return [schedule, time].filter(Boolean).join(" ") || "-";
}

function OccupancyProgress({ enrolled, limit }: { enrolled: number; limit: number }) {
    const safeLimit = limit > 0 ? limit : 40;
    const percentage = Math.min((enrolled / safeLimit) * 100, 100);
    const radius = 14;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    let color = 'text-emerald-700 stroke-emerald-700'; // Green
    let bgColor = 'text-emerald-200';
    let statusText = 'Many available';

    const available = safeLimit - enrolled;

    if (enrolled > safeLimit) {
        color = 'text-rose-600 stroke-rose-600 animate-pulse';
        bgColor = 'text-rose-100';
        statusText = 'Exceeded';
    } else if (enrolled === safeLimit) {
        color = 'text-red-500 stroke-red-500';
        bgColor = 'text-red-100';
        statusText = 'Maximum';
    } else if (available <= 5) {
        color = 'text-amber-500 stroke-amber-500';
        bgColor = 'text-amber-100';
        statusText = 'Few available';
    }

    return (
        <div className="flex items-center gap-2" title={`${enrolled} / ${safeLimit} enrolled (${statusText})`}>
            <div className="relative flex h-8 w-8 items-center justify-center">
                <svg className="h-full w-full -rotate-90 transform">
                    <circle cx="16" cy="16" r={radius} className={cn('stroke-current', bgColor)} strokeWidth="2.5" fill="transparent" />
                    <circle
                        cx="16"
                        cy="16"
                        r={radius}
                        className={cn('stroke-current transition-all duration-300', color)}
                        strokeWidth="2.5"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                    />
                </svg>
                <span className="absolute text-[9px] font-bold text-slate-700 dark:text-neutral-200">{Math.round((enrolled / safeLimit) * 100)}%</span>
            </div>

            <div className="flex min-w-0 flex-col">
                {/* <span className="text-xs font-semibold text-slate-700">
                    {enrolled} / {safeLimit}
                </span> */}
                {enrolled > safeLimit && (
                    <span className="mt-0.5 flex items-center gap-2 rounded border border-rose-100 bg-rose-50 px-1 py-0.5 text-xs font-medium whitespace-nowrap text-rose-600">
                        <TriangleAlert className="size-3.5" /> Exceeded by {enrolled - safeLimit}
                    </span>
                )}
            </div>
        </div>
    );
}

export default function SectionTable({ sections, selectedData, setSelectedData, showAcademicContext = false }: SectionTableProps) {
    const { confirmActionContentCreateModal } = useConfirmAction();

    const updateSelectedData = (sectionId: number) => {
        if (selectedData.includes(sectionId)) {
            setSelectedData((prev) => prev.filter((id) => id !== sectionId));
        } else {
            setSelectedData((prev) => [...prev, sectionId]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(sections.map((section) => section.section_id));
        } else {
            setSelectedData([]);
        }
    };

    return (
        <div className="h-full max-h-[calc(100vh-275px)] w-full table-fixed overflow-auto border-b [&::-webkit-scrollbar]:w-0">
            <table className="w-full">
                <thead>
                    <tr className="border-t">
                        <th className="ps-7 pe-2">
                            <Checkbox
                                className="mt-1.5 size-5"
                                checked={sections.length > 0 && selectedData.length === sections.length}
                                onCheckedChange={selectAllData}
                            />
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">Section Code</th>
                        {showAcademicContext && (
                            <>
                                <th className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">Course</th>
                                <th className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">Subject</th>
                            </>
                        )}
                        <th className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">Instructor</th>
                        <th className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">Schedule</th>
                        <th className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">Capacity</th>
                        <th className="ps-2 pe-7"></th>
                    </tr>
                </thead>

                <tbody>
                    {sections.map((section, index) => (
                        <tr
                            key={section.section_id}
                            className={cn('border-t border-gray-300 dark:border-neutral-800', index % 2 === 0 ? 'bg-stone-100 dark:bg-neutral-800/40' : '', 'hover:bg-blue-100 dark:hover:bg-neutral-800/70')}
                        >
                            <td className="ps-7 pe-2">
                                <div className="flex justify-center">
                                    <Checkbox
                                        className="size-5 bg-white dark:bg-neutral-800"
                                        checked={selectedData.includes(section.section_id)}
                                        onCheckedChange={() => updateSelectedData(section.section_id)}
                                    />
                                </div>
                            </td>

                            <td className="px-4 py-4 text-sm">
                                <Link href={show(section.code)} className="text-slate-800 hover:text-blue-600 dark:text-neutral-200 dark:hover:text-blue-400">
                                    {section.code}
                                </Link>
                            </td>

                            {showAcademicContext && (
                                <>
                                    <td className="px-4 py-4 text-sm">
                                        <div className="font-medium">{section.course?.code || '-'}</div>
                                        <div className="text-xs text-slate-500 dark:text-neutral-400">
                                            {[section.course?.branch?.name, section.course?.department?.name].filter(Boolean).join(' / ') || '-'}
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-sm">
                                        <div className="font-medium">{section.subject?.code || '-'}</div>
                                        <div className="text-xs text-slate-500 dark:text-neutral-400">{section.subject?.name || '-'}</div>
                                    </td>
                                </>
                            )}

                            <td className="px-4 py-4 text-sm">{instructorName(section)}</td>
                            <td className="px-4 py-4 text-sm">{scheduleDescription(section)}</td>
                            <td className="px-4 py-4 text-sm">
                                <OccupancyProgress enrolled={section.enrollments?.length ?? 0} limit={section.max_students ?? 40} />
                            </td>

                            <td className="py-1 ps-2 pe-7 text-sm">
                                <div className="flex items-center justify-center">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="sm" variant="ghost">
                                                <EllipsisVertical className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem asChild>
                                                <Link href={show(section.code)}>
                                                    <ExternalLink className="size-4 text-slate-500" />
                                                    Open
                                                </Link>
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem asChild>
                                                <Link href={route('section.edit', section.section_id)}>
                                                    <PenBox className="size-4 text-blue-500" />
                                                    Edit
                                                </Link>
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(section.section_id),
                                                        message: 'Are you sure you want to delete this section?',
                                                        action: 'Delete',
                                                    })
                                                }
                                            >
                                                <Trash className="size-4 text-rose-500" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
