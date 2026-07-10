import SchoolYearController from '@/actions/App/Http/Controllers/SchoolYearController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form } from '@inertiajs/react';
import { SetStateAction } from 'react';
import { Spinner } from './ui/spinner';

interface CreateSchoolYearModalProps {
    setOpen: React.Dispatch<SetStateAction<boolean>>;
    schoolYear?:
        | {
              school_year_id?: number;
              start_year?: number;
              end_year?: number;
              is_active?: boolean;
          }
        | undefined;
    editMode?: boolean;
}

export default function CreateSchoolYearModal({ setOpen, schoolYear = undefined, editMode = false }: CreateSchoolYearModalProps) {
    const schoolYearData = editMode
        ? {
              school_year_id: schoolYear?.school_year_id || 0,
              start_year: schoolYear?.start_year || '',
              end_year: schoolYear?.end_year || '',
              is_active: schoolYear?.is_active ?? false,
          }
        : undefined;

    const routeDef = editMode ? SchoolYearController.update(schoolYearData?.school_year_id || 0) : SchoolYearController.store();

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-card lg:max-w-lg">
                <DialogTitle>{editMode ? 'Edit School Year' : 'Create School Year'}</DialogTitle>
                <DialogDescription>
                    {editMode ? 'Update the details of the school year.' : 'Fill in the details to create a new school year.'}
                </DialogDescription>

                <Form action={routeDef.url} method={routeDef.method} onSuccess={() => setOpen(false)}>
                    {({ processing, errors }) => (
                        <>
                            <div className="mt-5 mb-10 flex flex-col gap-4">
                                {editMode && schoolYearData && <input type="hidden" name="school_year_id" value={schoolYearData.school_year_id} />}

                                <div className="flex">
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="start_year">
                                        Start Year <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="start_year"
                                            name="start_year"
                                            type="number"
                                            min={1900}
                                            max={9999}
                                            placeholder="e.g. 2024"
                                            defaultValue={editMode ? schoolYearData?.start_year : ''}
                                        />
                                        <InputError className="mt-2" message={errors.start_year} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="end_year">
                                        End Year <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="end_year"
                                            name="end_year"
                                            type="number"
                                            min={1900}
                                            max={9999}
                                            placeholder="e.g. 2025"
                                            defaultValue={editMode ? schoolYearData?.end_year : ''}
                                        />
                                        <InputError className="mt-2" message={errors.end_year} />
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <Label className="w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="is_active">
                                        Active
                                    </Label>
                                    <div className="flex w-full items-center gap-3">
                                        <input name="is_active" type="hidden" value="0" />
                                        <input
                                            id="is_active"
                                            name="is_active"
                                            type="checkbox"
                                            value="1"
                                            className="h-4 w-4"
                                            defaultChecked={editMode ? schoolYearData?.is_active : false}
                                        />
                                        <span className="text-sm text-gray-600 dark:text-neutral-400">Mark this school year as active</span>
                                        <InputError className="mt-2" message={errors.is_active} />
                                    </div>
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                                    Cancel
                                </Button>
                                <Button disabled={processing} type="submit">
                                    {processing && <Spinner />}
                                    {editMode ? 'Update' : 'Create'}
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
