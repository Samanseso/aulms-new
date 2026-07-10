import CreateEnrollmentModal from '@/components/create-enrollment-modal';
import { EmptyTableState } from '@/components/empty-table-state';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { index, update } from '@/routes/section';
import type { BreadcrumbItem, Instructor, Section, Student } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { CheckedState } from '@radix-ui/react-checkbox';
import { ChevronDown, ChevronLeft, ChevronRight, Search, Trash, UserPlus, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';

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
        return scheduleDays.filter((day) => schedule.toUpperCase().includes(day));
    }

    return [];
}

function TimeSelectGroup({ value, onChange }: { value: TimeParts; onChange: (value: TimeParts) => void }) {
    return (
        <div className="grid grid-cols-3 gap-2">
            <Select value={value.hour} onValueChange={(hour) => onChange({ ...value, hour })}>
                <SelectTrigger className="h-10">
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
                <SelectTrigger className="h-10">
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
                <SelectTrigger className="h-10">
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

function formatStudentPlacement(student?: Student): string {
    if (!student?.course) return 'No course assigned';
    return `${student.course.code || '-'}${student.branch?.name ? ` | ${student.branch.name}` : ''}`;
}

const SectionDetails = () => {
    const { section, instructors, students } = usePage<{ section: Section; instructors: Instructor[]; students: Student[] }>().props;

    const [openCreateEnrollment, setOpenCreateEnrollment] = useState(false);

    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const perPage = 10;

    const filteredEnrollments =
        searchQuery.trim() === ''
            ? section.enrollments
            : section.enrollments.filter(({ student }) => {
                  const q = searchQuery.toLowerCase();
                  const fullName = `${student?.first_name ?? ''} ${student?.last_name ?? ''}`.toLowerCase();
                  const studentNo = (student?.student_number ?? '').toLowerCase();
                  const courseCode = (student?.course?.code ?? '').toLowerCase();
                  return fullName.includes(q) || studentNo.includes(q) || courseCode.includes(q);
              });

    const totalPages = Math.max(1, Math.ceil(filteredEnrollments.length / perPage));
    const paginatedEnrollments = filteredEnrollments.slice((currentPage - 1) * perPage, currentPage * perPage);

    const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(section.instructor ?? null);
    const [instructorSearch, setInstructorSearch] = useState(
        selectedInstructor ? `${selectedInstructor.first_name} ${selectedInstructor.last_name}` : '',
    );
    const [instructorResults, setInstructorResults] = useState<Instructor[]>([]);
    const [isInstructorSearching, setIsInstructorSearching] = useState(false);

    const selectedInstructorId = selectedInstructor?.instructor_id
        ? String(selectedInstructor.instructor_id)
        : instructorSearch && instructorSearch.trim()
          ? '-1'
          : '';

    useEffect(() => {
        const search = instructorSearch.trim();

        if (search.length < 4 || search === (selectedInstructor ? `${selectedInstructor.first_name} ${selectedInstructor.last_name}` : '')) {
            setInstructorResults([]);
            setIsInstructorSearching(false);
            return;
        }

        const controller = new AbortController();
        const timeout = window.setTimeout(async () => {
            setIsInstructorSearching(true);

            const params = new URLSearchParams({ search });
            const branchId = section.course?.branch_id;
            if (branchId) {
                params.set('branch_id', String(branchId));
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
    }, [instructorSearch, section.course?.branch_id, selectedInstructor]);

    const [selectedData, setSelectedData] = useState<number[]>([]);
    const [selectedDays, setSelectedDays] = useState<string[]>(normaliseSchedule(section.schedule));
    const [meetingStartsAt, setMeetingStartsAt] = useState<TimeParts>(parseTime(section.meeting_starts_at));
    const [meetingEndsAt, setMeetingEndsAt] = useState<TimeParts>(parseTime(section.meeting_ends_at));

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Academic', href: '' },
        { title: 'Sections', href: index().url },
        { title: section.code, href: '' },
    ];

    const updatedSelectedData = (enrollment_id: number) => {
        if (selectedData.includes(enrollment_id)) {
            setSelectedData((selectedData) => selectedData.filter((data) => data !== enrollment_id));
        } else {
            setSelectedData([...selectedData, enrollment_id]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(section.enrollments.map((enrollment) => enrollment.enrollment_id));
        } else {
            setSelectedData([]);
        }
    };

    const toggleScheduleDay = (day: string) => {
        setSelectedDays((current) => (current.includes(day) ? current.filter((value) => value !== day) : [...current, day]));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={section.code} />

            {openCreateEnrollment && <CreateEnrollmentModal section={section} students={students} setOpen={setOpenCreateEnrollment} />}

            <div className="m-4 grid h-[calc(100vh-112px)] grid-cols-1 gap-4 lg:grid-cols-[1fr_1.4fr]">
                {/* ───────── LEFT SIDE ───────── */}
                <Card className="flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="flex h-[10rem] items-center justify-between overflow-hidden border-b bg-blue-50 p-6">
                        <div className="relative space-y-1">
                            <p className="text-xs tracking-[0.25em] text-slate-400 uppercase">{section.subject?.code ?? 'Section'}</p>
                            <h1 className="text-2xl font-semibold text-slate-900">{section.code}</h1>
                            {section.subject?.name && <p className="text-sm text-slate-500">{section.subject.name}</p>}
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="flex items-center gap-2">
                                <Users className="size-4.5 text-slate-500" />
                                <span>{section.enrollments.length}</span>
                            </div>
                            <span className="text-sm text-slate-500">Students</span>
                        </div>
                    </div>

                    {/* Form */}
                    <Form action={update({ section: section.section_id })} method="put" className="flex-1" onError={(e) => console.log(e)}>
                        {({ processing, errors }) => (
                            <div className="flex h-full flex-col gap-3 p-6">
                                <div className="mt-3 grid gap-3">
                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs text-gray-500 uppercase">Section Code</Label>
                                        <div className="flex-1">
                                            <Input className="h-10" name="code" defaultValue={section.code || ''} placeholder="BSCS 3A" />
                                            <InputError message={errors.code} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs text-gray-500 uppercase">Max Capacity</Label>
                                        <div className="flex-1">
                                            <Input
                                                className="h-10"
                                                name="max_students"
                                                type="number"
                                                min="1"
                                                defaultValue={section.max_students ?? 40}
                                                placeholder="40"
                                            />
                                            <InputError message={errors.max_students} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs text-gray-500 uppercase">Instructor</Label>
                                        <div className="flex-1">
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
                                                                    setInstructorSearch(`${instructor.first_name} ${instructor.last_name}`);
                                                                    setInstructorResults([]);
                                                                }}
                                                            >
                                                                <span className="font-semibold text-slate-900">
                                                                    {instructor.first_name} {instructor.last_name}
                                                                </span>
                                                                <span className="text-xs text-slate-500">
                                                                    {instructor.email}{' '}
                                                                    {instructor.branch ? `• ${(instructor.branch as any).name}` : ''}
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
                                            <input type="hidden" name="instructor_id" value={selectedInstructorId} />
                                            <InputError message={errors.instructor_id} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs text-gray-500 uppercase">Schedule</Label>
                                        <div className="flex-1">
                                            <div className="grid grid-cols-7 gap-2">
                                                {scheduleDays.map((day) => {
                                                    const selected = selectedDays.includes(day);

                                                    return (
                                                        <button
                                                            key={day}
                                                            type="button"
                                                            className={cn(
                                                                'h-10 w-10 cursor-pointer rounded-full border text-[10px] font-semibold',
                                                                selected
                                                                    ? 'bg-blue-200 text-black'
                                                                    : 'border-input bg-white text-slate-600 hover:bg-slate-50',
                                                            )}
                                                            onClick={() => toggleScheduleDay(day)}
                                                        >
                                                            {day}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                            <input type="hidden" name="schedule" value="" />
                                            {selectedDays.map((day) => (
                                                <input key={day} type="hidden" name="schedule[]" value={day} />
                                            ))}
                                            <InputError message={errors.schedule} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs text-gray-500 uppercase">Meeting URL</Label>
                                        <div className="flex-1">
                                            <Input
                                                name="meeting_url"
                                                type="url"
                                                defaultValue={section.meeting_url || ''}
                                                placeholder="https://meet.google.com/code"
                                                className="h-10"
                                            />
                                            <InputError message={errors.meeting_url} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs text-gray-500 uppercase">Start Time</Label>
                                        <div className="flex-1">
                                            <TimeSelectGroup value={meetingStartsAt} onChange={setMeetingStartsAt} />
                                            <input type="hidden" name="meeting_starts_at" value={serializeTime(meetingStartsAt)} />
                                            <InputError message={errors.meeting_starts_at} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs text-gray-500 uppercase">End Time</Label>
                                        <div className="flex-1">
                                            <TimeSelectGroup value={meetingEndsAt} onChange={setMeetingEndsAt} />
                                            <input type="hidden" name="meeting_ends_at" value={serializeTime(meetingEndsAt)} />
                                            <InputError message={errors.meeting_ends_at} />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1" />

                                <div className="flex justify-end gap-2">
                                    <Button type="button" variant="outline" asChild>
                                        <Link href="#">Open resources</Link>
                                    </Button>
                                    <Button disabled={processing} className="px-6">
                                        {processing && <Spinner />}
                                        Save changes
                                    </Button>
                                </div>
                            </div>
                        )}
                    </Form>
                </Card>

                {/* ───────── RIGHT SIDE (ROSTER) ───────── */}
                <Card className="flex h-full flex-col overflow-hidden border shadow-sm">
                    {/* Header */}
                    <div className="flex shrink-0 items-center justify-between border-b px-6 py-4">
                        {selectedData.length > 0 ? (
                            <div className="flex items-center rounded-full bg-gray-100 pe-2">
                                <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-400" onClick={() => setSelectedData([])}>
                                    <X size={18} />
                                </Button>
                                <p className="text-muted-foreground text-sm">{selectedData.length} selected</p>
                                <Form action={route('enrollment.bulk_delete')} method="delete" onSuccess={() => setSelectedData([])}>
                                    {({ processing }) => (
                                        <>
                                            {selectedData.map((id, i) => (
                                                <input key={id} type="hidden" name={`enrollment_ids[${i}]`} value={id} />
                                            ))}
                                            <Button type="submit" variant="ghost" className="text-red-500" disabled={processing}>
                                                {processing ? <Spinner /> : <Trash size={16} />}
                                                Remove
                                            </Button>
                                        </>
                                    )}
                                </Form>
                            </div>
                        ) : (
                            <Input
                                placeholder="Search roster"
                                startIcon={<Search size={18} />}
                                className="w-45"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        )}

                        <div className="flex items-center gap-3">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost">
                                        More <ChevronDown />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent></DropdownMenuContent>
                            </DropdownMenu>
                            <Button onClick={() => setOpenCreateEnrollment(true)}>
                                <UserPlus className="size-4" />
                                Add Student
                            </Button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="max-h-[calc(100vh-250px)] flex-1 overflow-auto [&::-webkit-scrollbar]:w-0">
                        {section.enrollments.length > 0 ? (
                            filteredEnrollments.length > 0 ? (
                                <>
                                    <table className="w-full">
                                        <thead>
                                            <tr className="bg-slate-50">
                                                <th className="h-10 ps-6 pe-2">
                                                    <Checkbox
                                                        className="mt-1.25 size-5 cursor-pointer"
                                                        checked={selectedData.length === section.enrollments.length}
                                                        onCheckedChange={(checked) => selectAllData(checked)}
                                                    />
                                                </th>
                                                <th className="px-4 text-left text-xs font-semibold whitespace-nowrap text-slate-500 uppercase">
                                                    Student
                                                </th>
                                                <th className="px-4 text-left text-xs font-semibold whitespace-nowrap text-slate-500 uppercase">
                                                    Student No.
                                                </th>
                                                <th className="px-4 text-left text-xs font-semibold whitespace-nowrap text-slate-500 uppercase">
                                                    Year
                                                </th>
                                                <th className="px-4 text-left text-xs font-semibold whitespace-nowrap text-slate-500 uppercase">
                                                    Course
                                                </th>
                                                <th className="ps-2 pe-6" />
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {paginatedEnrollments.map((enrollment, idx) => {
                                                const isSelected = selectedData.includes(enrollment.enrollment_id);
                                                return (
                                                    <tr
                                                        key={enrollment.enrollment_id}
                                                        onClick={() => updatedSelectedData(enrollment.enrollment_id)}
                                                        className={cn(
                                                            'cursor-pointer border-t border-gray-200',
                                                            isSelected ? 'bg-blue-100' : 'bg-white hover:bg-blue-50',
                                                        )}
                                                    >
                                                        <td className="ps-7 pe-2">
                                                            <div className="flex justify-center">
                                                                <Checkbox
                                                                    className="size-5 cursor-pointer bg-white"
                                                                    checked={isSelected}
                                                                    onCheckedChange={() => updatedSelectedData(enrollment.enrollment_id)}
                                                                />
                                                            </div>
                                                        </td>

                                                        <td className="px-4 py-2 text-sm">
                                                            <span className="font-medium text-slate-900">
                                                                {enrollment.student?.first_name} {enrollment.student?.last_name}
                                                                <br />
                                                            </span>
                                                        </td>

                                                        <td className="px-4 py-2 text-sm whitespace-nowrap text-slate-600">
                                                            {enrollment.student?.student_number ?? '—'}
                                                        </td>

                                                        <td className="px-4 py-2 text-sm whitespace-nowrap text-slate-600">
                                                            Year {enrollment.student?.year_level ?? '—'}
                                                        </td>

                                                        <td className="px-4 py-2 text-sm text-slate-600">
                                                            {enrollment.student?.course ? (
                                                                <>
                                                                    <span className="font-medium">{enrollment.student.course.code || '—'}</span>
                                                                    <br />
                                                                    <span className="text-xs text-slate-400">{enrollment.student.course.name}</span>
                                                                </>
                                                            ) : (
                                                                '—'
                                                            )}
                                                        </td>

                                                        <td className="py-2 ps-2 pe-6" onClick={(e) => e.stopPropagation()}>
                                                            <Form action={route('enrollment.destroy', enrollment.enrollment_id)} method="delete">
                                                                {({ processing }) => (
                                                                    <Button
                                                                        type="submit"
                                                                        variant="ghost"
                                                                        size="sm"
                                                                        disabled={processing}
                                                                        className="text-slate-400 hover:bg-rose-50 hover:text-rose-500"
                                                                    >
                                                                        {processing ? <Spinner /> : <Trash className="size-4" />}
                                                                    </Button>
                                                                )}
                                                            </Form>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </>
                            ) : (
                                <EmptyTableState message={`No students match "${searchQuery}".`} className="h-full" />
                            )
                        ) : (
                            <EmptyTableState message="No students enrolled yet." className="h-full" />
                        )}
                    </div>
                    {filteredEnrollments.length > 0 && totalPages > 1 && (
                        <div className="flex shrink-0 items-center justify-between border-t px-6 py-3">
                            <p className="text-sm">
                                Showing {(currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filteredEnrollments.length)} of{' '}
                                {filteredEnrollments.length} {searchQuery ? 'results' : 'students'}
                            </p>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                >
                                    <ChevronLeft className="size-4" />
                                </Button>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                    <Button
                                        key={page}
                                        variant={page === currentPage ? 'default' : 'outline'}
                                        size="icon"
                                        onClick={() => setCurrentPage(page)}
                                    >
                                        {page}
                                    </Button>
                                ))}
                                <Button
                                    variant="outline"
                                    size="icon"
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                >
                                    <ChevronRight className="size-4" />
                                </Button>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </AppLayout>
    );
};

export default SectionDetails;
