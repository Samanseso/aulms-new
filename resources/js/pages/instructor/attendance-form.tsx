import { EmptyTableRow } from '@/components/empty-table-state';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import { cn } from '@/lib/utils';
import type { AttendanceStudentStatus, Section, Student } from '@/types';
import { Link, useForm } from '@inertiajs/react';
import { Search, UserRoundX } from 'lucide-react';
import type { FormEvent } from 'react';
import { useMemo, useState } from 'react';

interface InstructorAttendanceFormPageProps {
    section: Section;
    sections: Section[];
    students: Student[];
    nextAttendanceNo: number;
    attendance?: {
        attendance_id: number;
        term: string;
        meeting_date: string;
        meeting_time: string;
        title: string;
        records: {
            student_id: number;
            status: string;
            remarks: string;
        }[];
    };
}

type AttendanceFormRecord = {
    student_id: number;
    status: AttendanceStudentStatus;
    remarks: string;
};

type AttendanceFormData = {
    term: string;
    meeting_date: string;
    meeting_time: string;
    title: string;
    records: AttendanceFormRecord[];
};

const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
const EXCEPTION_STATUSES = new Set<AttendanceStudentStatus>(['absent', 'late', 'excused']);

const STATUS_OPTIONS: { value: AttendanceStudentStatus; label: string; className: string }[] = [
    { value: 'present', label: 'Present', className: 'bg-green-600 text-white border-green-600' },
    { value: 'late', label: 'Late', className: 'bg-amber-500 text-white border-amber-500' },
    { value: 'excused', label: 'Excused', className: 'bg-blue text-white border-blue' },
    { value: 'absent', label: 'Absent', className: 'bg-rose-600 text-white border-rose-600' },
];

function today() {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());

    return now.toISOString().slice(0, 10);
}

function studentName(student: Student) {
    return [student.last_name, student.first_name, student.middle_name].filter(Boolean).join(', ');
}

function studentCourseYear(student: Student, section: Section) {
    return [student.course?.code ?? section.course?.code, student.year_level].filter(Boolean).join(' ') || '-';
}

