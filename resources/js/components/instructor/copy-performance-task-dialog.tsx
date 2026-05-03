import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import type { PerformanceTask, Section } from '@/types';
import { useForm } from '@inertiajs/react';

interface CopyPerformanceTaskDialogProps {
    performanceTask: PerformanceTask;
    sections: Section[];
    currentSectionId: number;
    onOpenChange: (open: boolean) => void;
}

export function CopyPerformanceTaskDialog({
    performanceTask,
    sections,
    currentSectionId,
    onOpenChange,
}: CopyPerformanceTaskDialogProps) {
    const targetSections = sections.filter((section) => section.section_id !== currentSectionId);
    const { data, setData, post, processing, errors } = useForm({
        school_year: '2025-2026',
        semester: '1st',
        section_ids: [] as number[],
    });

    function toggleSection(sectionId: number, checked: boolean) {
        setData('section_ids', checked ? [...data.section_ids, sectionId] : data.section_ids.filter((id) => id !== sectionId));
    }

    function submit() {
        post(route('performance-tasks.copy', performanceTask.performance_task_id), {
            preserveScroll: true,
            onSuccess: () => onOpenChange(false),
        });
    }

    return (
        <Dialog open={true} onOpenChange={onOpenChange}>
            <DialogContent className="bg-white sm:max-w-2xl">
                <DialogHeader className="-m-6 mb-0 border-b border-slate-200 bg-[#00443f] px-6 py-4 text-left text-white">
                    <DialogTitle className="text-base">COPY PERFORMANCE TASK</DialogTitle>
                    <DialogDescription className="text-white/70">
                        Copy {performanceTask.title} to another assigned class.
                    </DialogDescription>
                </DialogHeader>

                <div className="pt-4">
                    <h3 className="text-center text-sm font-medium text-slate-700">{performanceTask.title}</h3>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="text-xs font-medium text-slate-500">School Year</label>
                            <select
                                value={data.school_year}
                                onChange={(event) => setData('school_year', event.target.value)}
                                className="mt-1 h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm"
                            >
                                <option value="2025-2026">2025-2026</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-slate-500">Semester</label>
                            <select
                                value={data.semester}
                                onChange={(event) => setData('semester', event.target.value)}
                                className="mt-1 h-10 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm"
                            >
                                <option value="1st">1st</option>
                                <option value="2nd">2nd</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-5">
                        <p className="text-xs font-medium text-slate-500">
                            Copy Performance Task to <span className="text-red">[Multiple]</span>
                        </p>

                        <div className="mt-2 max-h-52 overflow-y-auto rounded-sm border border-slate-200 bg-white">
                            {targetSections.length === 0 ? (
                                <div className="px-4 py-5 text-sm text-slate-400">No other assigned classes are available.</div>
                            ) : (
                                targetSections.map((section) => (
                                    <label
                                        key={section.section_id}
                                        className="flex cursor-pointer items-center gap-3 px-4 py-3 text-sm hover:bg-slate-50"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={data.section_ids.includes(section.section_id)}
                                            onChange={(event) => toggleSection(section.section_id, event.target.checked)}
                                            className="size-4 rounded border-slate-300"
                                        />
                                        <span>
                                            {section.code}
                                            {section.subject?.code ? ` / ${section.subject.code}` : ''}
                                            {section.schedule ? ` (${section.schedule})` : ''}
                                        </span>
                                    </label>
                                ))
                            )}
                        </div>
                        <InputError message={errors.section_ids} />
                    </div>
                </div>

                <DialogFooter className="border-t border-slate-200 pt-4">
                    <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button type="button" disabled={processing || data.section_ids.length === 0} onClick={submit}>
                        {processing && <Spinner />}
                        Copy
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
