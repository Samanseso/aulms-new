import AdminFormShell from '@/components/admin-form-shell';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, SchoolYear } from '@/types';
import { Form, Head, Link, usePage } from '@inertiajs/react';

const listHref = route('school-year.index');

export default function SchoolYearForm() {
    const { props } = usePage<{ schoolYear: SchoolYear | null }>();
    const schoolYear = props.schoolYear;
    const editMode = !!schoolYear;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Academic', href: '' },
        { title: 'School Years', href: listHref },
        { title: editMode ? 'Edit School Year' : 'Create School Year', href: '' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={editMode ? 'Edit School Year' : 'Create School Year'} />

            <AdminFormShell
                title={editMode ? 'Edit School Year' : 'Create School Year'}
                description={editMode ? 'Update the school year range and active state.' : 'Create a new school year range.'}
                backHref={listHref}
                backLabel="Back to school years"
            >
                <Form
                    action={editMode ? route('school-year.update', schoolYear.school_year_id) : route('school-year.store')}
                    method={editMode ? 'put' : 'post'}
                    className="h-full px-10"
                >
                    {({ processing, errors }) => (
                        <div className="flex h-full flex-col justify-between gap-4">
                            <div className="flex flex-col">
                                <div className="flex flex-col gap-3">
                                    {/* Start Year */}
                                    <div className="flex">
                                        <Label htmlFor="start_year" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Start Year <span className="text-red">*</span>
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="start_year"
                                                name="start_year"
                                                type="number"
                                                min={1900}
                                                max={9999}
                                                placeholder="Enter start year"
                                                defaultValue={schoolYear?.start_year ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.start_year} />
                                        </div>
                                    </div>

                                    {/* End Year */}
                                    <div className="flex">
                                        <Label htmlFor="end_year" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            End Year <span className="text-red">*</span>
                                        </Label>

                                        <div className="w-full">
                                            <Input
                                                id="end_year"
                                                name="end_year"
                                                type="number"
                                                min={1900}
                                                max={9999}
                                                placeholder="Enter end year"
                                                defaultValue={schoolYear?.end_year ?? ''}
                                                className="h-10"
                                            />

                                            <InputError className="mt-2" message={errors.end_year} />
                                        </div>
                                    </div>

                                    {/* Status */}
                                    <div className="flex">
                                        <Label htmlFor="is_active" className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Status
                                        </Label>

                                        <div className="w-full">
                                            <div className="border-input bg-background flex h-10 items-center rounded-md border px-3">
                                                <input name="is_active" type="hidden" value="0" />

                                                <input
                                                    id="is_active"
                                                    name="is_active"
                                                    type="checkbox"
                                                    value="1"
                                                    defaultChecked={schoolYear?.is_active ?? false}
                                                    className="size-4 rounded border-slate-300"
                                                />

                                                <Label htmlFor="is_active" className="ml-3 cursor-pointer text-sm font-normal text-slate-600">
                                                    Mark this school year as active
                                                </Label>
                                            </div>

                                            <InputError className="mt-2" message={errors.is_active} />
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
                                    {editMode ? 'Update School Year' : 'Create School Year'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </AdminFormShell>
        </AppLayout>
    );
}
