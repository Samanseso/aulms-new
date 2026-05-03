import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import type { Section } from '@/types';
import { useForm } from '@inertiajs/react';
import { SetStateAction } from 'react';

const TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];

interface CreateLessonModalProps {
    section: Section;
    setOpen: React.Dispatch<SetStateAction<boolean>>;
}

export default function CreateLessonModal({ section, setOpen }: CreateLessonModalProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        section_id: section.section_id,
        subject_id: section.subject?.subject_id ?? '',
        term: TERM_OPTIONS[0],
        lesson_no: '',
        title: '',
        description: '',
    });

    function submit() {
        post(route('lessons.store'), {
            onSuccess: () => {
                reset();
                setOpen(false);
            },
        });
    }

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-white lg:max-w-xl">
                <DialogTitle>Add Lesson</DialogTitle>
                <DialogDescription>
                    Add a new lesson to <span className="font-medium text-slate-700">{section.code}</span>.
                </DialogDescription>

                <div className="mt-5 mb-10 flex flex-col gap-4">
                    <input type="hidden" name="section_id" value={section.section_id} />

                    <div className="flex items-center gap-3">
                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500">Term</Label>
                        <div className="flex-1">
                            <select
                                value={data.term}
                                onChange={(e) => setData('term', e.target.value)}
                                className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-300"
                            >
                                {TERM_OPTIONS.map((term) => (
                                    <option key={term} value={term}>
                                        {term}
                                    </option>
                                ))}
                            </select>
                            <InputError message={errors.term} />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500">Lesson No.</Label>
                        <div className="flex-1">
                            <Input
                                type="number"
                                placeholder="e.g. 1"
                                value={data.lesson_no}
                                onChange={(e) => setData('lesson_no', e.target.value)}
                            />
                            <InputError message={errors.lesson_no} />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500">
                            Title <span className="text-red-500">*</span>
                        </Label>
                        <div className="flex-1">
                            <Input
                                placeholder="e.g. Introduction to Variables"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                            />
                            <InputError message={errors.title} />
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Label className="w-35 shrink-0 text-xs uppercase text-gray-500 mt-2.5">Description</Label>
                        <div className="flex-1">
                            <textarea
                                rows={4}
                                placeholder="Brief overview of the lesson..."
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
                            />
                            <InputError message={errors.description} />
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button disabled={processing} onClick={submit}>
                        {processing && <Spinner />}
                        Add Lesson
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
