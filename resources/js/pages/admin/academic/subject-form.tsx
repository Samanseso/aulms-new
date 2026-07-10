import AdminFormShell from '@/components/admin-form-shell';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import type { Branch, BreadcrumbItem, Course, Department, Subject } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

const listHref = route('subject.index');

export default function SubjectForm() {
    const { props } = usePage<{
        subject: Subject | null;
        selectedCourse: Course | null;
        branches: Branch[];
        departments: Department[];
        courses: Course[];
        semester: string | null;
    }>();

    const subject = props.subject;
    const selectedCourse = subject?.course ?? props.selectedCourse;
    const editMode = !!subject;
    const [selectedBranchId, setSelectedBranchId] = useState(selectedCourse?.branch_id ? String(selectedCourse.branch_id) : '');
    const [selectedDepartmentId, setSelectedDepartmentId] = useState(selectedCourse?.department_id ? String(selectedCourse.department_id) : '');
    const [selectedCourseId, setSelectedCourseId] = useState(selectedCourse?.course_id ? String(selectedCourse.course_id) : '');
    const [semester, setSemester] = useState(subject?.semester ?? '');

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

    useEffect(() => {
        if (!selectedDepartmentId) {
            return;
        }

        if (!filteredDepartments.some((department) => String(department.department_id) === selectedDepartmentId)) {
            setSelectedDepartmentId('');
            setSelectedCourseId('');
        }
    }, [filteredDepartments, selectedDepartmentId]);

    useEffect(() => {
        if (!selectedCourseId) {
            return;
        }

        if (!filteredCourses.some((course) => String(course.course_id) === selectedCourseId)) {
            setSelectedCourseId('');
        }
    }, [filteredCourses, selectedCourseId]);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Academic', href: '' },
        { title: 'Subjects', href: listHref },
        { title: editMode ? 'Edit Subject' : 'Create Subject', href: '' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={editMode ? 'Edit Subject' : 'Create Subject'} />

            <AdminFormShell
                title={editMode ? 'Edit Subject' : 'Create Subject'}
                description={editMode ? 'Update the subject and its course assignment.' : 'Create a subject under a course.'}
                backHref={listHref}
                backLabel="Back to subjects"
            >
                <Form
                    action={editMode ? route('subject.update', subject.subject_id) : route('subject.store')}
                    method={editMode ? 'put' : 'post'}
                    className="h-full px-10"
                >
                    {({ processing, errors }) => (
                        <div className="flex h-full flex-col justify-between gap-4">
                            <div className="flex flex-col">
                                <div className="flex flex-col gap-3">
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

                                    {/* Department */}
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

                                    {/* Course */}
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

                                    {/* Subject Name */}
                                    <div className="flex">
                                        <Label htmlFor="name" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Subject Name <span className="text-red">*</span>
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="name"
                                                name="name"
                                                placeholder="Enter subject name"
                                                defaultValue={subject?.name ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.name} />
                                        </div>
                                    </div>

                                    {/* Subject Code */}
                                    <div className="flex">
                                        <Label htmlFor="code" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Subject Code
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="code"
                                                name="code"
                                                placeholder="Enter subject code"
                                                defaultValue={subject?.code ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.code} />
                                        </div>
                                    </div>

                                    {/* Semester */}
                                    <div className="flex">
                                        <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Semester <span className="text-red">*</span>
                                        </Label>

                                        <div className="w-full">
                                            <Select value={semester.toString()} onValueChange={setSemester}>
                                                <SelectTrigger className="h-10 shadow-none">
                                                    <SelectValue placeholder="Select semester" />
                                                </SelectTrigger>

                                                <SelectContent>
                                                    <SelectItem value="1">1st Semester</SelectItem>
                                                    <SelectItem value="2">2nd Semester</SelectItem>
                                                    <SelectItem value="Summer">Summer</SelectItem>
                                                </SelectContent>
                                            </Select>

                                            <InputError className="mt-2" message={errors.semester} />
                                        </div>
                                    </div>

                                    {/* Units */}
                                    <div className="flex">
                                        <Label htmlFor="units" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Units
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="units"
                                                name="units"
                                                type="number"
                                                step="0.5"
                                                placeholder="Enter units"
                                                defaultValue={subject?.units != null ? String(subject.units) : ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.units} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <input type="hidden" name="course_id" value={selectedCourseId} />
                            <input type="hidden" name="semester" value={semester} />

                            <div className="flex justify-end gap-2">
                                <Button asChild type="button" variant="secondary">
                                    <Link href={listHref}>Cancel</Link>
                                </Button>

                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    {editMode ? 'Update Subject' : 'Create Subject'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </AdminFormShell>
        </AppLayout>
    );
}