function dateAtStart(value?: string | null) {
    if (!value) {
        return null;
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    date.setHours(0, 0, 0, 0);

    return date;
}

function dateAtEnd(value?: string | null) {
    const date = dateAtStart(value);

    if (!date) {
        return null;
    }

    date.setHours(23, 59, 59, 999);

    return date;
}

function studentEligibleOnDate(student: Student, meetingDate?: string | null) {
    const meeting = dateAtStart(meetingDate);

    if (!meeting) {
        return true;
    }

    const enrolledAt = dateAtStart(student.enrollment?.enrolled_at ?? null);
    const droppedAt = dateAtEnd(student.enrollment?.dropped_at ?? null);

    return (!enrolledAt || enrolledAt.getTime() <= meeting.getTime()) && (!droppedAt || droppedAt.getTime() >= meeting.getTime());
}

export default function InstructorAttendanceFormPage({ section, students, nextAttendanceNo, attendance }: InstructorAttendanceFormPageProps) {
    const attendanceHref = `/instructor/classes/${section.section_id}/attendance`;
    const [search, setSearch] = useState('');
    const editMode = !!attendance;

    const { data, setData, post, put, processing, errors, transform } = useForm<AttendanceFormData>({
        term: attendance?.term ?? TERMS[0],
        meeting_date: attendance?.meeting_date ?? today(),
        meeting_time: attendance?.meeting_time ?? '',
        title: attendance?.title ?? '',
        records: students.map((student) => {
            const existingRecord = attendance?.records?.find((r) => r.student_id === student.student_id);
            return {
                student_id: student.student_id,
                status: (existingRecord?.status ?? 'present') as AttendanceStudentStatus,
                remarks: existingRecord?.remarks ?? '',
            };
        }),
    });

    const filteredStudents = useMemo(() => {
        const needle = search.trim().toLowerCase();

        return students
            .map((student, index) => ({ student, index }))
            .filter(({ student }) => {
                if (!needle) {
                    return true;
                }

                return [student.student_number, studentName(student), student.course?.code, student.year_level]
                    .filter(Boolean)
                    .join(' ')
                    .toLowerCase()
                    .includes(needle);
            })
            .sort((a, b) => studentName(a.student).localeCompare(studentName(b.student)));
    }, [search, students]);

    const studentsById = useMemo(() => {
        return new Map(students.map((student) => [student.student_id, student]));
    }, [students]);

    const eligibleStudentCount = useMemo(() => {
        return students.filter((student) => studentEligibleOnDate(student, data.meeting_date)).length;
    }, [data.meeting_date, students]);

    const exceptionRecordCount = useMemo(() => {
        return data.records.filter((record) => {
            const student = studentsById.get(record.student_id);

            return student && studentEligibleOnDate(student, data.meeting_date) && EXCEPTION_STATUSES.has(record.status);
        }).length;
    }, [data.meeting_date, data.records, studentsById]);

    function updateRecord(index: number, updates: Partial<AttendanceFormRecord>) {
        setData(
            'records',
            data.records.map((record, recordIndex) => (recordIndex === index ? { ...record, ...updates } : record)),
        );
    }

    function setAll(status: AttendanceStudentStatus) {
        setData(
            'records',
            data.records.map((record) => {
                const student = studentsById.get(record.student_id);

                if (!student || !studentEligibleOnDate(student, data.meeting_date)) {
                    return record;
                }

                return { ...record, status };
            }),
        );
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        transform((payload) => ({
            ...payload,
            records: payload.records.filter((record) => {
                const student = studentsById.get(record.student_id);

                return student && studentEligibleOnDate(student, payload.meeting_date) && EXCEPTION_STATUSES.has(record.status);
            }),
        }));

        if (editMode && attendance) {
            put(route('instructor.classes.attendance.update', { section: section.section_id, attendance: attendance.attendance_id }), {
                preserveScroll: true,
            });
        } else {
            post(route('instructor.classes.attendance.store', section.section_id), {
                preserveScroll: true,
            });
        }
    }

    return (
        <InstructorClassroomLayout section={section} title="Attendance" titleHref={attendanceHref} actionTitle={editMode ? 'Edit' : 'Add'}>
            <form onSubmit={submit} className="flex min-h-full flex-col p-5">
                <div className="mb-5 grid gap-4 lg:grid-cols-[1fr_1fr_1fr_2fr]">
                    <div>
                        <label className="text-xs font-medium text-slate-500 dark:text-neutral-400 uppercase">
                            Term <span className="text-red">*</span>
                        </label>
                        <Select value={data.term} onValueChange={(term) => setData('term', term)}>
                            <SelectTrigger className="mt-1 bg-white dark:bg-neutral-900">
                                <SelectValue placeholder="Select term" />
                            </SelectTrigger>
                            <SelectContent>
                                {TERMS.map((term) => (
                                    <SelectItem key={term} value={term}>
                                        {term}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={errors.term} />
                    </div>

                    <div>
                        <label className="text-xs font-medium text-slate-500 dark:text-neutral-400 uppercase">
                            Date <span className="text-red">*</span>
                        </label>
                        <Input
                            type="date"
                            value={data.meeting_date}
                            onChange={(event) => setData('meeting_date', event.target.value)}
                            className="mt-1 bg-white dark:bg-neutral-900"
                        />
                        <InputError message={errors.meeting_date} />
                    </div>

                    <div>
                        <label className="text-xs font-medium text-slate-500 dark:text-neutral-400 uppercase">Time</label>
                        <Input
                            type="time"
                            value={data.meeting_time}
                            onChange={(event) => setData('meeting_time', event.target.value)}
                            className="mt-1 bg-white dark:bg-neutral-900"
                        />
                        <InputError message={errors.meeting_time} />
                    </div>

                    <div>
                        <label className="text-xs font-medium text-slate-500 dark:text-neutral-400 uppercase">Title</label>
                        <Input
                            value={data.title}
                            onChange={(event) => setData('title', event.target.value)}
                            placeholder={`Attendance #${nextAttendanceNo}`}
                            className="mt-1 bg-white dark:bg-neutral-900"
                        />
                        <InputError message={errors.title} />
                    </div>
                </div>

                <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <Input
                        startIcon={<Search className="size-4" />}
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search student"
                        className="w-full bg-white dark:bg-neutral-900 lg:w-72"
                    />

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-slate-400 dark:text-neutral-500 uppercase">Mark all</span>
                        {STATUS_OPTIONS.map((option) => (
                            <Button key={option.value} type="button" variant="secondary" size="sm" onClick={() => setAll(option.value)}>
                                {option.label}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 overflow-hidden rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-neutral-800/50 text-xs text-slate-500 dark:text-neutral-400 uppercase">
                            <tr>
                                <th className="w-10 px-3 py-3">#</th>
                                <th className="px-3 py-3">Student</th>
                                <th className="px-3 py-3">Course-Yr</th>
                                <th className="px-3 py-3">Status</th>
                                <th className="px-3 py-3">Remarks</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/50">
                            {filteredStudents.length === 0 ? (
                                <EmptyTableRow colSpan={5} message="No students found." />
                            ) : (
                                filteredStudents.map(({ student, index }, rowIndex) => {
                                    const record = data.records[index];
                                    const isEligible = studentEligibleOnDate(student, data.meeting_date);

                                    return (
                                        <tr key={student.student_id} className={cn('hover:bg-slate-50 dark:hover:bg-neutral-800/50', !isEligible && 'bg-slate-50/70 dark:bg-neutral-950/20')}>
                                            <td className="px-3 py-3 text-xs text-slate-400 dark:text-neutral-500">{rowIndex + 1}</td>
                                            <td className="px-3 py-3">
                                                <p className="font-medium text-slate-800 dark:text-neutral-200 uppercase">{studentName(student)}</p>
                                                <p className="text-xs text-slate-400 dark:text-neutral-500">{student.student_number}</p>
                                            </td>
                                            <td className="px-3 py-3 text-xs whitespace-nowrap text-slate-500 dark:text-neutral-400">
                                                {studentCourseYear(student, section)}
                                            </td>
                                            <td className="px-3 py-3">
                                                {isEligible ? (
                                                    <div className="flex flex-wrap gap-1">
                                                        {STATUS_OPTIONS.map((option) => {
                                                            const active = record?.status === option.value;

                                                            return (
                                                                <button
                                                                    key={option.value}
                                                                    type="button"
                                                                    onClick={() => updateRecord(index, { status: option.value })}
                                                                    className={cn(
                                                                        'h-8 rounded-sm border px-2 text-xs font-semibold transition',
                                                                        active
                                                                            ? option.className
                                                                            : 'border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-slate-500 dark:text-neutral-400 hover:border-slate-300 dark:hover:border-neutral-700 hover:text-slate-800 dark:hover:text-neutral-200',
                                                                    )}
                                                                >
                                                                    {option.label}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                ) : (
                                                    <span className="inline-flex h-8 items-center gap-1 rounded-sm bg-slate-100 dark:bg-neutral-800 px-2 text-xs font-semibold text-slate-500 dark:text-neutral-400">
                                                        <UserRoundX className="size-3.5" />
                                                        Unrecorded
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-3 py-3">
                                                <Input
                                                    value={record?.remarks ?? ''}
                                                    onChange={(event) => updateRecord(index, { remarks: event.target.value })}
                                                    placeholder="Optional"
                                                    disabled={!isEligible}
                                                    className="bg-white dark:bg-neutral-900"
                                                />
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                <InputError message={errors.records} />

                <div className="mt-5 justify-end pt-4">
                    {/* <div className="flex items-center gap-2 text-xs text-slate-500">
                        <CalendarDays className="size-4" />
                        <span>
                            {eligibleStudentCount} eligible student(s). {exceptionRecordCount} exception record(s) will be saved.
                        </span>
                    </div> */}

                    <div className="flex justify-end gap-3">
                        <Button type="button" variant="secondary" asChild>
                            <Link href={attendanceHref}>Cancel</Link>
                        </Button>

                        <Button type="submit" disabled={processing || students.length === 0}>
                            {processing && <Spinner />}
                            Save Attendance
                        </Button>
                    </div>
                </div>
            </form>
        </InstructorClassroomLayout>
    );
}
