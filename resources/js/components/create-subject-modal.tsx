import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Course, Subject } from '@/types';
import { Form } from '@inertiajs/react';
import { SetStateAction } from 'react';
import { Spinner } from './ui/spinner';

interface CreateSubjectModalProps {
    course: Course;
    setOpen: React.Dispatch<SetStateAction<boolean>>;
    subject?: Subject | undefined;
    editMode?: boolean;
}

export default function CreateSubjectModal({ course, setOpen, subject = undefined, editMode = false }: CreateSubjectModalProps) {


    const action = editMode
        ? route('subject.update', subject?.subject_id || 0)
        : route('subject.store');

    const method = editMode ? 'put' : 'post';

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-white lg:max-w-xl">
                <DialogTitle>{editMode ? 'Edit Subject' : 'Create Subject'}</DialogTitle>
                <DialogDescription>
                    {editMode ? 'Update the details of the subject.' : 'Fill in the details to create a new subject.'}
                </DialogDescription>

                <Form action={action} method={method} onSuccess={() => setOpen(false)} onError={(error) => console.log(error)}>
                    {({ processing, errors }) => (
                        <>
                            <div className="mt-5 mb-10 flex flex-col gap-4">
                                {editMode && subject && (
                                    <input type="hidden" name="subject_id" value={subject.subject_id} />
                                )}

                                <input type="hidden" name="course_id" value={course.course_id} />

                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5">
                                        Course <span className="text-red">*</span>
                                    </Label>
                                    <Input disabled readOnly value={course.name} />
                                </div>

                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5" htmlFor="name">
                                        Name <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="e.g. Calculus 1"
                                            defaultValue={editMode && subject ? subject.name : ''}
                                        />
                                        <InputError className="mt-2" message={errors.name} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5" htmlFor="semester">
                                        Semester <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Select name='semester' defaultValue={subject?.semester.toString()}>
                                            <SelectTrigger id="semester">
                                                <SelectValue placeholder="Select semester" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="1">1st Semester</SelectItem>
                                                <SelectItem value="2">2nd Semester</SelectItem>
                                                <SelectItem value="Summer">Summer</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <InputError className="mt-2" message={errors.semester} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5" htmlFor="code">
                                        Code
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="code"
                                            name="code"
                                            type="text"
                                            placeholder="e.g. MATH101"
                                            defaultValue={editMode && subject?.code ? subject.code : ''}
                                        />
                                        <InputError className="mt-2" message={errors.code} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5" htmlFor="units">
                                        Units
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="units"
                                            name="units"
                                            type="number"
                                            step="0.5"
                                            placeholder="e.g. 3.0"
                                            defaultValue={editMode && subject?.units != null ? String(subject.units) : ''}
                                        />
                                        <InputError className="mt-2" message={errors.units} />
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
