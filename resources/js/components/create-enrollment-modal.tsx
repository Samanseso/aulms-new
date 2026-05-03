import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import type { Section, Student } from '@/types';
import { Form } from '@inertiajs/react';
import { UserPlus } from 'lucide-react';
import { SetStateAction, useMemo, useState } from 'react';

function formatStudentPlacement(student?: Student): string {
    if (!student?.course) return 'No course assigned';
    return `${student.course.code || '-'}${student.branch?.name ? ` | ${student.branch.name}` : ''}`;
}

interface CreateEnrollmentModalProps {
    section: Section;
    students: Student[];
    setOpen: React.Dispatch<SetStateAction<boolean>>;
}

export default function CreateEnrollmentModal({ section, students, setOpen }: CreateEnrollmentModalProps) {
    const [studentSearch, setStudentSearch] = useState('');
    const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([]);

    const availableStudents = useMemo(() => {
        const enrolledIds = new Set(section.enrollments.map((e) => e.student_id));
        const term = studentSearch.trim().toLowerCase();
        return students.filter((student) => {
            if (enrolledIds.has(student.student_id)) return false;
            if (!term) return true;
            return [
                student.first_name,
                student.last_name,
                student.student_number ?? '',
                student.email,
                student.branch?.name ?? '',
                student.course?.name ?? '',
                student.course?.code ?? '',
            ].some((v) => v.toLowerCase().includes(term));
        });
    }, [section.enrollments, students, studentSearch]);

    const toggleStudent = (id: number) => {
        setSelectedStudentIds((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    };

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-white lg:max-w-xl">
                <DialogTitle>Add Students</DialogTitle>
                <DialogDescription>
                    Search and select students to enroll in <span className="font-medium text-slate-700">{section.code}</span>.
                </DialogDescription>

                <Form
                    action={route('enrollment.store')}
                    method="post"
                    onSuccess={() => setOpen(false)}
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="mt-5 mb-10 flex flex-col gap-4">
                                <div className="flex">
                                    <Input
                                        autoFocus
                                        placeholder="Search by name, number, course…"
                                        value={studentSearch}
                                        onChange={(e) => setStudentSearch(e.target.value)}
                                    />
                                </div>

                                <div className="overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-2 max-h-[320px] space-y-1">
                                    {availableStudents.length > 0 ? (
                                        availableStudents.map((student) => {
                                            const isSelected = selectedStudentIds.includes(student.student_id);
                                            return (
                                                <label
                                                    key={student.student_id}
                                                    className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 transition-colors ${
                                                        isSelected
                                                            ? 'border-blue-200 bg-blue-50'
                                                            : 'border-slate-200 bg-white hover:bg-slate-50'
                                                    }`}
                                                >
                                                    <Checkbox
                                                        checked={isSelected}
                                                        onCheckedChange={() => toggleStudent(student.student_id)}
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-slate-900 truncate">
                                                            {student.last_name}, {student.first_name}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {student.student_number ?? 'No number'} | Year {student.year_level ?? '-'}
                                                        </p>
                                                        <p className="text-xs text-slate-400">
                                                            {formatStudentPlacement(student)}
                                                        </p>
                                                    </div>
                                                </label>
                                            );
                                        })
                                    ) : (
                                        <div className="py-8 text-center text-sm text-slate-400">
                                            {studentSearch ? 'No students match your search.' : 'No students to add.'}
                                        </div>
                                    )}
                                </div>

                                <InputError message={errors.student_ids} />

                                <input type="hidden" name="section_id" value={section.section_id} />
                                {selectedStudentIds.map((id, i) => (
                                    <input key={id} type="hidden" name={`student_ids[${i}]`} value={id} />
                                ))}
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={processing || selectedStudentIds.length === 0}
                                >
                                    {processing && <Spinner />}
                                    <UserPlus className="size-4" />
                                    {`Enroll${selectedStudentIds.length > 0 ? ` (${selectedStudentIds.length})` : ''}`}
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}