import InstructorController from '@/actions/App/Http/Controllers/InstructorController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Instructor } from '@/types';
import { Form } from '@inertiajs/react';
import { SetStateAction } from 'react';
import { Spinner } from './ui/spinner';

interface CreateInstructorModalProps {
    setOpen: React.Dispatch<SetStateAction<boolean>>;
    instructor?: Instructor | undefined;
    editMode?: boolean;
}

export default function CreateInstructorModal({ setOpen, instructor = undefined, editMode = false }: CreateInstructorModalProps) {
    const instructorData: Instructor | undefined = editMode
        ? {
              instructor_id: instructor?.instructor_id || 0,
              first_name: instructor?.first_name || '',
              last_name: instructor?.last_name || '',
              email: instructor?.email || '',
              branch: instructor?.branch || '',
              department: instructor?.department || '',
              user_id: instructor?.user_id || 0,
              user: {
                  user_id: instructor?.user_id || 0,
                  status: instructor?.user?.status || 'active',
              },
          }
        : undefined;
    const controller = editMode ? InstructorController.update.form(instructorData?.instructor_id || 0) : InstructorController.store.form();

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-card lg:max-w-xl">
                <DialogTitle>{editMode ? 'Update' : 'Create'} Instructor</DialogTitle>
                <DialogDescription>Please fill the form to {editMode ? 'update' : 'create'} instructor account.</DialogDescription>

                <Form
                    {...controller}
                    options={{
                        preserveScroll: true,
                    }}
                    onSuccess={() => setOpen(false)}
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="mt-5 mb-10 flex flex-col gap-4">
                                {editMode && instructorData && <input type="hidden" name="user_id" value={instructorData.user_id} />}

                                {/* FIRST NAME */}
                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        First Name <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input name="first_name" type="text" placeholder="e.g. Juan" defaultValue={instructorData?.first_name} />
                                        <InputError className="mt-2" message={errors.first_name} />
                                    </div>
                                </div>

                                {/* LAST NAME */}
                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Last Name <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input name="last_name" type="text" placeholder="e.g. Santos" defaultValue={instructorData?.last_name} />
                                        <InputError className="mt-2" message={errors.last_name} />
                                    </div>
                                </div>

                                {/* EMAIL */}
                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Email <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            name="email"
                                            type="email"
                                            placeholder="e.g. instructor@example.com"
                                            defaultValue={instructorData?.email}
                                            readOnly={editMode}
                                        />
                                        <InputError className="mt-2" message={errors.email} />
                                    </div>
                                </div>

                                {/* BRANCH */}
                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Branch <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input name="branch" type="text" placeholder="e.g. Main Campus" defaultValue={instructorData?.branch} />
                                        <InputError className="mt-2" message={errors.branch} />
                                    </div>
                                </div>

                                {/* DEPARTMENT */}
                                <div className="flex">
                                    <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                        Department <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            name="department"
                                            type="text"
                                            placeholder="e.g. Computer Science"
                                            defaultValue={instructorData?.department}
                                        />
                                        <InputError className="mt-2" message={errors.department} />
                                    </div>
                                </div>

                                {/* STATUS */}
                                {editMode && (
                                    <div className="flex">
                                        <Label className="mt-2.5 w-50 text-xs font-bold text-gray-500 uppercase">
                                            Status <span className="text-red">*</span>
                                        </Label>
                                        <div className="w-full">
                                            <Select name="status" defaultValue={instructorData?.user?.status}>
                                                <SelectTrigger>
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
