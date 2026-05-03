import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Course, Instructor, Subject } from '@/types';
import { Form } from '@inertiajs/react';
import { SetStateAction, useState } from 'react';
import { Spinner } from './ui/spinner';

type Section = {
    section_id: number;
    course_id: number;
    subject_id: number;
    instructor_id: number | null;
    code: string;
    schedule: string | null;
    meeting_url: string | null;
    meeting_starts_at: string | null;
    meeting_ends_at: string | null;
};

interface CreateSectionModalProps {
    courses: Course[];
    instructors: Instructor[];
    course: Course;
    subject: Subject;
    setOpen: React.Dispatch<SetStateAction<boolean>>;
    editSection?: Section;
}

export default function CreateSectionModal({
    courses,
    instructors,
    course,
    subject,
    setOpen,
    editSection,
}: CreateSectionModalProps) {
    const editMode = !!editSection;

    const [instructorId, setInstructorId]       = useState<string>(editSection?.instructor_id?.toString() ?? '');
    const [code, setCode]                       = useState<string>(editSection?.code ?? '');
    const [schedule, setSchedule]               = useState<string>(editSection?.schedule ?? '');
    const [meetingUrl, setMeetingUrl]           = useState<string>(editSection?.meeting_url ?? '');
    const [meetingStartsAt, setMeetingStartsAt] = useState<string>(editSection?.meeting_starts_at ?? '');
    const [meetingEndsAt, setMeetingEndsAt]     = useState<string>(editSection?.meeting_ends_at ?? '');

    const action = editMode
        ? route('section.update', editSection.section_id)
        : route('section.store');

    const method = editMode ? 'put' : 'post';

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-white lg:max-w-xl">
                <DialogTitle>{editMode ? 'Edit Section' : 'Create Section'}</DialogTitle>
                <DialogDescription>
                    {editMode
                        ? 'Update the details of this section.'
                        : 'Fill in the details to create a new section.'}
                </DialogDescription>

                <Form action={action} method={method} onSuccess={() => setOpen(false)}>
                    {({ processing, errors }) => (
                        <>
                            <div className="mt-5 mb-10 flex flex-col gap-4">

                                {editMode && (
                                    <input type="hidden" name="section_id" value={editSection.section_id} />
                                )}

                                {/* CODE */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5">
                                        Code <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            placeholder="e.g. BSCS-1A"
                                            value={code}
                                            onChange={(e) => setCode(e.target.value)}
                                        />
                                        <InputError className="mt-2" message={errors.code} />
                                    </div>
                                </div>

                                {/* INSTRUCTOR */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5">
                                        Instructor
                                    </Label>
                                    <div className="w-full">
                                        <Select
                                            value={instructorId || 'none'}
                                            onValueChange={(value) =>
                                                setInstructorId(value === 'none' ? '' : value)
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select instructor" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="none">No instructor</SelectItem>
                                                {instructors.map((instructor) => (
                                                    <SelectItem
                                                        key={instructor.instructor_id}
                                                        value={instructor.instructor_id.toString()}
                                                    >
                                                        {instructor.first_name} {instructor.last_name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <InputError className="mt-2" message={errors.instructor_id} />
                                    </div>
                                </div>

                                {/* SCHEDULE */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5">
                                        Schedule
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            placeholder="e.g. MWF 8:00–9:00 AM"
                                            value={schedule}
                                            onChange={(e) => setSchedule(e.target.value)}
                                        />
                                        <InputError className="mt-2" message={errors.schedule} />
                                    </div>
                                </div>

                                {/* MEETING URL */}
                                {/* <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5">
                                        Meeting URL
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            placeholder="e.g. https://meet.google.com/..."
                                            value={meetingUrl}
                                            onChange={(e) => setMeetingUrl(e.target.value)}
                                        />
                                        <InputError className="mt-2" message={errors.meeting_url} />
                                    </div>
                                </div> */}

                                {/* MEETING START */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5">
                                        Meeting Start
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            type="string"
                                            value={meetingStartsAt}
                                            onChange={(e) => setMeetingStartsAt(e.target.value)}
                                        />
                                        <InputError className="mt-2" message={errors.meeting_starts_at} />
                                    </div>
                                </div>

                                {/* MEETING END */}
                                <div className="flex">
                                    <Label className="text-gray-500 w-40 font-bold uppercase text-xs mt-2.5">
                                        Meeting End
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            type="string"
                                            value={meetingEndsAt}
                                            onChange={(e) => setMeetingEndsAt(e.target.value)}
                                        />
                                        <InputError className="mt-2" message={errors.meeting_ends_at} />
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

                            {/* Hidden inputs */}
                            <input type="hidden" name="course_id"         value={course.course_id} />
                            <input type="hidden" name="subject_id"        value={subject.subject_id} />
                            <input type="hidden" name="instructor_id"     value={instructorId} />
                            <input type="hidden" name="code"              value={code} />
                            <input type="hidden" name="schedule"          value={schedule} />
                            <input type="hidden" name="meeting_url"       value={meetingUrl} />
                            <input type="hidden" name="meeting_starts_at" value={meetingStartsAt} />
                            <input type="hidden" name="meeting_ends_at"   value={meetingEndsAt} />
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
