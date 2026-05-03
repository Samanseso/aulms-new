import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import {
    BASE_TERM_OPTIONS,
    academicTermForSection,
    formatMeetingOption,
    formatShortDate,
    formatTime,
    generateAttendanceMeetings,
    termSortIndex,
    weekday,
    type GeneratedAttendanceMeeting,
} from '@/lib/utils';
import type { AcademicTerm, AttendanceRecord, AttendanceStudentStatus, Section, Student } from '@/types';
import { router } from '@inertiajs/react';
import { Ban, Check, SlidersHorizontal, Upload, X } from 'lucide-react';
import { useMemo, useState } from 'react';

interface InstructorAttendancePageProps {
    section: Section;
    sections: Section[];
    students: Student[];
    academicTerms: AcademicTerm[];
    attendanceRecords: AttendanceRecord[];
}

const STATUS_LABELS: Record<string, string> = {
    present: 'Present',
    absent: 'Absent',
    late: 'Late',
    excused: 'Excused',
    unmarked: 'Unmarked',
    no_classes: 'No Classes',
};

const STATUS_CLASSES: Record<string, string> = {
    present: 'bg-green-600 text-white',
    absent: 'bg-red text-white',
    late: 'bg-amber-500 text-white',
    excused: 'bg-blue text-white',
    unmarked: 'bg-slate-200 text-slate-600',
    no_classes: 'bg-amber-100 text-amber-800',
};

function studentName(student: Student) {
    return [student.last_name, student.first_name].filter(Boolean).join(', ');
}

function studentCourseYear(student: Student, section: Section) {
    return [student.course?.code ?? section.course?.code, student.year_level].filter(Boolean).join(' ') || '-';
}

function studentMark(records: AttendanceRecord[] | null | undefined, studentId: number): AttendanceRecord | null {
    return records?.find((r) => Number(r.student_id) === Number(studentId)) ?? null;
}

function renderGridMark(mark: AttendanceRecord | null, noClass: boolean) {
    if (noClass) return <span className="rounded-sm bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">NC</span>;
    if (!mark) return <span className="text-slate-300">-</span>;
    if (mark.status === 'present') return <Check className="mx-auto size-4 text-green-600" />;
    if (mark.status === 'absent') return <X className="text-red mx-auto size-4" />;
    return <span className="text-xs font-semibold uppercase text-slate-600">{String(mark.status).slice(0, 1)}</span>;
}

function isNoClass(meeting: GeneratedAttendanceMeeting | null | undefined) {
    return meeting?.classRecord?.status === 'no_classes';
}

function meetingPayload(meeting: GeneratedAttendanceMeeting) {
    return {
        academic_term_id: meeting.academic_term_id,
        term: meeting.term,
        attendance_no: meeting.attendance_no,
        meeting_at: meeting.meeting_at,
        meeting_ends_at: meeting.meeting_ends_at,
    };
}

// Shared row height so all three panels stay aligned
const ROW_H = 'h-11';

