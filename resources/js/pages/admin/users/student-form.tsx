import AdminFormShell from '@/components/admin-form-shell';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import type { Branch, BreadcrumbItem, Course, Student } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

const listHref = route('student.index');

export default function StudentForm() {
    const { props } = usePage<{
        student: Student | null;
        branches: Branch[];
        courses: Course[];
    }>();

    const student = props.student;
    const editMode = !!student;
    const [selectedBranchId, setSelectedBranchId] = useState(student?.branch_id ? String(student.branch_id) : '');
    const [selectedCourseId, setSelectedCourseId] = useState(student?.course_id ? String(student.course_id) : '');
    const [selectedYearLevel, setSelectedYearLevel] = useState(String(student?.year_level || 1));
    const [selectedStatus, setSelectedStatus] = useState(student?.user?.status || 'active');

    const filteredCourses = useMemo(() => {
        if (!selectedBranchId) {
            return [];
        }

        return props.courses.filter((course) => String(course.branch_id) === selectedBranchId);
    }, [props.courses, selectedBranchId]);

    useEffect(() => {
        if (!selectedCourseId) {
            return;
        }

        if (!filteredCourses.some((course) => String(course.course_id) === selectedCourseId)) {
            setSelectedCourseId('');
        }
    }, [filteredCourses, selectedCourseId]);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'User Management', href: '' },
        { title: 'Students', href: listHref },
        { title: editMode ? 'Edit Student' : 'Create Student', href: '' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={editMode ? 'Edit Student' : 'Create Student'} />

            <AdminFormShell
                title={editMode ? 'Edit Student' : 'Create Student'}
                description={editMode ? 'Update the student profile and account status.' : 'Create a student profile and account.'}
                backHref={listHref}
                backLabel="Back to students"
            >
                <Form
                    action={editMode ? route('student.update', student.student_id) : route('student.store')}
                    method={editMode ? 'patch' : 'post'}
                    className="h-full px-10"
                >
                    {({ processing, errors }) => (
                        <div className="flex h-full flex-col justify-between gap-4">
                            {editMode && <input type="hidden" name="user_id" value={student.user_id} />}

                            <div className="flex flex-col gap-3">
                                {/* First Name */}
                                <div className="flex">
                                    <Label htmlFor="first_name" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        First Name <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Input
                                            id="first_name"
                                            name="first_name"
                                            placeholder="Enter first name"
                                            defaultValue={student?.first_name ?? ''}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.first_name} />
                                    </div>
                                </div>

                                {/* Middle Name */}
                                <div className="flex">
                                    <Label htmlFor="middle_name" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Middle Name
                                    </Label>

                                    <div className="w-full">
                                        <Input
                                            id="middle_name"
                                            name="middle_name"
                                            placeholder="Enter middle name"
                                            defaultValue={student?.middle_name ?? ''}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.middle_name} />
                                    </div>
                                </div>

                                {/* Last Name */}
                                <div className="flex">
                                    <Label htmlFor="last_name" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Last Name <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Input
                                            id="last_name"
                                            name="last_name"
                                            placeholder="Enter last name"
                                            defaultValue={student?.last_name ?? ''}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.last_name} />
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="flex">
                                    <Label htmlFor="email" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Email <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="Enter email address"
                                            defaultValue={student?.email ?? ''}
                                            readOnly={editMode}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.email} />
                                    </div>
                                </div>

                                {/* Student Number */}
                                <div className="flex">
                                    <Label htmlFor="student_number" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Student No. <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Input
                                            id="student_number"
                                            name="student_number"
                                            placeholder="Enter student number"
                                            defaultValue={student?.student_number ?? ''}
                                            readOnly={editMode}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.student_number} />
                                    </div>
                                </div>

                                {/* Branch */}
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

                                {/* Course */}
                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Course <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Select value={selectedCourseId} onValueChange={setSelectedCourseId} disabled={!selectedBranchId}>
                                            <SelectTrigger className="h-10 shadow-none">
                                                <SelectValue placeholder={selectedBranchId ? 'Select course' : 'Select branch first'} />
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

                                {/* Year Level */}
                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Year Level <span className="text-red">*</span>
                                    </Label>

                                    <div className="w-full">
                                        <Select value={selectedYearLevel} onValueChange={setSelectedYearLevel}>
                                            <SelectTrigger className="h-10 shadow-none">
                                                <SelectValue placeholder="Select year level" />
                                            </SelectTrigger>

                                            <SelectContent>
                                                <SelectItem value="1">1st Year</SelectItem>
                                                <SelectItem value="2">2nd Year</SelectItem>
                                                <SelectItem value="3">3rd Year</SelectItem>
                                                <SelectItem value="4">4th Year</SelectItem>
                                            </SelectContent>
                                        </Select>

                                        <InputError className="mt-2" message={errors.year_level} />
                                    </div>
                                </div>

                                {editMode && (
                                    <div className="flex">
                                        <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Status <span className="text-red">*</span>
                                        </Label>

                                        <div className="w-full">
                                            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                                                <SelectTrigger className="h-10 shadow-none">
                                                    <SelectValue placeholder="Select status" />
                                                </SelectTrigger>

                                                <SelectContent>
                                                    <SelectItem value="active">Active</SelectItem>
                                                    <SelectItem value="inactive">Inactive</SelectItem>
                                                </SelectContent>
                                            </Select>

                                            <InputError className="mt-2" message={errors.status} />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <input type="hidden" name="branch_id" value={selectedBranchId} />
                            <input type="hidden" name="course_id" value={selectedCourseId} />
                            <input type="hidden" name="year_level" value={selectedYearLevel} />
                            {editMode && <input type="hidden" name="status" value={selectedStatus} />}

                            <div className="flex justify-end gap-2">
                                <Button asChild type="button" variant="secondary">
                                    <Link href={listHref}>Cancel</Link>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    {editMode ? 'Update Student' : 'Create Student'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </AdminFormShell>
        </AppLayout>
    );
}
