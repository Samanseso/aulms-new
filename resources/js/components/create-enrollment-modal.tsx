import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import type { Section, Student } from '@/types';
import { Form } from '@inertiajs/react';
import { UserPlus } from 'lucide-react';
import { SetStateAction, useEffect, useMemo, useState } from 'react';

function formatStudentPlacement(student?: Student): string {
    if (!student?.course) return 'No course assigned';
    return `${student.course.code || '-'}${student.branch?.name ? ` | ${student.branch.name}` : ''}`;
}

interface CreateEnrollmentModalProps {
    section: Section;
    students?: Student[];
    setOpen: React.Dispatch<SetStateAction<boolean>>;
}

export default function CreateEnrollmentModal({ section, setOpen }: CreateEnrollmentModalProps) {
    const [studentSearch, setStudentSearch] = useState('');
    const [selectedStudents, setSelectedStudents] = useState<Student[]>([]);
    const [searchResults, setSearchResults] = useState<Student[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    const selectedStudentIds = useMemo(() => selectedStudents.map((s) => s.student_id), [selectedStudents]);

    const toggleStudent = (student: Student) => {
        setSelectedStudents((prev) =>
            prev.some((s) => s.student_id === student.student_id) ? prev.filter((s) => s.student_id !== student.student_id) : [...prev, student],
        );
    };

    useEffect(() => {
        const query = studentSearch.trim();
        if (query.length < 2) {
            setSearchResults([]);
            setIsSearching(false);
            return;
        }

        const controller = new AbortController();
        const timeout = window.setTimeout(async () => {
            setIsSearching(true);
            try {
                const response = await fetch(
                    `${route('section.students.search')}?search=${encodeURIComponent(query)}&section_id=${section.section_id}`,
                    {
                        signal: controller.signal,
                        headers: { Accept: 'application/json' },
                    },
                );
                if (response.ok) {
                    const payload = await response.json();
                    setSearchResults(payload.data ?? []);
                }
            } catch (err) {
                // handle abort
            } finally {
                if (!controller.signal.aborted) {
                    setIsSearching(false);
                }
            }
        }, 300);

        return () => {
            window.clearTimeout(timeout);
            controller.abort();
        };
    }, [studentSearch, section.section_id]);

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-card lg:max-w-xl">
                <DialogTitle>Add Students</DialogTitle>
                <DialogDescription>
                    Search and select students to enroll in <span className="font-medium text-slate-700">{section.code}</span>.
                </DialogDescription>

                <Form
                    action={route('enrollment.store')}
                    method="post"
                    onSuccess={() => setOpen(false)}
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

                                {selectedStudents.length > 0 && (
                                    <div className="mb-1">
                                        <h4 className="mb-2 text-xs font-semibold text-slate-400 uppercase">Selected ({selectedStudents.length})</h4>
                                        <div className="max-h-[120px] space-y-1 overflow-y-auto rounded-lg border border-blue-100 bg-blue-50/50 p-2">
                                            {selectedStudents.map((student) => (
                                                <label
                                                    key={student.student_id}
                                                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 transition-colors"
                                                >
                                                    <Checkbox checked={true} onCheckedChange={() => toggleStudent(student)} />
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate text-sm font-medium text-slate-900">
                                                            {student.last_name}, {student.first_name}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {student.student_number ?? 'No number'} | Year {student.year_level ?? '-'}
                                                        </p>
                                                    </div>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="max-h-[220px] space-y-1 overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-2">
                                    {isSearching ? (
                                        <div className="py-8 text-center text-sm text-slate-400">
                                            <Spinner className="mr-2 inline h-4 w-4" /> Searching...
                                        </div>
                                    ) : searchResults.length > 0 ? (
                                        searchResults.map((student) => {
                                            const isSelected = selectedStudentIds.includes(student.student_id);
                                            return (
                                                <label
                                                    key={student.student_id}
                                                    className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-2.5 transition-colors ${
                                                        isSelected ? 'border-blue-200 bg-blue-50' : 'border-slate-200 bg-white hover:bg-slate-50'
                                                    }`}
                                                >
                                                    <Checkbox checked={isSelected} onCheckedChange={() => toggleStudent(student)} />
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate text-sm font-medium text-slate-900">
                                                            {student.last_name}, {student.first_name}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {student.student_number ?? 'No number'} | Year {student.year_level ?? '-'}
                                                        </p>
                                                        <p className="text-xs text-slate-400">{formatStudentPlacement(student)}</p>
                                                    </div>
                                                </label>
                                            );
                                        })
                                    ) : (
                                        <div className="py-8 text-center text-sm text-slate-400">
                                            {studentSearch ? 'No students match your search.' : 'Type at least 2 characters to search students.'}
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
                                <Button type="submit" disabled={processing || selectedStudentIds.length === 0}>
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
