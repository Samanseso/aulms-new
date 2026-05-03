import type { AcademicTerm, AttendanceRecord, Section } from '@/types';
import { InertiaLinkProps } from '@inertiajs/react';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toUrl(url: NonNullable<InertiaLinkProps['href']>): string {
    return typeof url === 'string' ? url : (url as any).url;
}

export type GeneratedAttendanceMeeting = {
    key: string;
    academic_term_id: number | null;
    term: string;
    attendance_no: number;
    meeting_at: string;
    meeting_ends_at: string | null;
    classRecord: AttendanceRecord | null;
    studentRecords: AttendanceRecord[];
};

export const BASE_TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];

function pad(value: number) {
    return String(value).padStart(2, '0');
}

export function parseDateOnly(value?: string | null) {
    if (!value) {
        return null;
    }

    const [year, month, day] = value.slice(0, 10).split('-').map(Number);

    if (!year || !month || !day) {
        return null;
    }

    return new Date(year, month - 1, day);
}

function parseDateTime(value?: string | null) {
    if (!value) {
        return null;
    }

    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?/);

    if (match) {
        const [, year, month, day, hour = '0', minute = '0', second = '0'] = match;

        return new Date(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
    }

    const date = new Date(value);

    return Number.isNaN(date.getTime()) ? null : date;
}

