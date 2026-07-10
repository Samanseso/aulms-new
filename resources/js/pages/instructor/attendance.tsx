import { useConfirmAction } from '@/components/context/confirm-action-context';
import { EmptyTableState } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import { cn } from '@/lib/utils';
import type { Attendance, AttendanceRecord, Section, Student } from '@/types';
import { Link } from '@inertiajs/react';
import { Check, FileDown, Plus, Search, Trash2, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';

interface InstructorAttendancePageProps {
    section: Section;
    sections: Section[];
    students: Student[];
    attendances: Attendance[];
}

const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
const COUNTED_STATUSES = new Set(['present', 'late', 'excused']);

const STATUS_LABELS: Record<string, string> = {
    present: 'Present',
    absent: 'Absent',
    late: 'Late',
    excused: 'Excused',
    unrecorded: 'Unrecorded',
};

const STATUS_BADGES: Record<string, string> = {
    present: 'bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400',
    absent: 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-400',
    late: 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400',
    excused: 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400',
    unrecorded: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-neutral-400',
};

const STATUS_INDICATORS: Record<string, string> = {
    present: '✓',
    absent: '✕',
    late: 'L',
    excused: 'E',
    unrecorded: 'U',
};

function termSortIndex(term?: string | null) {
    const index = TERMS.indexOf(term ?? '');
    return index === -1 ? TERMS.length : index;
}

function studentName(student: Student) {
    return [student.last_name, student.first_name, student.middle_name].filter(Boolean).join(', ');
}

function studentCourseYear(student: Student, section: Section) {
    return [student.course?.code ?? section.course?.code, student.year_level].filter(Boolean).join(' ') || '-';
}

function dateValue(value?: string | null) {
    if (!value) return 0;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function dateAtStart(value?: string | null) {
    if (!value) return null;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;
    date.setHours(0, 0, 0, 0);
    return date;
}

function dateAtEnd(value?: string | null) {
    const date = dateAtStart(value);
    if (!date) return null;
    date.setHours(23, 59, 59, 999);
    return date;
}

function isStudentEnrolledAt(student: Student, meetingAt?: string | null) {
    const meetingTime = dateValue(meetingAt);
    if (!meetingTime) return true;
    const enrolledAt = dateAtStart(student.enrollment?.enrolled_at ?? null);
    const droppedAt = dateAtEnd(student.enrollment?.dropped_at ?? null);
    return (!enrolledAt || enrolledAt.getTime() <= meetingTime) && (!droppedAt || droppedAt.getTime() >= meetingTime);
}

function formatShortDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value.slice(0, 10);
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
}

function formatFullDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value.slice(0, 10);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function formatTime(value?: string | null) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function statusMark(status: string) {
    if (status === 'unrecorded') return <span className="text-slate-400 dark:text-neutral-500">&mdash;</span>;
    if (status === 'present') return <Check className="mx-auto size-4 text-green-600 dark:text-green-400" />;
    if (status === 'absent') return <X className="mx-auto size-4 text-rose-600 dark:text-rose-400" />;
    return <span className="text-xs font-semibold text-slate-600 dark:text-neutral-400 uppercase">{status.slice(0, 1)}</span>;
}

// Row height must be fixed so all three tbody columns stay in sync
const ROW_H = 'h-12';

export default function InstructorAttendancePage({ section, students, attendances }: InstructorAttendancePageProps) {
    const attendanceHref = `/instructor/classes/${section.section_id}/attendance`;
    const [selectedTerm, setSelectedTerm] = useState('all');
    const [search, setSearch] = useState('');

    // Refs for the three scroll containers
    const leftRef = useRef<HTMLDivElement>(null);
    const middleRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);
    const isSyncingScroll = useRef(false);

    // Sync vertical scroll across all three columns
    const syncScroll = (source: 'left' | 'middle' | 'right') => (e: React.UIEvent<HTMLDivElement>) => {
        if (isSyncingScroll.current) return;
        isSyncingScroll.current = true;
        const scrollTop = e.currentTarget.scrollTop;
        if (source !== 'left' && leftRef.current) leftRef.current.scrollTop = scrollTop;
        if (source !== 'middle' && middleRef.current) middleRef.current.scrollTop = scrollTop;
        if (source !== 'right' && rightRef.current) rightRef.current.scrollTop = scrollTop;
        isSyncingScroll.current = false;
    };

    const meetings = useMemo(() => {
        return [...attendances].sort((a, b) => {
            const termOrder = termSortIndex(a.term) - termSortIndex(b.term);
            if (termOrder !== 0) return termOrder;
            return dateValue(a.meeting_at) - dateValue(b.meeting_at) || a.attendance_no - b.attendance_no;
        });
    }, [attendances]);

    const termOptions = useMemo(() => {
        return Array.from(new Set([...TERMS, ...meetings.map((m) => m.term)])).filter(Boolean);
    }, [meetings]);

    const filteredMeetings = useMemo(() => {
        if (selectedTerm === 'all') return meetings;
        return meetings.filter((m) => m.term === selectedTerm);
    }, [meetings, selectedTerm]);

    const filteredStudents = useMemo(() => {
        const needle = search.trim().toLowerCase();
        return students
            .filter((s) => {
                if (!needle) return true;
                return [s.student_number, studentName(s), s.course?.code, s.year_level].filter(Boolean).join(' ').toLowerCase().includes(needle);
            })
            .sort((a, b) => studentName(a).localeCompare(studentName(b)));
    }, [search, students]);

    const recordLookup = useMemo(() => {
        const lookup = new Map<string, AttendanceRecord>();
        filteredMeetings.forEach((meeting) => {
            (meeting.records ?? []).forEach((record) => {
                lookup.set(`${meeting.attendance_id}:${record.student_id}`, record);
            });
        });
        return lookup;
    }, [filteredMeetings]);

    function resolvedStatus(meeting: Attendance, student: Student) {
        if (!isStudentEnrolledAt(student, meeting.meeting_at)) return 'unrecorded';
        return recordLookup.get(`${meeting.attendance_id}:${student.student_id}`)?.status ?? 'present';
    }

    const studentTotals = useMemo(() => {
        const totals = new Map<number, { counted: number; total: number; absent: number }>();
        students.forEach((s) => totals.set(s.student_id, { counted: 0, total: 0, absent: 0 }));
        filteredMeetings.forEach((meeting) => {
            students.forEach((student) => {
                const status = resolvedStatus(meeting, student);
                if (status === 'unrecorded') return;
                const t = totals.get(student.student_id) ?? { counted: 0, total: 0, absent: 0 };
                t.total += 1;
                if (COUNTED_STATUSES.has(status)) t.counted += 1;
                if (status === 'absent') t.absent += 1;
                totals.set(student.student_id, t);
            });
        });
        return totals;
    }, [filteredMeetings, recordLookup, students]);

    const attendanceRate = useMemo(() => {
        let totalMarks = 0;
        let countedMarks = 0;
        meetings.forEach((meeting) => {
            students.forEach((student) => {
                const status = resolvedStatus(meeting, student);
                if (status === 'unrecorded') return;
                totalMarks += 1;
                if (COUNTED_STATUSES.has(status)) countedMarks += 1;
            });
        });
        return totalMarks > 0 ? Math.round((countedMarks / totalMarks) * 100) : null;
    }, [meetings, recordLookup, students]);

    const THEAD_H = 'h-10';

    const { setConfirmActionContent } = useConfirmAction();

    function deleteAttendance(meeting: Attendance) {
        setConfirmActionContent({
            url: {
                url: route('instructor.classes.attendance.destroy', { section: section.section_id, attendance: meeting.attendance_id }),
                method: 'delete',
            },
            action: 'Delete',
            message: `Delete ${meeting.title ?? 'this attendance session'}? This cannot be undone.`,
        });
    }

    return (
        <InstructorClassroomLayout section={section} title="Attendance" titleHref={attendanceHref}>
            <div className="overflow-y-hidden p-5 pb-0">
                <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                        <Input
                            startIcon={<Search className="size-4.5" />}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search student..."
                            className="w-64 bg-white dark:bg-neutral-900"
                        />
                        <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                            <SelectTrigger className="w-44 bg-white dark:bg-neutral-900">
                                <SelectValue placeholder="Select term" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All terms</SelectItem>
                                {termOptions.map((term) => (
                                    <SelectItem key={term} value={term}>
                                        {term}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex gap-2">
                        <Button asChild variant="outline" className="shadow-none">
                            <a href={`/instructor/classes/${section.section_id}/exports/attendance`}>
                                <FileDown className="size-4" />
                                Export
                            </a>
                        </Button>
                        <Button asChild>
                            <Link href={`${attendanceHref}/create`}>
                                <Plus className="size-4" />
                                Add Attendance
                            </Link>
                        </Button>
                    </div>
                </div>

                {filteredMeetings.length === 0 ? (
                    <EmptyTableState message="No attendance has been recorded for this selection." />
                ) : (
                    <div className="overflow-hidden rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs">
                        {/* ── Three-column layout ── */}
                        <div className="flex overflow-hidden">
                            {/* LEFT: frozen student column */}
                            <div className="flex shrink-0 flex-col border-r border-slate-200 dark:border-neutral-800">
                                {/* Header */}
                                <div
                                    className={cn(
                                        'flex items-center gap-0 border-b border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50 px-3 text-slate-500 dark:text-neutral-400 uppercase',
                                        THEAD_H,
                                    )}
                                >
                                    <span className="w-10 shrink-0">#</span>
                                    <span className="min-w-52">Student</span>
                                </div>
                                {/* Body — scrollable vertically, no scrollbar shown */}
                                <div
                                    ref={leftRef}
                                    className="h-[calc(100vh-300px)] overflow-y-auto [&::-webkit-scrollbar]:hidden"
                                    style={{ scrollbarWidth: 'none' }}
                                    onScroll={syncScroll('left')}
                                >
                                    {filteredStudents.length === 0 ? (
                                        <div className={cn('flex items-center px-3 text-slate-400 dark:text-neutral-500', ROW_H)}>No students found.</div>
                                    ) : (
                                        filteredStudents.map((student, index) => (
                                            <div
                                                key={student.student_id}
                                                className={cn('flex items-center border-b border-slate-100 dark:border-neutral-800/50 px-3 hover:bg-slate-50 dark:hover:bg-neutral-800/50', ROW_H)}
                                            >
                                                <span className="w-10 shrink-0 text-slate-400 dark:text-neutral-500">{index + 1}</span>
                                                <span className="min-w-52 font-medium text-slate-700 dark:text-neutral-200 uppercase">{studentName(student)}</span>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* MIDDLE: scrollable dates */}
                            <div className="flex min-w-0 flex-1 flex-col">
                                {/* Header — scrolls horizontally but not vertically */}
                                <div className={cn('overflow-x-hidden border-b border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50', THEAD_H)}>
                                    <div className="flex h-full min-w-max items-center" id="middle-header-inner">
                                        {filteredMeetings.map((meeting) => (
                                            <div
                                                key={meeting.attendance_id}
                                                className="group flex w-16 shrink-0 items-center justify-center gap-1 whitespace-nowrap text-slate-500 dark:text-neutral-400 uppercase"
                                            >
                                                <Link
                                                    href={`/instructor/classes/${section.section_id}/attendance/${meeting.attendance_id}/edit`}
                                                    className="cursor-pointer font-semibold hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
                                                >
                                                    {formatShortDate(meeting.meeting_at)}
                                                </Link>
                                                <button
                                                    type="button"
                                                    className="hidden rounded-sm p-0.5 text-slate-400 dark:text-neutral-500 group-hover:inline-flex hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 dark:hover:text-red-400"
                                                    onClick={() => deleteAttendance(meeting)}
                                                    title="Delete attendance"
                                                >
                                                    <Trash2 className="size-3" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {/* Body — scrolls both axes; header follows horizontal via JS */}
                                <div
                                    ref={middleRef}
                                    className="h-[calc(100vh-300px)] overflow-x-auto overflow-y-auto [&::-webkit-scrollbar]:w-1"
                                    onScroll={(e) => {
                                        // Sync vertical to siblings
                                        syncScroll('middle')(e);
                                        // Sync horizontal to header
                                        const header = document.getElementById('middle-header-inner');
                                        if (header) header.style.transform = `translateX(-${e.currentTarget.scrollLeft}px)`;
                                    }}
                                >
                                    <div className="min-w-max">
                                        {filteredStudents.map((student) => (
                                            <div
                                                key={student.student_id}
                                                className={cn('flex items-center border-b border-slate-100 dark:border-neutral-800/50 hover:bg-slate-50 dark:hover:bg-neutral-800/50', ROW_H)}
                                            >
                                                {filteredMeetings.map((meeting) => {
                                                    const status = resolvedStatus(meeting, student);
                                                    return (
                                                        <div
                                                            key={`${meeting.attendance_id}-${student.student_id}`}
                                                            className="flex w-16 shrink-0 items-center justify-center"
                                                        >
                                                            {statusMark(status)}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT: frozen totals column */}
                            <div className="flex shrink-0 flex-col border-l border-slate-200 dark:border-neutral-800">
                                {/* Header */}
                                <div
                                    className={cn(
                                        'flex items-center gap-0 border-b border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50 px-3 text-slate-500 dark:text-neutral-400 uppercase',
                                        THEAD_H,
                                    )}
                                >
                                    <span className="w-16 shrink-0 text-center">Total</span>
                                    <span className="w-28 shrink-0">Status</span>
                                </div>
                                {/* Body */}
                                <div
                                    ref={rightRef}
                                    className="h-[calc(100vh-300px)] overflow-y-auto [&::-webkit-scrollbar]:hidden"
                                    style={{ scrollbarWidth: 'none' }}
                                    onScroll={syncScroll('right')}
                                >
                                    {filteredStudents.map((student) => {
                                        const total = studentTotals.get(student.student_id) ?? { counted: 0, total: 0, absent: 0 };
                                        const rate = total.total > 0 ? Math.round((total.counted / total.total) * 100) : null;
                                        const status = rate === null ? 'unrecorded' : rate >= 75 ? 'present' : 'absent';
                                        return (
                                            <div
                                                key={student.student_id}
                                                className={cn('flex items-center border-b border-slate-100 dark:border-neutral-800/50 px-3 hover:bg-slate-50 dark:hover:bg-neutral-800/50', ROW_H)}
                                            >
                                                <span className="w-16 shrink-0 text-center text-slate-600 dark:text-neutral-400">
                                                    {total.counted}/{total.total}
                                                </span>
                                                <span
                                                    className={cn(
                                                        'w-28 max-w-10 shrink-0 rounded-sm px-2 py-1 text-[11px] font-semibold uppercase',
                                                        STATUS_BADGES[status],
                                                    )}
                                                >
                                                    {rate === null ? 'Unrecorded' : `${rate}%`}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="border-t border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50 px-4 py-3 text-xs text-slate-500 dark:text-neutral-400">
                            {filteredMeetings.length} attendance session(s) shown. Latest:{' '}
                            {formatFullDate(filteredMeetings[filteredMeetings.length - 1]?.meeting_at)}
                        </div>
                    </div>
                )}

                {/* {filteredMeetings.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                        {Object.entries(STATUS_LABELS).map(([status, label]) => (
                            <span key={status} className={cn('rounded-sm px-2 py-1 font-semibold', STATUS_BADGES[status])}>
                                {STATUS_INDICATORS[status]} - {label}
                            </span>
                        ))}
                    </div>
                )} */}
            </div>
        </InstructorClassroomLayout>
    );
}
