import DepartmentController from '@/actions/App/Http/Controllers/DepartmentController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Branch, Department } from '@/types';
import { Form } from '@inertiajs/react';
import { SetStateAction, useEffect, useState } from 'react';
import { Spinner } from './ui/spinner';

interface CreateDepartmentModalProps {
    branches: Branch[];
    setOpen: React.Dispatch<SetStateAction<boolean>>;
    department?: Department | undefined;
    editMode?: boolean;
}

export default function CreateDepartmentModal({ branches, setOpen, department = undefined, editMode = false }: CreateDepartmentModalProps) {
    const departmentData: Department | undefined = editMode
        ? {
              department_id: department?.department_id || 0,
              branch_id: department?.branch_id || 0,
              name: department?.name || '',
              description: department?.description || '',
          }
        : undefined;

    const [selectedBranchId, setSelectedBranchId] = useState<string>(editMode && departmentData ? String(departmentData.branch_id) : '');

    useEffect(() => {
        if (editMode && departmentData) {
            setSelectedBranchId(String(departmentData.branch_id));
        }
    }, [editMode, departmentData]);

    const routeDef = editMode ? DepartmentController.update(departmentData?.department_id || 0) : DepartmentController.store();

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-white lg:max-w-xl">
                <DialogTitle>{editMode ? 'Edit Department' : 'Create Department'}</DialogTitle>
                <DialogDescription>
                    {editMode ? 'Update the details of the department.' : 'Fill in the details to create a new department.'}
                </DialogDescription>

                <Form action={routeDef.url} method={routeDef.method} onSuccess={() => setOpen(false)}>
                    {({ processing, errors }) => (
                        <>
                            <div className="mt-5 mb-10 flex flex-col gap-4">
                                {editMode && departmentData && <input type="hidden" name="department_id" value={departmentData.department_id} />}

                                <div className="flex">
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="branch_id">
                                        Branch <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Select name="branch_id" value={selectedBranchId} onValueChange={setSelectedBranchId}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select branch" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {branches.map((branch) => (
                                                    <SelectItem key={branch.branch_id} value={branch.branch_id.toString()}>
                                                        {branch.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <InputError className="mt-2" message={errors.branch_id} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="name">
                                        Name <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="e.g. Computer Science"
                                            defaultValue={departmentData?.name || ''}
                                        />
                                        <InputError className="mt-2" message={errors.name} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="description">
                                        Description
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="description"
                                            name="description"
                                            type="text"
                                            placeholder="Optional description"
                                            defaultValue={departmentData?.description || ''}
                                        />
                                        <InputError className="mt-2" message={errors.description} />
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

                            <input type="hidden" name="branch_id" value={selectedBranchId} />
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
