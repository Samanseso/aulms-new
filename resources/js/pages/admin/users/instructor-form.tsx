import AdminFormShell from '@/components/admin-form-shell';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import type { Branch, BreadcrumbItem, Department, Instructor } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

const listHref = route('instructor.index');

export default function InstructorForm() {
    const { props } = usePage<{
        instructor: Instructor | null;
        branches: Branch[];
        departments: Department[];
    }>();
    const instructor = props.instructor;
    const editMode = !!instructor;
    const [status, setStatus] = useState(instructor?.user?.status || 'active');
    const [selectedBranchId, setSelectedBranchId] = useState(instructor?.branch_id ? String(instructor.branch_id) : '');
    const [selectedDepartmentId, setSelectedDepartmentId] = useState(instructor?.department_id ? String(instructor.department_id) : '');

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
        { title: 'User Management', href: '' },
        { title: 'Instructors', href: listHref },
        { title: editMode ? 'Edit Instructor' : 'Create Instructor', href: '' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={editMode ? 'Edit Instructor' : 'Create Instructor'} />

            <AdminFormShell
                title={editMode ? 'Edit Instructor' : 'Create Instructor'}
                description={editMode ? 'Update the instructor profile and account status.' : 'Create an instructor profile and account.'}
                backHref={listHref}
                backLabel="Back to instructors"
            >
                <Form
                    action={editMode ? route('instructor.update', instructor.instructor_id) : route('instructor.store')}
                    method={editMode ? 'patch' : 'post'}
                    className="h-full px-10"
                >
                    {({ processing, errors }) => (
                        <div className="flex h-full flex-col justify-between gap-4">
                            {editMode && <input type="hidden" name="user_id" value={instructor.user_id} />}

                            <div className="flex flex-col">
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
                                                defaultValue={instructor?.first_name ?? ''}
                                                className="h-10"
                                            />
                                            <InputError className="mt-2" message={errors.first_name} />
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
                                                defaultValue={instructor?.last_name ?? ''}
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
                                                defaultValue={instructor?.email ?? ''}
                                                readOnly={editMode}
                                                className="h-10"
                                            />
                                            <InputError className="mt-2" message={errors.email} />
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

                                    {editMode && (
                                        <div className="flex">
                                            <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                                Status <span className="text-red">*</span>
                                            </Label>

                                            <div className="w-full">
                                                <Select value={status} onValueChange={setStatus}>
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
                            </div>

                            <input type="hidden" name="branch_id" value={selectedBranchId} />
                            <input type="hidden" name="department_id" value={selectedDepartmentId} />

                            <div className="flex justify-end gap-2">
                                <Button asChild type="button" variant="secondary">
                                    <Link href={listHref}>Cancel</Link>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    {editMode ? 'Update Instructor' : 'Create Instructor'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </AdminFormShell>
        </AppLayout>
    );
}
