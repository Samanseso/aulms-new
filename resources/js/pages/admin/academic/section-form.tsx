import AdminFormShell from '@/components/admin-form-shell';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import type { Branch, BreadcrumbItem, Course, Department, Instructor, SchoolYear, Section, Subject } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

const listHref = route('section.index');
const scheduleDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const hours = Array.from({ length: 12 }, (_, index) => String(index + 1));
const minutes = ['00', '15', '30', '45'];
const periods = ['AM', 'PM'];

type TimeParts = {
    hour: string;
    minute: string;
    period: string;
};

function emptyTime(): TimeParts {
    return { hour: '', minute: '', period: '' };
}

function parseTime(value?: string | null): TimeParts {
    if (!value) {
        return emptyTime();
    }

    const match = value.match(/(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*(AM|PM)?/i);

    if (!match) {
        return emptyTime();
    }

    let hour = Number(match[1]);
    const minute = minutes.includes(match[2] ?? '') ? match[2] : '00';
    let period = match[3]?.toUpperCase() ?? '';

    if (!period) {
        period = hour >= 12 ? 'PM' : 'AM';
    }

    if (period === 'PM' && hour > 12) {
        hour -= 12;
    }

    if (period === 'AM' && hour === 0) {
        hour = 12;
    }

    return {
        hour: hour >= 1 && hour <= 12 ? String(hour) : '',
        minute,
        period,
    };
}

function serializeTime(value: TimeParts) {
    if (!value.hour || !value.minute || !value.period) {
        return '';
    }

    let hour = Number(value.hour);

    if (value.period === 'PM' && hour < 12) {
        hour += 12;
    }

    if (value.period === 'AM' && hour === 12) {
        hour = 0;
    }

    return `${String(hour).padStart(2, '0')}:${value.minute}`;
}

function normaliseSchedule(schedule?: Section['schedule']) {
    if (!schedule) {
        return [];
    }

    if (Array.isArray(schedule)) {
        return schedule.filter((day) => scheduleDays.includes(day));
    }

    try {
        const decoded = JSON.parse(schedule);

        if (Array.isArray(decoded)) {
            return decoded.filter((day) => scheduleDays.includes(day));
        }
    } catch {
        const upper = schedule.toUpperCase();
        const wordMatches = scheduleDays.filter((day) => upper.includes(day) || upper.includes(`${day}DAY`));

        if (wordMatches.length > 0) {
            return wordMatches;
        }

        const prefix = upper.split(/[\d(]/)[0] ?? '';
        let compact = prefix.replace(/[^A-Z]/g, '');
        const days: string[] = [];
        const patterns: Record<string, string[]> = {
            TTH: ['TUE', 'THU'],
            TH: ['THU'],
            MWF: ['MON', 'WED', 'FRI'],
            MW: ['MON', 'WED'],
            WF: ['WED', 'FRI'],
            TF: ['TUE', 'FRI'],
        };

        Object.entries(patterns).forEach(([pattern, patternDays]) => {
            if (compact.includes(pattern)) {
                days.push(...patternDays);
                compact = compact.replace(pattern, '');
            }
        });

        compact.split('').forEach((letter) => {
            const day =
                letter === 'M' ? 'MON' : letter === 'T' ? 'TUE' : letter === 'W' ? 'WED' : letter === 'F' ? 'FRI' : letter === 'S' ? 'SAT' : null;

            if (day) {
                days.push(day);
            }
        });

        return Array.from(new Set(days));
    }

    return [];
}

function instructorName(instructor?: Instructor | null) {
    if (!instructor) {
        return '';
    }

    return [instructor.first_name, instructor.last_name].filter(Boolean).join(' ');
}

function TimeSelectGroup({ value, onChange }: { value: TimeParts; onChange: (value: TimeParts) => void }) {
    return (
        <div className="grid grid-cols-3 gap-2">
            <Select value={value.hour} onValueChange={(hour) => onChange({ ...value, hour })}>
                <SelectTrigger className="mt-2 h-10 shadow-none">
                    <SelectValue placeholder="Hour" />
                </SelectTrigger>
                <SelectContent>
                    {hours.map((hour) => (
                        <SelectItem key={hour} value={hour}>
                            {hour}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Select value={value.minute} onValueChange={(minute) => onChange({ ...value, minute })}>
                <SelectTrigger className="mt-2 h-10 shadow-none">
                    <SelectValue placeholder="Min" />
                </SelectTrigger>
                <SelectContent>
                    {minutes.map((minute) => (
                        <SelectItem key={minute} value={minute}>
                            {minute}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Select value={value.period} onValueChange={(period) => onChange({ ...value, period })}>
                <SelectTrigger className="mt-2 h-10 shadow-none">
                    <SelectValue placeholder="AM/PM" />
                </SelectTrigger>
                <SelectContent>
                    {periods.map((period) => (
                        <SelectItem key={period} value={period}>
                            {period}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}

export default function SectionForm() {
    const { props } = usePage<{
        section: Section | null;
        branches: Branch[];
        departments: Department[];
        courses: Course[];
        subjects: Subject[];
        schoolYears: SchoolYear[];
        activeSchoolYear: SchoolYear | null;
        selectedCourse: Course | null;
        selectedSubject: Subject | null;
    }>();

    const section = props.section;
    const editMode = !!section;
    const initialSubject = section?.subject ?? props.selectedSubject;
    const initialCourse = section?.course ?? props.selectedCourse ?? initialSubject?.course;
    const [selectedBranchId, setSelectedBranchId] = useState(initialCourse?.branch_id ? String(initialCourse.branch_id) : '');
    const [selectedDepartmentId, setSelectedDepartmentId] = useState(initialCourse?.department_id ? String(initialCourse.department_id) : '');
    const [selectedCourseId, setSelectedCourseId] = useState(initialCourse?.course_id ? String(initialCourse.course_id) : '');
    const [selectedSubjectId, setSelectedSubjectId] = useState(initialSubject?.subject_id ? String(initialSubject.subject_id) : '');
    const [selectedSchoolYearId, setSelectedSchoolYearId] = useState(
        section?.school_year_id
            ? String(section.school_year_id)
            : props.activeSchoolYear?.school_year_id
              ? String(props.activeSchoolYear.school_year_id)
              : '',
    );
    const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(section?.instructor ?? null);
    const [instructorSearch, setInstructorSearch] = useState(instructorName(section?.instructor));
    const [instructorResults, setInstructorResults] = useState<Instructor[]>([]);
    const [isInstructorSearching, setIsInstructorSearching] = useState(false);
    const [selectedDays, setSelectedDays] = useState<string[]>(normaliseSchedule(section?.schedule));
    const [meetingStartsAt, setMeetingStartsAt] = useState<TimeParts>(parseTime(section?.meeting_starts_at));
    const [meetingEndsAt, setMeetingEndsAt] = useState<TimeParts>(parseTime(section?.meeting_ends_at));
    const selectedInstructorId = selectedInstructor?.instructor_id
        ? String(selectedInstructor.instructor_id)
        : instructorSearch && instructorSearch.trim()
          ? '-1'
          : '';

    const filteredDepartments = useMemo(() => {
        if (!selectedBranchId) {
            return [];
        }

        return props.departments.filter((department) => String(department.branch_id) === selectedBranchId);
    }, [props.departments, selectedBranchId]);

    const filteredCourses = useMemo(() => {
        return props.courses.filter((course) => {
            if (selectedBranchId && String(course.branch_id) !== selectedBranchId) {
                return false;
            }

            if (selectedDepartmentId && String(course.department_id) !== selectedDepartmentId) {
                return false;
            }

            return true;
        });
    }, [props.courses, selectedBranchId, selectedDepartmentId]);

    const filteredSubjects = useMemo(() => {
        if (!selectedCourseId) {
            return [];
        }

        return props.subjects.filter((subject) => String(subject.course_id) === selectedCourseId);
    }, [props.subjects, selectedCourseId]);

    useEffect(() => {
        if (!selectedDepartmentId) {
            return;
        }

        if (!filteredDepartments.some((department) => String(department.department_id) === selectedDepartmentId)) {
            setSelectedDepartmentId('');
            setSelectedCourseId('');
            setSelectedSubjectId('');
        }
    }, [filteredDepartments, selectedDepartmentId]);

    useEffect(() => {
        if (!selectedCourseId) {
            return;
        }

        if (!filteredCourses.some((course) => String(course.course_id) === selectedCourseId)) {
            setSelectedCourseId('');
            setSelectedSubjectId('');
        }
    }, [filteredCourses, selectedCourseId]);

    useEffect(() => {
        if (!selectedSubjectId) {
            return;
        }

        if (!filteredSubjects.some((subject) => String(subject.subject_id) === selectedSubjectId)) {
            setSelectedSubjectId('');
        }
    }, [filteredSubjects, selectedSubjectId]);

    useEffect(() => {
        if (!selectedInstructor || !selectedBranchId || !selectedInstructor.branch_id) {
            return;
        }

        if (String(selectedInstructor.branch_id) !== selectedBranchId) {
            setSelectedInstructor(null);
            setInstructorSearch('');
        }
    }, [selectedBranchId, selectedInstructor]);

    useEffect(() => {
        const search = instructorSearch.trim();

        if (search.length < 4 || search === instructorName(selectedInstructor)) {
            setInstructorResults([]);
            setIsInstructorSearching(false);
            return;
        }

        const controller = new AbortController();
        const timeout = window.setTimeout(async () => {
            setIsInstructorSearching(true);

            const params = new URLSearchParams({ search });

            if (selectedBranchId) {
                params.set('branch_id', selectedBranchId);
            }

            try {
                const response = await fetch(`${route('section.instructors.search')}?${params.toString()}`, {
                    signal: controller.signal,
                    headers: { Accept: 'application/json' },
                });

                if (!response.ok) {
                    setInstructorResults([]);
                    return;
                }

                const payload = (await response.json()) as { data: Instructor[] };
                setInstructorResults(payload.data ?? []);
            } catch (error) {
                if (!controller.signal.aborted) {
                    setInstructorResults([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsInstructorSearching(false);
                }
            }
        }, 300);

        return () => {
            window.clearTimeout(timeout);
            controller.abort();
        };
    }, [instructorSearch, selectedBranchId, selectedInstructor]);

    const toggleScheduleDay = (day: string) => {
        setSelectedDays((current) => (current.includes(day) ? current.filter((value) => value !== day) : [...current, day]));
    };

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Academic', href: '' },
        { title: 'Sections', href: listHref },
        { title: editMode ? 'Edit Section' : 'Create Section', href: '' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={editMode ? 'Edit Section' : 'Create Section'} />

            <AdminFormShell
                title={editMode ? 'Edit Section' : 'Create Section'}
                description={editMode ? 'Update the section details and assignment.' : 'Create a section by selecting its academic path first.'}
                backHref={listHref}
                backLabel="Back to sections"
            >
                <Form
                    action={editMode ? route('section.update', section.section_id) : route('section.store')}
                    method={editMode ? 'put' : 'post'}
                    className="h-full px-10"
                >
                    {({ processing, errors }) => (
                        <div className="flex h-full flex-col justify-between gap-4">
                            <div className="flex flex-col gap-3">
                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Branch <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Select value={selectedBranchId} onValueChange={setSelectedBranchId}>
                                            <SelectTrigger className="h-10 shadow-none">
                                                <SelectValue placeholder="Select branch" />
                                            </SelectTrigger>

                                            <SelectContent>
                                                {props.branches.map((branch) => (
                                                    <SelectItem key={branch.branch_id} value={String(branch.branch_id)}>
                                                        {branch.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>

                                        <InputError className="mt-2" message={errors.branch_id} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Department <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Select value={selectedDepartmentId} onValueChange={setSelectedDepartmentId} disabled={!selectedBranchId}>
                                            <SelectTrigger className="h-10 shadow-none">
                                                <SelectValue placeholder={selectedBranchId ? 'Select department' : 'Select branch first'} />
                                            </SelectTrigger>

                                            <SelectContent>
                                                {filteredDepartments.map((department) => (
                                                    <SelectItem key={department.department_id} value={String(department.department_id)}>
                                                        {department.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>

                                        <InputError className="mt-2" message={errors.department_id} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Course <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Select value={selectedCourseId} onValueChange={setSelectedCourseId} disabled={!selectedDepartmentId}>
                                            <SelectTrigger className="h-10 shadow-none">
                                                <SelectValue placeholder={selectedDepartmentId ? 'Select course' : 'Select department first'} />
                                            </SelectTrigger>

                                            <SelectContent>
                                                {filteredCourses.map((course) => (
                                                    <SelectItem key={course.course_id} value={String(course.course_id)}>
                                                        {course.code ? `${course.code} - ${course.name}` : course.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>

                                        <InputError className="mt-2" message={errors.course_id} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Subject <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Select value={selectedSubjectId} onValueChange={setSelectedSubjectId} disabled={!selectedCourseId}>
                                            <SelectTrigger className="h-10 shadow-none">
                                                <SelectValue placeholder={selectedCourseId ? 'Select subject' : 'Select course first'} />
                                            </SelectTrigger>

                                            <SelectContent>
                                                {filteredSubjects.map((subject) => (
                                                    <SelectItem key={subject.subject_id} value={String(subject.subject_id)}>
                                                        {subject.code ? `${subject.code} - ${subject.name}` : subject.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>

                                        <InputError className="mt-2" message={errors.subject_id} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label htmlFor="code" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Section Code <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Input id="code" name="code" placeholder="e.g. BSCS-1A" defaultValue={section?.code ?? ''} className="h-10" />

                                        <InputError className="mt-2" message={errors.code} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label htmlFor="max_students" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Max Students <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Input
                                            id="max_students"
                                            name="max_students"
                                            type="number"
                                            min="1"
                                            placeholder="e.g. 40"
                                            defaultValue={section?.max_students ?? 40}
                                            className="h-10"
                                        />

                                        <InputError className="mt-2" message={errors.max_students} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">School Year</Label>

                                    <div className="w-full">
                                        <Select value={selectedSchoolYearId} onValueChange={setSelectedSchoolYearId}>
                                            <SelectTrigger className="h-10 shadow-none">
                                                <SelectValue placeholder="Select school year" />
                                            </SelectTrigger>

                                            <SelectContent>
                                                {props.schoolYears.map((schoolYear) => (
                                                    <SelectItem key={schoolYear.school_year_id} value={String(schoolYear.school_year_id)}>
                                                        {schoolYear.start_year}-{schoolYear.end_year}
                                                        {schoolYear.is_active ? ' (Active)' : ''}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>

                                        <InputError className="mt-2" message={errors.school_year_id} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">Instructor</Label>

                                    <div className="w-full">
                                        <div className="relative">
                                            <Input
                                                startIcon={<Search className="size-4" />}
                                                endIcon={selectedInstructor ? <X className="size-4" /> : undefined}
                                                onEndIconClick={() => {
                                                    setSelectedInstructor(null);
                                                    setInstructorSearch('');
                                                }}
                                                value={instructorSearch}
                                                onChange={(event) => {
                                                    setInstructorSearch(event.target.value);
                                                    setSelectedInstructor(null);
                                                }}
                                                placeholder="Search instructor"
                                                className="h-10"
                                            />

                                            {isInstructorSearching && (
                                                <div className="absolute z-50 mt-1 w-full rounded-md border border-slate-200 bg-white p-3 text-sm text-slate-500 shadow-lg">
                                                    <Spinner className="mr-2 inline h-4 w-4" /> Searching...
                                                </div>
                                            )}
                                            {!isInstructorSearching && instructorResults.length > 0 && (
                                                <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-slate-200 bg-white py-1 shadow-lg">
                                                    {instructorResults.map((instructor) => (
                                                        <button
                                                            key={instructor.instructor_id}
                                                            type="button"
                                                            className="flex w-full cursor-pointer flex-col px-4 py-2 text-left text-sm hover:bg-slate-100"
                                                            onClick={() => {
                                                                setSelectedInstructor(instructor);
                                                                setInstructorSearch(instructorName(instructor));
                                                                setInstructorResults([]);
                                                            }}
                                                        >
                                                            <span className="font-semibold text-slate-900">{instructorName(instructor)}</span>
                                                            <span className="text-xs text-slate-500">
                                                                {instructor.email} {instructor.branch ? `• ${(instructor.branch as any).name}` : ''}
                                                            </span>
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                            {!isInstructorSearching &&
                                                instructorSearch &&
                                                instructorSearch.trim().length >= 4 &&
                                                instructorResults.length === 0 &&
                                                !selectedInstructor && (
                                                    <div className="absolute z-50 mt-1 w-full rounded-md border border-slate-200 bg-white p-3 text-sm text-slate-400 shadow-lg">
                                                        No instructors found.
                                                    </div>
                                                )}
                                        </div>

                                        <InputError className="mt-2" message={errors.instructor_id} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">Schedule</Label>

                                    <div className="w-full">
                                        <div className="grid grid-cols-7 gap-2">
                                            {scheduleDays.map((day) => {
                                                const selected = selectedDays.includes(day);

                                                return (
                                                    <button
                                                        key={day}
                                                        type="button"
                                                        className={cn(
                                                            'h-9 cursor-pointer rounded-md border text-xs font-semibold',
                                                            selected
                                                                ? 'bg-blue border-blue-600 text-white'
                                                                : 'border-input bg-white text-slate-600 hover:bg-slate-50',
                                                        )}
                                                        onClick={() => toggleScheduleDay(day)}
                                                    >
                                                        {day}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <InputError className="mt-2" message={errors.schedule} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label htmlFor="meeting_url" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Meeting URL
                                    </Label>

                                    <div className="w-full">
                                        <Input
                                            id="meeting_url"
                                            name="meeting_url"
                                            placeholder="https://meet.google.com/..."
                                            defaultValue={section?.meeting_url ?? ''}
                                            className="h-10"
                                        />

                                        <InputError className="mt-2" message={errors.meeting_url} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">Meeting Start</Label>

                                    <div className="w-full">
                                        <TimeSelectGroup value={meetingStartsAt} onChange={setMeetingStartsAt} />

                                        <InputError className="mt-2" message={errors.meeting_starts_at} />
                                    </div>
                                </div>
                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">Meeting End</Label>

                                    <div className="w-full">
                                        <TimeSelectGroup value={meetingEndsAt} onChange={setMeetingEndsAt} />

                                        <InputError className="mt-2" message={errors.meeting_ends_at} />
                                    </div>
                                </div>
                            </div>

                            <input type="hidden" name="schedule" value="" />
                            {selectedDays.map((day) => (
                                <input key={day} type="hidden" name="schedule[]" value={day} />
                            ))}
                            <input type="hidden" name="course_id" value={selectedCourseId} />
                            <input type="hidden" name="subject_id" value={selectedSubjectId} />
                            <input type="hidden" name="school_year_id" value={selectedSchoolYearId} />
                            <input type="hidden" name="instructor_id" value={selectedInstructorId} />
                            <input type="hidden" name="meeting_starts_at" value={serializeTime(meetingStartsAt)} />
                            <input type="hidden" name="meeting_ends_at" value={serializeTime(meetingEndsAt)} />

                            <div className="flex justify-end gap-2">
                                <Button asChild type="button" variant="secondary">
                                    <Link href={listHref}>Cancel</Link>
                                </Button>

                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    {editMode ? 'Update Section' : 'Create Section'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </AdminFormShell>
        </AppLayout>
    );
}