export default function InstructorAttendancePage({ section, students, academicTerms, attendanceRecords }: InstructorAttendancePageProps) {
    const attendanceHref = `/instructor/classes/${section.section_id}/attendance`;
    const [selectedTerm, setSelectedTerm] = useState('Preliminaries');
    const [selectedMeetingKey, setSelectedMeetingKey] = useState<string | null>(null);
    const [showNoClassDialog, setShowNoClassDialog] = useState(false);
    const [noClassReason, setNoClassReason] = useState('');
    const [noClassError, setNoClassError] = useState<string | undefined>();
    const [savingNoClass, setSavingNoClass] = useState(false);

    const generatedMeetings = useMemo(
        () => generateAttendanceMeetings(section, academicTerms, attendanceRecords),
        [academicTerms, attendanceRecords, section],
    );
    const academicTerm = academicTermForSection(section, academicTerms);

    const termOptions = useMemo(() => {
        const terms = new Set([
            ...BASE_TERM_OPTIONS,
            ...generatedMeetings.map((m) => m.term),
            ...attendanceRecords.map((r) => r.term),
        ]);
        return Array.from(terms).sort((a, b) => {
            const ai = termSortIndex(a), bi = termSortIndex(b);
            return ai === bi ? a.localeCompare(b) : ai - bi;
        });
    }, [attendanceRecords, generatedMeetings]);

    const resolvedSelectedTerm = termOptions.includes(selectedTerm) ? selectedTerm : (termOptions[0] ?? 'Preliminaries');

    const meetingsByTerm = useMemo(() => {
        return generatedMeetings.reduce<Record<string, GeneratedAttendanceMeeting[]>>((acc, m) => {
            acc[m.term] = acc[m.term] ?? [];
            acc[m.term].push(m);
            return acc;
        }, {});
    }, [generatedMeetings]);

    const termMeetings = meetingsByTerm[resolvedSelectedTerm] ?? [];
    const selectedMeeting = termMeetings.find((m) => m.key === selectedMeetingKey) ?? termMeetings[0] ?? null;
    const selectedMeetingIsNoClass = isNoClass(selectedMeeting);
    const selectedMeetingMarkTotal = selectedMeetingIsNoClass ? 0 : (selectedMeeting?.studentRecords.length ?? 0);
    const markableTermMeetings = termMeetings.filter((m) => !isNoClass(m));

    function changeTerm(term: string) {
        setSelectedTerm(term);
        setSelectedMeetingKey(null);
    }

    function markStudent(student: Student, status: AttendanceStudentStatus) {
        if (!selectedMeeting || selectedMeetingIsNoClass) return;
        router.post(
            route('instructor.classes.attendance.students.mark', section.section_id),
            { ...meetingPayload(selectedMeeting), student_id: student.student_id, status },
            { preserveScroll: true, preserveState: true },
        );
    }

    function openNoClassDialog() {
        if (!selectedMeeting) return;
        setNoClassReason(selectedMeeting.classRecord?.no_class_reason ?? '');
        setNoClassError(undefined);
        setShowNoClassDialog(true);
    }

    function flagNoClass() {
        if (!selectedMeeting) return;
        const trimmed = noClassReason.trim();
        if (!trimmed) { setNoClassError('Enter the reason for marking this meeting as no classes.'); return; }
        setSavingNoClass(true);
        router.post(
            route('instructor.classes.attendance.class-status', section.section_id),
            { ...meetingPayload(selectedMeeting), class_status: 'no_classes', no_class_reason: trimmed },
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => { setShowNoClassDialog(false); setNoClassReason(''); setNoClassError(undefined); },
                onError: (errors) => { setNoClassError(errors.no_class_reason ?? 'Unable to mark this meeting as no classes.'); console.log(errors) },
                onFinish: () => setSavingNoClass(false),
            },
        );
    }

    function resumeClass() {
        if (!selectedMeeting) return;
        router.post(
            route('instructor.classes.attendance.class-status', section.section_id),
            { ...meetingPayload(selectedMeeting), class_status: 'scheduled', no_class_reason: null },
            { preserveScroll: true, preserveState: true },
        );
    }

    return (
        <InstructorClassroomLayout section={section} title="Attendance" titleHref={attendanceHref}>
            <div className="p-5">
                {/* ── Toolbar ── */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-base font-semibold uppercase text-slate-900 leading-none">{selectedMeeting
                                ? `${formatShortDate(selectedMeeting.meeting_at)} ${formatTime(selectedMeeting.meeting_at)}`
                                : 'No meeting selected'}</h2>
                        <p className="mt-1 text-xs text-slate-500">
                            {academicTerm?.name ?? 'Academic term'} &nbsp;&middot;&nbsp;&nbsp;
                            {weekday(selectedMeeting.meeting_at)} &nbsp;
                            
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <Select
                            value={resolvedSelectedTerm}
                            onValueChange={(e) => changeTerm(e)}
                        >
                            <SelectTrigger className='w-35'>
                                <SelectValue placeholder="Select term" />
                            </SelectTrigger>
                            <SelectContent>
                                {termOptions.map((term) => (
                                    <SelectItem key={term} value={term}>{term}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select
                            value={selectedMeeting?.key ?? ''}
                            onValueChange={(e) => setSelectedMeetingKey(e || null)}
                            disabled={termMeetings.length === 0}
                        >
                            <SelectTrigger className='w-45 truncate text-start'>
                                <SelectValue placeholder="Select meeting" />
                            </SelectTrigger>

                            <SelectContent>
                                {termMeetings.length === 0 ? (
                                    <SelectItem value="">No class meeting</SelectItem>
                                ) : (
                                    termMeetings.map((m) => (
                                        <SelectItem key={m.key} value={m.key}>{formatMeetingOption(m)}</SelectItem>
                                    ))
                                )}
                            </SelectContent>
                        </Select>

                        {selectedMeeting && (
                            selectedMeetingIsNoClass ? (
                                <Button
                                    variant="secondary"
                                    onClick={resumeClass}
                                >
                                    <Check className="size-4" /> Resume Class
                                </Button>
                            ) : (
                                <Button
                                    onClick={openNoClassDialog}
                                    className='bg-amber-100 text-amber-800 hover:text-amber-800'
                                >
                                    <Ban className="size-4" /> Flag No Class
                                </Button>
                            )
                        )}
                        <Button>
                            <Upload /> Import Attendace
                        </Button>
                    </div>
                </div>

                {/* ── No-class banner ── */}
                {selectedMeetingIsNoClass && (
                    <div className="mb-4 rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                        <span className="font-semibold">No classes.</span>{' '}
                        {selectedMeeting?.classRecord?.no_class_reason ?? 'This meeting is not counted in attendance totals.'}
                    </div>
                )}

                {/* ── Split grid ── */}
                <div className="flex overflow-hidden rounded-sm border border-slate-200 text-xs ">

                    {/* LEFT — frozen: #, ID, Name, Course-Yr */}
                    <div className="shrink-0 border-r border-slate-200">
                        <table className="text-left">
                            <thead className="bg-slate-50 uppercase text-slate-500">
                                <tr>
                                    <th className="w-10 px-3 py-3">#</th>
                                    <th className="whitespace-nowrap px-3 py-3">ID No</th>
                                    <th className="whitespace-nowrap px-3 py-3">Name</th>
                                    {/* <th className="whitespace-nowrap px-3 py-3">Course-Yr</th> */}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {students.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-3 py-8 text-slate-400">No students enrolled.</td>
                                    </tr>
                                ) : (
                                    students.map((student, i) => (
                                        <tr key={student.student_id} className={`hover:bg-slate-50 ${ROW_H}`}>
                                            <td className={`px-3 text-slate-400 ${ROW_H}`}>{i + 1}</td>
                                            <td className={`px-3 ${ROW_H}`}>{student.student_number}</td>
                                            <td className={`px-3 font-medium uppercase text-slate-700 ${ROW_H}`}>{studentName(student)}</td>
                                            {/* <td className={`px-3 ${ROW_H}`}>{studentCourseYear(student, section)}</td> */}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* CENTER — scrollable meeting columns */}
                    <div className="min-w-0 flex-1 w-[10rem] overflow-x-auto">
                        <table className="text-center w-full">
                            <thead className="bg-slate-50 uppercase text-slate-500">
                                <tr>
                                    {termMeetings.length === 0 ? (
                                        <th className="px-8 py-3 text-slate-300">No meetings</th>
                                    ) : (
                                        termMeetings.map((meeting) => (
                                            <th
                                                key={meeting.key}
                                                className={`whitespace-nowrap px-3 py-3 ${meeting.key === selectedMeeting?.key ? 'bg-emerald-50 text-[#00443f]' : ''}`}
                                            >
                                                <div>{formatShortDate(meeting.meeting_at)}</div>
                                                {/* <div className="mt-0.5 text-[10px] normal-case text-slate-400">{weekday(meeting.meeting_at)}</div> */}
                                            </th>
                                        ))
                                    )}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {students.length === 0 || termMeetings.length === 0 ? (
                                    <tr><td className={`px-3 ${ROW_H}`} /></tr>
                                ) : (
                                    students.map((student) => (
                                        <tr key={student.student_id} className="hover:bg-slate-50">
                                            {termMeetings.map((meeting) => (
                                                <td
                                                    key={`${student.student_id}-${meeting.key}`}
                                                    className={`px-3 ${ROW_H} ${meeting.key === selectedMeeting?.key ? 'bg-emerald-50/60' : ''}`}
                                                >
                                                    {renderGridMark(
                                                        studentMark(meeting.studentRecords, student.student_id),
                                                        isNoClass(meeting),
                                                    )}
                                                </td>
                                            ))}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* RIGHT — frozen: Total, Status, Action */}
                    <div className="shrink-0 border-l border-slate-200">
                        <table className="text-left">
                            <thead className="bg-slate-50 uppercase text-slate-500">
                                <tr>
                                    <th className="whitespace-nowrap px-3 py-3 text-center">Total</th>
                                    <th className="whitespace-nowrap px-3 py-3">Status</th>
                                    <th className="whitespace-nowrap px-3 py-3">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {students.length === 0 ? (
                                    <tr><td colSpan={3} className={`px-3 ${ROW_H}`} /></tr>
                                ) : (
                                    students.map((student) => {
                                        const mark = studentMark(selectedMeeting?.studentRecords, student.student_id);
                                        const status = selectedMeetingIsNoClass ? 'no_classes' : (mark?.status ?? 'unmarked');
                                        const presentCount = markableTermMeetings.filter(
                                            (m) => studentMark(m.studentRecords, student.student_id)?.status === 'present',
                                        ).length;

                                        return (
                                            <tr key={student.student_id} className={`hover:bg-slate-50 ${ROW_H}`}>
                                                <td className={`px-3 text-center ${ROW_H}`}>
                                                    {presentCount}/{markableTermMeetings.length}
                                                </td>
                                                <td className={`px-3 ${ROW_H}`}>
                                                    <span className={`rounded-sm px-2 py-1 text-[11px] font-semibold ${STATUS_CLASSES[status] ?? STATUS_CLASSES.unmarked}`}>
                                                        {STATUS_LABELS[status] ?? status}
                                                    </span>
                                                </td>
                                                <td className={`px-3 ${ROW_H}`}>
                                                    <div className="flex items-center gap-2">
                                                        <Button
                                                            size="icon"
                                                            disabled={!selectedMeeting || selectedMeetingIsNoClass}
                                                            onClick={() => markStudent(student, 'present')}
                                                            // className="rounded-full"
                                                        >
                                                            <Check className="size-3.5" />
                                                        </Button>
                                                        <Button
                                                            size="icon"
                                                            variant="destructive"
                                                            disabled={!selectedMeeting || selectedMeetingIsNoClass}
                                                            onClick={() => markStudent(student, 'absent')}
                                                        >
                                                            <X className="size-3.5" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* ── No-class dialog ── */}
            <Dialog open={showNoClassDialog} onOpenChange={setShowNoClassDialog}>
                <DialogContent className="bg-white sm:max-w-lg overflow-hidden">
                    <DialogHeader className="-m-6 mb-0 border-b border-slate-200 px-6 py-4 text-left">
                        <DialogTitle className="text-base">Flag No Class</DialogTitle>
                        <DialogDescription className="text-slate-800">
                            {selectedMeeting ? formatMeetingOption(selectedMeeting) : 'Selected meeting'}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="pt-4">
                        <label className="text-xs font-medium text-slate-500" htmlFor="no-class-reason">Reason</label>
                        <textarea
                            id="no-class-reason"
                            value={noClassReason}
                            onChange={(e) => { setNoClassReason(e.target.value); setNoClassError(undefined); }}
                            className="mt-1 min-h-28 w-full resize-y rounded-sm border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue focus:ring-2 focus:ring-blue/10"
                            placeholder="Example: Holiday, class suspension, or instructor unavailable"
                        />
                        <InputError message={noClassError} />
                    </div>

                    <DialogFooter className="border-t border-slate-200 pt-4">
                        <Button type="button" variant="secondary" onClick={() => setShowNoClassDialog(false)}>Cancel</Button>
                        <Button type="button" disabled={savingNoClass} onClick={flagNoClass}>
                            {savingNoClass && <Spinner />} Save
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </InstructorClassroomLayout>
    );
}
