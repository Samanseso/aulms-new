import CourseController from '@/actions/App/Http/Controllers/CourseController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Branch, Course, Department } from '@/types';
import { Form } from '@inertiajs/react';
import { SetStateAction, useEffect, useState } from 'react';
import { Spinner } from './ui/spinner';

interface CreateCourseModalProps {
    branches: Branch[];
    departments: Department[];
    setOpen: React.Dispatch<SetStateAction<boolean>>;

    course?: Course | undefined;
    editMode?: boolean;
}

export default function CreateCourseModal({ branches, departments, setOpen, course = undefined, editMode = false }: CreateCourseModalProps) {
    const [selectedBranchId, setSelectedBranchId] = useState<string>(editMode && course ? course.branch_id.toString() : '');
    const [selectedDepartmentId, setSelectedDepartmentId] = useState<string>(editMode && course ? course.department_id.toString() : '');

    const courseData: Course | undefined = editMode
        ? {
              course_id: course?.course_id || 0,
              branch_id: course?.branch_id || 0,
              department_id: course?.department_id || 0,
              name: course?.name || '',
              code: course?.code || '',
          }
        : undefined;

    const routeDef = editMode ? CourseController.update(courseData?.course_id || 0) : CourseController.store();

    const filteredDepartments = selectedBranchId ? departments.filter((department) => department.branch_id === Number(selectedBranchId)) : [];

    useEffect(() => {
        if (!selectedDepartmentId) {
            return;
        }

        const departmentStillVisible = filteredDepartments.some((department) => department.department_id === Number(selectedDepartmentId));

        if (!departmentStillVisible) {
            setSelectedDepartmentId('');
        }
    }, [filteredDepartments, selectedDepartmentId]);

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-white lg:max-w-xl">
                <DialogTitle>{editMode ? 'Edit Course' : 'Create Course'}</DialogTitle>
                <DialogDescription>
                    {editMode ? 'Update the details of the course.' : 'Fill in the details to create a new course.'}
                </DialogDescription>

                <Form action={routeDef.url} method={routeDef.method} onSuccess={() => setOpen(false)}>
                    {({ processing, errors }) => (
                        <>
                            <div className="mt-5 mb-10 flex flex-col gap-4">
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
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="department_id">
                                        Department <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Select
                                            name="department_id"
                                            value={selectedDepartmentId}
                                            onValueChange={setSelectedDepartmentId}
                                            disabled={!selectedBranchId}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder={selectedBranchId ? 'Select department' : 'Select branch first'} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {filteredDepartments.map((department) => (
                                                    <SelectItem key={department.department_id} value={department.department_id.toString()}>
                                                        {department.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <InputError className="mt-2" message={errors.department_id} />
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
                                            placeholder="e.g. Bachelor of Science in Computer Science"
                                            defaultValue={courseData?.name || ''}
                                        />
                                        <InputError className="mt-2" message={errors.name} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="code">
                                        Code
                                    </Label>
                                    <div className="w-full">
                                        <Input id="code" name="code" type="text" placeholder="e.g. BSCS" defaultValue={courseData?.code || ''} />
                                        <InputError className="mt-2" message={errors.code} />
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
                            <input type="hidden" name="department_id" value={selectedDepartmentId} />
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
