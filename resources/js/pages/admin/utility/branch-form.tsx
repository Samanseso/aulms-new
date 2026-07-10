import AdminFormShell from '@/components/admin-form-shell';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import type { Branch, BreadcrumbItem } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';

const listHref = route('branch.index');

export default function BranchForm() {
    const { props } = usePage<{ branch: Branch | null }>();
    const branch = props.branch;
    const editMode = !!branch;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Utilities', href: '' },
        { title: 'Branches', href: listHref },
        { title: editMode ? 'Edit Branch' : 'Create Branch', href: '' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={editMode ? 'Edit Branch' : 'Create Branch'} />

            <AdminFormShell
                title={editMode ? 'Edit Branch' : 'Create Branch'}
                description={editMode ? 'Update branch details.' : 'Create a branch record.'}
                backHref={listHref}
                backLabel="Back to branches"
            >
                <Form
                    action={editMode ? route('branch.update', branch.branch_id) : route('branch.store')}
                    method={editMode ? 'put' : 'post'}
                    className="h-full px-10"
                >
                    {({ processing, errors }) => (
                        <div className="flex h-full flex-col justify-between gap-4">
                            <div className="flex flex-col">
                                <div className="flex flex-col gap-3">
                                    {/* Branch Name */}
                                    <div className="flex">
                                        <Label htmlFor="name" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Name <span className="text-red">*</span>
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="name"
                                                name="name"
                                                placeholder="Enter branch name"
                                                defaultValue={branch?.name ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.name} />
                                        </div>
                                    </div>

                                    {/* Contact */}
                                    <div className="flex">
                                        <Label htmlFor="contact" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Contact
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="contact"
                                                name="contact"
                                                placeholder="e.g. (02) 1234-5678"
                                                defaultValue={branch?.contact ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.contact} />
                                        </div>
                                    </div>

                                    {/* Address */}
                                    <div className="flex">
                                        <Label htmlFor="address" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Address
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="address"
                                                name="address"
                                                placeholder="Enter address"
                                                defaultValue={branch?.address ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.address} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2">
                                <Button asChild type="button" variant="secondary">
                                    <Link href={listHref}>Cancel</Link>
                                </Button>

                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    {editMode ? 'Update Branch' : 'Create Branch'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </AdminFormShell>
        </AppLayout>
    );
}
