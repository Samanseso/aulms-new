import AdminFormShell from '@/components/admin-form-shell';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import type { Branch, BreadcrumbItem, Department } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const listHref = route('department.index');

export default function DepartmentForm() {
    const { props } = usePage<{
        department: Department | null;
        branches: Branch[];
    }>();
    const department = props.department;
    const editMode = !!department;
    const [selectedBranchId, setSelectedBranchId] = useState(department?.branch_id ? String(department.branch_id) : '');

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Utilities', href: '' },
        { title: 'Departments', href: listHref },
        { title: editMode ? 'Edit Department' : 'Create Department', href: '' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={editMode ? 'Edit Department' : 'Create Department'} />

            <AdminFormShell
                title={editMode ? 'Edit Department' : 'Create Department'}
                description={editMode ? 'Update department details.' : 'Create a department under a branch.'}
                backHref={listHref}
                backLabel="Back to departments"
            >
                <Form
                    action={editMode ? route('department.update', department.department_id) : route('department.store')}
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

                                    {/* Department Name */}
                                    <div className="flex">
                                        <Label htmlFor="name" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Name <span className="text-red">*</span>
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="name"
                                                name="name"
                                                placeholder="Enter department name"
                                                defaultValue={department?.name ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.name} />
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div className="flex">
                                        <Label htmlFor="description" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Description
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="description"
                                                name="description"
                                                placeholder="Enter description"
                                                defaultValue={department?.description ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.description} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <input type="hidden" name="branch_id" value={selectedBranchId} />

                            <div className="flex justify-end gap-2">
                                <Button asChild type="button" variant="secondary">
                                    <Link href={listHref}>Cancel</Link>
                                </Button>

                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    {editMode ? 'Update Department' : 'Create Department'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </AdminFormShell>
        </AppLayout>
    );
}