function dateOnlyKey(date: Date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function asDate(value?: string | null) {
    return parseDateTime(value);
}

function minuteKey(value?: string | null) {
    const date = asDate(value);

    if (!date) {
        return '';
    }

    return `${dateOnlyKey(date)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function formatShortDate(value?: string | null) {
    const date = asDate(value);

    if (!date) {
        return 'No date';
    }

    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
}

export function formatLongDate(value?: string | null) {
    const date = parseDateOnly(value) ?? asDate(value);

    if (!date) {
        return 'No date set';
    }

    return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
}

export function formatTime(value?: string | null) {
    const date = asDate(value);

    if (!date) {
        return '';
    }

    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function weekday(value?: string | null) {
    const date = asDate(value);

    if (!date) {
        return '';
    }

    return date.toLocaleDateString('en-US', { weekday: 'long' });
}

export function formatMeetingOption(meeting: GeneratedAttendanceMeeting) {
    const startDate = formatLongDate(meeting.meeting_at);
    const startTime = formatTime(meeting.meeting_at);
    const endTime = formatTime(meeting.meeting_ends_at);
    const timeRange = endTime ? `${startTime} - ${endTime}` : startTime;

    return [startDate].filter(Boolean).join(' - ');
}

export function termSortIndex(term: string) {
    const index = BASE_TERM_OPTIONS.indexOf(term);

    return index === -1 ? BASE_TERM_OPTIONS.length : index;
}

export function academicTermForSection(section: Section, academicTerms: AcademicTerm[]) {
    const semester = String(section.subject?.semester ?? '1').toLowerCase();
    const code = semester.includes('summer') ? 'summer' : semester.includes('2') || semester.includes('second') ? 'second' : 'first';

    return academicTerms.find((term) => term.code === code) ?? academicTerms[0] ?? null;
}

function meetingDaysFor(schedule?: string | null) {
    if (!schedule) {
        return [2, 5];
    }

    const upper = schedule.toUpperCase();
    const days: number[] = [];
    const words: Record<string, number> = {
        SUNDAY: 0,
        SUN: 0,
        MONDAY: 1,
        MON: 1,
        TUESDAY: 2,
        TUES: 2,
        TUE: 2,
        WEDNESDAY: 3,
        WED: 3,
        THURSDAY: 4,
        THURS: 4,
        THU: 4,
        FRIDAY: 5,
        FRI: 5,
        SATURDAY: 6,
        SAT: 6,
    };

    Object.entries(words).forEach(([word, day]) => {
        if (new RegExp(`\\b${word}\\b`).test(upper)) {
            days.push(day);
        }
    });

    if (days.length > 0) {
        return Array.from(new Set(days)).sort((first, second) => first - second);
    }

    const prefix = upper.split(/[\d(]/)[0] ?? '';
    let compact = prefix.replace(/[^A-Z]/g, '');
    const patterns: Record<string, number[]> = {
        TTH: [2, 4],
        TH: [4],
        MWF: [1, 3, 5],
        MW: [1, 3],
        WF: [3, 5],
        TF: [2, 5],
        WSAT: [3, 6],
    };

    Object.entries(patterns).forEach(([pattern, patternDays]) => {
        if (compact.includes(pattern)) {
            days.push(...patternDays);
            compact = compact.replace(pattern, '');
        }
    });

    compact.split('').forEach((letter) => {
        const day = letter === 'M' ? 1 : letter === 'T' ? 2 : letter === 'W' ? 3 : letter === 'F' ? 5 : letter === 'S' ? 6 : null;

        if (day !== null) {
            days.push(day);
        }
    });

    return Array.from(new Set(days.length > 0 ? days : [2, 5])).sort((first, second) => first - second);
}

function normaliseTime(value?: string | null, periodSource?: string | null) {
    if (!value) {
        return null;
    }

    let time = value.trim();

    if (periodSource && !/\b(AM|PM)\b/i.test(time)) {
        const period = periodSource.match(/\b(AM|PM)\b/i)?.[1];

        if (period) {
            time = `${time} ${period}`;
        }
    }

    const match = time.match(/(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?\s*(AM|PM)?/i);

    if (!match) {
        return null;
    }

    let hour = Number(match[1]);
    const minute = Number(match[2] ?? 0);
    const second = Number(match[3] ?? 0);
    const period = match[4]?.toUpperCase();

    if (period === 'PM' && hour < 12) {
        hour += 12;
    }

    if (period === 'AM' && hour === 12) {
        hour = 0;
    }

    if (hour > 23 || minute > 59 || second > 59) {
        return null;
    }

    return `${pad(hour)}:${pad(minute)}:${pad(second)}`;
}

function meetingTimeRangeFor(section: Section) {
    let start = normaliseTime(section.meeting_starts_at);
    let end = normaliseTime(section.meeting_ends_at);

    if ((!start || !end) && section.schedule) {
        const normalized = section.schedule.replace(/[^\x00-\x7F]/g, '-');
        const match = normalized.match(/(\d{1,2}:\d{2}\s*(?:AM|PM)?)\s*(?:-|TO)\s*(\d{1,2}:\d{2}\s*(?:AM|PM)?)/i);

        if (match) {
            start = start ?? normaliseTime(match[1], match[2]);
            end = end ?? normaliseTime(match[2], match[1]);
        }
    }

    return {
        start: start ?? '09:00:00',
        end: end ?? '10:00:00',
    };
}

function classEndForTerm(academicTerm: AcademicTerm) {
    return parseDateOnly(academicTerm.ends_on);
}

function gradingTermForDate(date: Date, academicTerm: AcademicTerm) {
    const termStart = (academicTerm.terms_calendar ?? [])
        .map((entry) => ({ ...entry, startsAt: parseDateOnly(entry.starts_on) }))
        .filter((entry) => entry.startsAt && entry.startsAt <= date)
        .sort((first, second) => second.startsAt!.getTime() - first.startsAt!.getTime())[0];

    return termStart?.term ?? BASE_TERM_OPTIONS[0];
}

export function generateAttendanceMeetings(section: Section, academicTerms: AcademicTerm[], attendanceRecords: AttendanceRecord[]) {
    const academicTerm = academicTermForSection(section, academicTerms);

    if (!academicTerm) {
        return [];
    }

    const meetingDays = meetingDaysFor(section.schedule);
    const timeRange = meetingTimeRangeFor(section);
    const classEnd = classEndForTerm(academicTerm);
    const recordsByMinute = attendanceRecords.reduce<Map<string, AttendanceRecord[]>>((groups, record) => {
        const key = minuteKey(record.meeting_at);

        if (!key) {
            return groups;
        }

        groups.set(key, [...(groups.get(key) ?? []), record]);

        return groups;
    }, new Map());
    const meetings: GeneratedAttendanceMeeting[] = [];
    let attendanceNo = 1;

    if (!classEnd) {
        return [];
    }

    for (const cursor = parseDateOnly(academicTerm.starts_on); cursor && cursor <= classEnd; cursor.setDate(cursor.getDate() + 1)) {
        const dayOfWeek = cursor.getDay();

        if (!meetingDays.includes(dayOfWeek)) {
            continue;
        }

        const classStart = parseDateOnly(academicTerm.starts_on);

        if (classStart && cursor < classStart) {
            continue;
        }

        const day = dateOnlyKey(cursor);
        const meetingAt = `${day} ${timeRange.start}`;
        const meetingEndsAt = `${day} ${timeRange.end}`;
        const key = `${day}-${timeRange.start}`;
        const records = recordsByMinute.get(minuteKey(meetingAt)) ?? [];

        meetings.push({
            key,
            academic_term_id: academicTerm.academic_term_id,
            term: gradingTermForDate(cursor, academicTerm),
            attendance_no: attendanceNo,
            meeting_at: meetingAt,
            meeting_ends_at: meetingEndsAt,
            classRecord: records.find((record) => record.record_key === 'class' || record.record_type === 'class') ?? null,
            studentRecords: records.filter((record) => record.record_type === 'student' && record.student_id),
        });

        attendanceNo++;
    }

    return meetings;
}


export const QUESTION_TYPES = [
    { value: 'multiple_choice', label: 'Multiple Choice' },
    { value: 'identification', label: 'Identification' },
    { value: 'enumeration', label: 'Enumeration' },
    { value: 'essay', label: 'Essay' },
];

export const OPTION_LABELS = ['A', 'B', 'C', 'D'];