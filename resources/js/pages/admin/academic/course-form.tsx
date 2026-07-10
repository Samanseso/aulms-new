import AdminFormShell from '@/components/admin-form-shell';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import type { Branch, BreadcrumbItem, Course, Department } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

const listHref = route('course.index');

export default function CourseForm() {
    const { props } = usePage<{
        course: Course | null;
        branches: Branch[];
        departments: Department[];
    }>();
    const course = props.course;
    const editMode = !!course;
    const [selectedBranchId, setSelectedBranchId] = useState(course?.branch_id ? String(course.branch_id) : '');
    const [selectedDepartmentId, setSelectedDepartmentId] = useState(course?.department_id ? String(course.department_id) : '');

    const filteredDepartments = useMemo(() => {
        if (!selectedBranchId) {
            return [];
        }

        return props.departments.filter((department) => String(department.branch_id) === selectedBranchId);
    }, [props.departments, selectedBranchId]);

    useEffect(() => {
        if (!selectedDepartmentId) {
            return;
        }

        if (!filteredDepartments.some((department) => String(department.department_id) === selectedDepartmentId)) {
            setSelectedDepartmentId('');
        }
    }, [filteredDepartments, selectedDepartmentId]);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Utilities', href: '' },
        { title: 'Courses', href: listHref },
        { title: editMode ? 'Edit Course' : 'Create Course', href: '' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={editMode ? 'Edit Course' : 'Create Course'} />

            <AdminFormShell
                title={editMode ? 'Edit Course' : 'Create Course'}
                description={editMode ? 'Update the course branch, department, and identity.' : 'Create a course under a branch and department.'}
                backHref={listHref}
                backLabel="Back to courses"
            >
                <Form
                    action={editMode ? route('course.update', course.course_id) : route('course.store')}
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

                                    {/* Course Name */}
                                    <div className="flex">
                                        <Label htmlFor="name" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Name <span className="text-red">*</span>
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="name"
                                                name="name"
                                                placeholder="Enter course name"
                                                defaultValue={course?.name ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.name} />
                                        </div>
                                    </div>

                                    {/* Course Code */}
                                    <div className="flex">
                                        <Label htmlFor="code" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Code <span className="text-red">*</span>
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="code"
                                                name="code"
                                                placeholder="Enter course code"
                                                defaultValue={course?.code ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.code} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <input type="hidden" name="branch_id" value={selectedBranchId} />
                            <input type="hidden" name="department_id" value={selectedDepartmentId} />

                            <div className="flex justify-end gap-2">
                                <Button asChild type="button" variant="secondary">
                                    <Link href={listHref}>Cancel</Link>
                                </Button>

                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    {editMode ? 'Update Course' : 'Create Course'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </AdminFormShell>
        </AppLayout>
    );
}
