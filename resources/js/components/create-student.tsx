import StudentController from '@/actions/App/Http/Controllers/StudentController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Branch, Course, Student } from '@/types';
import { Form } from '@inertiajs/react';
import { SetStateAction, useEffect, useState } from 'react';
import { Spinner } from './ui/spinner';

interface CreateStudentModalProps {
    setOpen: React.Dispatch<SetStateAction<boolean>>;
    branches: Branch[];
    courses: Course[];
    student?: Student;
    editMode?: boolean;
}

export default function CreateStudentModal({
    setOpen,
    branches,
    courses,
    student = undefined,
    editMode = false,
}: CreateStudentModalProps) {

    const studentData: Student | undefined = editMode
        ? {
            student_id: student?.student_id || 0,
            first_name: student?.first_name || '',
            middle_name: student?.middle_name || '',
            last_name: student?.last_name || '',
            email: student?.email || '',
            student_number: student?.student_number || '',
            year_level: student?.year_level || 1,
            user_id: student?.user_id || 0,
            branch_id: student?.branch_id || 0,
            course_id: student?.course_id || 0,
            user: {
                user_id: student?.user_id || 0,
                status: student?.user?.status || 'active',
            },
        }
        : undefined;

    const [selectedBranchId, setSelectedBranchId] = useState(studentData?.branch_id ? String(studentData.branch_id) : '');
    const [selectedCourseId, setSelectedCourseId] = useState(studentData?.course_id ? String(studentData.course_id) : '');
    const [selectedYearLevel, setSelectedYearLevel] = useState(String(studentData?.year_level || 1));
    const [selectedStatus, setSelectedStatus] = useState(studentData?.user?.status || 'active');

    const routeDef = editMode
        ? StudentController.update(studentData?.student_id || 0)
        : StudentController.store();

    const filteredCourses = selectedBranchId
        ? courses.filter((course) => course.branch_id === Number(selectedBranchId))
        : [];

    useEffect(() => {
        if (!selectedCourseId) {
            return;
        }

        const selectedCourseStillVisible = filteredCourses.some((course) => course.course_id === Number(selectedCourseId));

        if (!selectedCourseStillVisible) {
            setSelectedCourseId('');
        }
    }, [filteredCourses, selectedCourseId]);

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-white lg:max-w-xl">
                <DialogTitle>
                    {editMode ? 'Update' : 'Create'} Student
                </DialogTitle>
                <DialogDescription>
                    Please fill the form to {editMode ? 'update' : 'create'} student account.
                </DialogDescription>

                <Form
                    action={routeDef.url}
                    method={routeDef.method}
                    options={{ preserveScroll: true }}
                    onSuccess={() => setOpen(false)}
                    onError={(e) => console.log(e)}
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="mt-5 mb-10 flex flex-col gap-4">

                                {/* hidden user_id for update */}
                                {editMode && studentData && (
                                    <input
                                        type="hidden"
                                        name="user_id"
                                        value={studentData.user_id}
                                    />
                                )}

                                {/* FIRST NAME */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-50 font-bold uppercase text-xs mt-2.5">
                                        First Name <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            name="first_name"
                                            type="text"
                                            placeholder="e.g. Juan"
                                            defaultValue={studentData?.first_name}
                                        />
                                        <InputError message={errors.first_name} />
                                    </div>
                                </div>

                                {/* MIDDLE NAME */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-50 font-bold uppercase text-xs mt-2.5">
                                        Middle Name
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            name="middle_name"
                                            type="text"
                                            placeholder="e.g. Dela Cruz"
                                            defaultValue={studentData?.middle_name ?? ""}
                                        />
                                        <InputError message={errors.middle_name} />
                                    </div>
                                </div>

                                {/* LAST NAME */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-50 font-bold uppercase text-xs mt-2.5">
                                        Last Name <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            name="last_name"
                                            type="text"
                                            placeholder="e.g. Santos"
                                            defaultValue={studentData?.last_name}
                                        />
                                        <InputError message={errors.last_name} />
                                    </div>
                                </div>

                                {/* EMAIL */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-50 font-bold uppercase text-xs mt-2.5">
                                        Email <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            name="email"
                                            type="email"
                                            placeholder="e.g. student@example.com"
                                            defaultValue={studentData?.email}
                                            className={editMode ? 'bg-gray-200' : ''}
                                            readOnly={editMode}
                                        />
                                        <InputError message={errors.email} />
                                    </div>
                                </div>

                                {/* STUDENT NUMBER */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-50 font-bold uppercase text-xs mt-2.5">
                                        Student Number <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            name="student_number"
                                            type="text"
                                            placeholder="e.g. 2023-0001"
                                            defaultValue={studentData?.student_number}
                                            className={editMode ? 'bg-gray-200' : ''}
                                            readOnly={editMode}
                                        />
                                        <InputError message={errors.student_number} />
                                    </div>
                                </div>

                                {/* BRANCH */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-50 font-bold uppercase text-xs mt-2.5">
                                        Branch <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Select value={selectedBranchId} onValueChange={setSelectedBranchId}>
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
                                        <InputError message={errors.branch_id} />
                                    </div>
                                </div>

                                {/* COURSE */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-50 font-bold uppercase text-xs mt-2.5">
                                        Course <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Select
                                            value={selectedCourseId}
                                            onValueChange={setSelectedCourseId}
                                            disabled={!selectedBranchId}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder={selectedBranchId ? 'Select course' : 'Select branch first'} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {filteredCourses.map((course) => (
                                                    <SelectItem key={course.course_id} value={course.course_id.toString()}>
                                                        {course.code ? `${course.code} - ${course.name}` : course.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.course_id} />
                                    </div>
                                </div>

                                {/* YEAR LEVEL */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-50 font-bold uppercase text-xs mt-2.5">
                                        Year Level <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Select value={selectedYearLevel} onValueChange={setSelectedYearLevel}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select year level" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="1">1st Year</SelectItem>
                                                <SelectItem value="2">2nd Year</SelectItem>
                                                <SelectItem value="3">3rd Year</SelectItem>
                                                <SelectItem value="4">4th Year</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.year_level} />
                                    </div>
                                </div>

                                {/* STATUS (edit only) */}
                                {editMode && (
                                    <div className="flex">
                                    <Label className="text-gray-500 w-50 font-bold uppercase text-xs mt-2.5">
                                        Status <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select status" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="active">Active</SelectItem>
                                                    <SelectItem value="inactive">Inactive</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <InputError message={errors.status} />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <DialogFooter>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => setOpen(false)}
                                >
                                    Cancel
                                </Button>

                                <Button disabled={processing} type="submit">
                                    {processing && <Spinner />}
                                    {editMode ? 'Update' : 'Create'}
                                </Button>
                            </DialogFooter>

                            <input type="hidden" name="branch_id" value={selectedBranchId} />
                            <input type="hidden" name="course_id" value={selectedCourseId} />
                            <input type="hidden" name="year_level" value={selectedYearLevel} />
                            {editMode && <input type="hidden" name="status" value={selectedStatus} />}
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
