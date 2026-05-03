import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { index, update } from '@/routes/section';
import type { BreadcrumbItem, Instructor, Section, Student } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { ChevronDown, Search, Trash, UserPlus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import CreateEnrollmentModal from '@/components/create-enrollment-modal';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from '@/components/ui/dropdown-menu';
import { CheckedState } from '@radix-ui/react-checkbox';


function formatStudentPlacement(student?: Student): string {
    if (!student?.course) return 'No course assigned';
    return `${student.course.code || '-'}${student.branch?.name ? ` | ${student.branch.name}` : ''}`;
}

const SectionDetails = () => {
    const { section, instructors, students } = usePage<{ section: Section; instructors: Instructor[]; students: Student[] }>().props;

    const [openCreateEnrollment, setOpenCreateEnrollment] = useState(false);

    const [selectedData, setSelectedData] = useState<number[]>([]);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Academic Management', href: '' },
        { title: 'Sections', href: index().url },
        { title: section.code, href: '' },
    ];

    const updatedSelectedData = (enrollment_id: number) => {
        if (selectedData.includes(enrollment_id)) {
            setSelectedData(selectedData => selectedData.filter(data => data !== enrollment_id));
        }
        else {
            setSelectedData([...selectedData, enrollment_id]);
        }
    }

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(section.enrollments.map(enrollment => enrollment.enrollment_id));
        }
        else {
            setSelectedData([]);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={section.code} />

            {openCreateEnrollment && (
                <CreateEnrollmentModal
                    section={section}
                    students={students}
                    setOpen={setOpenCreateEnrollment}
                />
            )}

            <div className="m-4 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-4 h-[calc(100vh-112px)]">

                {/* ───────── LEFT SIDE ───────── */}
                <Card className="flex flex-col overflow-hidden">

                    {/* Header */}
                    <div className="relative p-6 border-b overflow-hidden bg-gradient-to-br from-red-100 via-white to-blue-100 h-[12rem]">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(239,68,68,0.15),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.18),_transparent_35%)]" />
                        <div className="relative space-y-1">
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                                {section.subject?.code ?? 'Section'}
                            </p>
                            <h1 className="text-2xl font-semibold text-slate-900">
                                {section.code}
                            </h1>
                            {section.subject?.name && (
                                <p className="text-sm text-slate-500">{section.subject.name}</p>
                            )}
                        </div>
                    </div>

                    {/* Form */}
                    <Form
                        action={update({ section: section.section_id })}
                        method="put"
                        className="flex-1"
                        onError={(e) => console.log(e)}
                    >
                        {({ processing, errors }) => (
                            <div className="p-6 h-full flex flex-col gap-3">
                                <div className="mt-3 grid gap-3">

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500">
                                            Section Code
                                        </Label>
                                        <div className="flex-1">
                                            <Input
                                                name="code"
                                                defaultValue={section.code || ''}
                                                placeholder="BSCS 3A"
                                            />
                                            <InputError message={errors.code} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500">
                                            Instructor
                                        </Label>
                                        <div className="flex-1">
                                            <Select
                                                name="instructor_id"
                                                defaultValue={section.instructor_id?.toString()}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select instructor" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {instructors.map((instructor) => (
                                                        <SelectItem
                                                            key={instructor.instructor_id}
                                                            value={instructor.instructor_id.toString()}
                                                        >
                                                            {instructor.first_name} {instructor.last_name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <InputError message={errors.instructor_id} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500">
                                            Schedule
                                        </Label>
                                        <div className="flex-1">
                                            <Input
                                                name="schedule"
                                                defaultValue={section.schedule || ''}
                                                placeholder="MWF 10:00–11:00"
                                            />
                                            <InputError message={errors.schedule} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500">
                                            Meeting URL
                                        </Label>
                                        <div className="flex-1">
                                            <Input
                                                name="meeting_url"
                                                type="url"
                                                defaultValue={section.meeting_url || ''}
                                                placeholder="https://meet.google.com/code"
                                            />
                                            <InputError message={errors.meeting_url} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500">
                                            Start Time
                                        </Label>
                                        <div className="flex-1">
                                            <Input
                                                name="meeting_starts_at"
                                                defaultValue={section.meeting_starts_at || ''}
                                            />
                                            <InputError message={errors.meeting_starts_at} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500">
                                            End Time
                                        </Label>
                                        <div className="flex-1">
                                            <Input
                                                name="meeting_ends_at"
                                                defaultValue={section.meeting_ends_at || ''}
                                            />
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
                <Card className="flex flex-col border shadow-sm h-full overflow-hidden">

                    {/* Header */}
                    <div className="px-6 py-4 border-b flex items-center justify-between shrink-0">

                        {selectedData.length > 0 ? (
                            <div className="flex items-center bg-gray-100 rounded-full pe-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="rounded-full hover:bg-gray-400"
                                    onClick={() => setSelectedData([])}
                                >
                                    <X size={18} />
                                </Button>
                                <p className="text-sm text-muted-foreground">
                                    {selectedData.length} selected
                                </p>
                                <Form
                                    action={route('enrollment.bulk_delete')}
                                    method="delete"
                                    onSuccess={() => setSelectedData([])}
                                >
                                    {({ processing }) => (
                                        <>
                                            {selectedData.map((id, i) => (
                                                <input
                                                    key={id}
                                                    type="hidden"
                                                    name={`enrollment_ids[${i}]`}
                                                    value={id}
                                                />
                                            ))}
                                            <Button
                                                type="submit"
                                                variant="ghost"
                                                className="text-red-500"
                                                disabled={processing}
                                            >
                                                {processing ? <Spinner /> : <Trash size={16} />}
                                                Remove
                                            </Button>
                                        </>
                                    )}
                                </Form>
                            </div>
                        ) : (
                            // <h3 className="font-semibold text-slate-900 mb-0">Enrolled Students</h3>
                            <Input placeholder='Search roster' startIcon={<Search size={18} />} className='w-45' />
                        )}

                        <div className='flex items-center gap-3'>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost">More <ChevronDown /></Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>

                                </DropdownMenuContent>
                            </DropdownMenu>
                            <Button variant="outline" onClick={() => setOpenCreateEnrollment(true)}>
                                <UserPlus className="size-4" />
                                Add Student
                            </Button>
                        </div>

                    </div>

                    {/* Table */}
                    <div className="flex-1 overflow-auto [&::-webkit-scrollbar]:w-0">
                        {section.enrollments.length > 0 ? (
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-white">
                                        <th className="ps-6 pe-2 h-8">
                                            <Checkbox
                                                className="size-5 mt-1.25 cursor-pointer"
                                                checked={selectedData.length === section.enrollments.length}
                                                onCheckedChange={(checked) => selectAllData(checked)}
                                            />
                                        </th>
                                        <th className="px-4 text-left text-xs font-semibold uppercase text-slate-500 whitespace-nowrap">
                                            Student
                                        </th>
                                        <th className="px-4 text-left text-xs font-semibold uppercase text-slate-500 whitespace-nowrap">
                                            Student No.
                                        </th>
                                        <th className="px-4 text-left text-xs font-semibold uppercase text-slate-500 whitespace-nowrap">
                                            Year
                                        </th>
                                        <th className="px-4 text-left text-xs font-semibold uppercase text-slate-500 whitespace-nowrap">
                                            Course
                                        </th>
                                        <th className="ps-2 pe-6" />
                                    </tr>
                                </thead>

                                <tbody>
                                    {section.enrollments.map((enrollment, idx) => {
                                        const isSelected = selectedData.includes(enrollment.enrollment_id);
                                        return (
                                            <tr
                                                key={enrollment.enrollment_id}
                                                onClick={() => updatedSelectedData(enrollment.enrollment_id)}
                                                className={cn(
                                                    'border-t border-gray-200 cursor-pointer',
                                                    isSelected
                                                        ? 'bg-blue-50'
                                                        : idx % 2 === 0
                                                            ? 'bg-stone-50 hover:bg-blue-50'
                                                            : 'bg-white hover:bg-blue-50',
                                                )}
                                            >
                                                <td className="ps-7 pe-2">
                                                    <div className="flex justify-center">
                                                        <Checkbox
                                                            className="size-5 bg-white cursor-pointer"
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

                                                <td className="px-4 py-2 text-sm text-slate-600 whitespace-nowrap">
                                                    {enrollment.student?.student_number ?? '—'}
                                                </td>

                                                <td className="px-4 py-2 text-sm text-slate-600 whitespace-nowrap">
                                                    Year {enrollment.student?.year_level ?? '—'}
                                                </td>

                                                <td className="px-4 py-2 text-sm text-slate-600">
                                                    {enrollment.student?.course ? (
                                                        <>
                                                            <span className="font-medium">
                                                                {enrollment.student.course.code || '—'}
                                                            </span>
                                                            <br />
                                                            <span className="text-xs text-slate-400">
                                                                {enrollment.student.course.name}
                                                            </span>
                                                        </>
                                                    ) : '—'}
                                                </td>

                                                <td
                                                    className="ps-2 pe-6 py-2"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <Form
                                                        action={route('enrollment.destroy', enrollment.enrollment_id)}
                                                        method="delete"
                                                    >
                                                        {({ processing }) => (
                                                            <Button
                                                                type="submit"
                                                                variant="ghost"
                                                                size="sm"
                                                                disabled={processing}
                                                                className="text-slate-400 hover:text-rose-500 hover:bg-rose-50"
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
                        ) : (
                            <div className="flex items-center justify-center h-full text-sm text-slate-400">
                                No students enrolled
                            </div>
                        )}
                    </div>
                </Card>

            </div>
        </AppLayout>
    );
};

export default SectionDetails;