import { EmptyTableState } from '@/components/empty-table-state';
import { TablePagination } from '@/components/table-pagination';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import { cn } from '@/lib/utils';
import type { Attendance, Pagination, Section } from '@/types';
import { CalendarDays } from 'lucide-react';

type StudentAttendance = Attendance & {
    student_status?: string | null;
    student_remarks?: string | null;
};

interface StudentAttendancePageProps {
    section: Section;
    attendances: Pagination<StudentAttendance[]>;
}

const BADGES: Record<string, string> = {
    present: 'bg-green-100 text-green-800 dark:bg-emerald-950/40 dark:text-emerald-400',
    absent: 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-450',
    late: 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-450',
    excused: 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-450',
};

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function StudentAttendancePage({ section, attendances }: StudentAttendancePageProps) {
    const href = `/lms/classes/${section.section_id}/attendance`;

    return (
        <StudentClassroomLayout section={section} title="Attendance" titleHref={href}>
            <div className="min-h-[640px] p-5">
                <div className="mb-5 flex items-center gap-2 text-sm text-slate-500 dark:text-neutral-400">
                    <CalendarDays className="size-4" />
                    <span>{attendances.total} attendance session(s)</span>
                </div>

                {attendances.data.length === 0 ? (
                    <EmptyTableState message="No attendance sessions have been recorded yet." />
                ) : (
                    <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-100 dark:bg-neutral-800/60 text-xs text-slate-500 dark:text-neutral-400 uppercase">
                                <tr>
                                    <th className="px-4 py-3">Session</th>
                                    <th className="px-4 py-3">Term</th>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Remarks</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                                {attendances.data.map((attendance) => {
                                    const status = attendance.student_status ?? 'present';

                                    return (
                                        <tr key={attendance.attendance_id}>
                                            <td className="px-4 py-3 font-medium text-slate-800 dark:text-neutral-200">
                                                {attendance.title ?? `Attendance #${attendance.attendance_no}`}
                                            </td>
                                            <td className="px-4 py-3 text-slate-505 dark:text-neutral-400">{attendance.term}</td>
                                            <td className="px-4 py-3 text-slate-505 dark:text-neutral-400">{formatDate(attendance.meeting_at)}</td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={cn(
                                                        'inline-flex rounded px-2 py-1 text-xs font-semibold capitalize',
                                                        BADGES[status] ?? 'bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-neutral-400',
                                                    )}
                                                >
                                                    {status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-505 dark:text-neutral-400">{attendance.student_remarks ?? '-'}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}

                {attendances.last_page > 1 && (
                    <div className="mt-6 flex justify-end">
                        <TablePagination data={attendances} />
                    </div>
                )}
            </div>
        </StudentClassroomLayout>
    );
}
