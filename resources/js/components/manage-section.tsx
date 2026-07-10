import { EmptyTableState } from '@/components/empty-table-state';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { Section, Student } from '@/types';
import { Form } from '@inertiajs/react';
import { UserPlus } from 'lucide-react';
import { SetStateAction, useMemo, useState } from 'react';
import { Spinner } from './ui/spinner';

interface ManageSectionProps {
    section: Section;
    students: Student[];
    setOpen: React.Dispatch<SetStateAction<Section | null>>;
}

function formatStudentPlacement(student?: Student): string {
    if (!student?.course) {
        return 'No course assigned';
    }

    return `${student.course.code || '-'}${student.branch?.name ? ` | ${student.branch.name}` : ''}`;
}

export default function ManageSection({ section, students, setOpen }: ManageSectionProps) {
    const [studentSearch, setStudentSearch] = useState('');
    const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([]);

    const availableStudents = useMemo(() => {
        const enrolledIds = new Set(section.enrollments.map((enrollment) => enrollment.student_id));
        const term = studentSearch.trim().toLowerCase();

        return students.filter((student) => {
            if (enrolledIds.has(student.student_id)) return false;
            if (term.length === 0) return true;

            return [
                student.first_name,
                student.last_name,
                student.student_number ?? '',
                student.email,
                student.branch?.name ?? '',
                student.course?.name ?? '',
                student.course?.code ?? '',
            ].some((value) => value.toLowerCase().includes(term));
        });
    }, [section.enrollments, students, studentSearch]);

    const toggleStudent = (id: number) => {
        setSelectedStudentIds((prev) => (prev.includes(id) ? prev.filter((studentId) => studentId !== id) : [...prev, id]));
    };

    return (
        <Dialog
            open={true}
            onOpenChange={(open) => {
                if (!open) setOpen(null);
            }}
        >
            <DialogContent className="max-h-[90vh] overflow-y-auto bg-white sm:max-w-4xl">
                <DialogTitle>Manage Roster</DialogTitle>
                <DialogDescription>
                    Add or remove students for section <strong>{section.code}</strong>.
                </DialogDescription>

                <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="h-[70vh] space-y-4">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                            <p className="text-xs font-semibold text-gray-500 uppercase">Current Roster</p>
                            <p className="mt-1 text-sm font-bold">{section.code}</p>
                            {section.instructor && (
                                <p className="mt-0.5 text-xs text-gray-500">
                                    {section.instructor.first_name} {section.instructor.last_name}
                                </p>
                            )}
                        </div>

                        <div className="max-h-96 divide-y overflow-y-auto rounded-xl border border-slate-200 bg-white">
                            {section.enrollments.length > 0 ? (
                                section.enrollments.map((enrollment) => (
                                    <div key={enrollment.enrollment_id} className="flex items-center justify-between gap-3 px-4 py-3">
                                        <div>
                                            <p className="text-sm font-medium text-slate-900">
                                                {enrollment.student?.last_name}, {enrollment.student?.first_name}
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                {enrollment.student?.student_number ?? 'No student number'} | Year{' '}
                                                {enrollment.student?.year_level ?? '-'}
                                            </p>
                                            <p className="text-xs text-slate-400">{formatStudentPlacement(enrollment.student)}</p>
                                        </div>

                                        <Form action={route('enrollment.destroy', enrollment.enrollment_id)} method="delete">
                                            {({ processing }) => (
                                                <Button
                                                    type="submit"
                                                    variant="ghost"
                                                    size="sm"
                                                    disabled={processing}
                                                    className="text-rose-500 hover:text-rose-600"
                                                >
                                                    {processing ? <Spinner /> : 'Remove'}
                                                </Button>
                                            )}
                                        </Form>
                                    </div>
                                ))
                            ) : (
                                <EmptyTableState message="No students enrolled yet." className="min-h-56 border-0 bg-transparent" />
                            )}
                        </div>
                    </div>

                    <Form
                        action={route('enrollment.store')}
                        method="post"
                        onSuccess={() => {
                            setSelectedStudentIds([]);
                            setStudentSearch('');
                        }}
                        onSubmit={(e) => {
                            const alreadyEnrolled = section.enrollments?.length ?? 0;
                            const toAdd = selectedStudentIds.length;
                            const limit = section.max_students ?? 40;
                            if (alreadyEnrolled + toAdd > limit) {
                                if (
                                    !window.confirm(
                                        `Warning: Enrolling these students will exceed the section's maximum limit of ${limit} students (Current: ${alreadyEnrolled}, Adding: ${toAdd}). Do you want to proceed?`,
                                    )
                                ) {
                                    e.preventDefault();
                                }
                            }
                        }}
                    >
                        {({ processing, errors }) => (
                            <div className="flex h-[70vh] flex-col gap-4">
                                <div className="space-y-2">
                                    <Input
                                        autoFocus
                                        placeholder="Search student"
                                        value={studentSearch}
                                        onChange={(e) => setStudentSearch(e.target.value)}
                                    />
                                </div>

                                <div className="flex-1 space-y-2 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
                                    {availableStudents.length > 0 ? (
                                        availableStudents.map((student) => {
                                            const isSelected = selectedStudentIds.includes(student.student_id);

                                            return (
                                                <label
                                                    key={student.student_id}
                                                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3"
                                                >
                                                    <Checkbox checked={isSelected} onCheckedChange={() => toggleStudent(student.student_id)} />
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-900">
                                                            {student.last_name}, {student.first_name}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {student.student_number ?? 'No number'} | Year {student.year_level ?? '-'}
                                                        </p>
                                                        <p className="text-xs font-medium text-slate-600">{formatStudentPlacement(student)}</p>
                                                    </div>
                                                </label>
                                            );
                                        })
                                    ) : (
                                        <EmptyTableState message="No available students found." className="min-h-56 border-0 bg-transparent" />
                                    )}
                                </div>

                                <InputError message={errors.student_ids} />

                                <DialogFooter>
                                    <Button type="button" variant="secondary" onClick={() => setOpen(null)}>
                                        Close
                                    </Button>
                                    <Button type="submit" disabled={processing || selectedStudentIds.length === 0}>
                                        {processing && <Spinner />}
                                        <UserPlus className="size-4" />
                                        {`Enroll${selectedStudentIds.length > 0 ? ` (${selectedStudentIds.length})` : ''}`}
                                    </Button>
                                </DialogFooter>

                                <input type="hidden" name="section_id" value={section.section_id} />
                                {selectedStudentIds.map((id, index) => (
                                    <input key={id} type="hidden" name={`student_ids[${index}]`} value={id} />
                                ))}
                            </div>
                        )}
                    </Form>
                </div>
            </DialogContent>
        </Dialog>
    );
}
