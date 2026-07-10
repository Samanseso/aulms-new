import CreateEnrollmentModal from '@/components/create-enrollment-modal';
import { EmptyTableRow } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import { cn } from '@/lib/utils';
import type { Section, Student } from '@/types';
import { Form } from '@inertiajs/react';
import { CheckedState } from '@radix-ui/react-checkbox';
import { Search, Trash, UserPlus, X } from 'lucide-react';
import { useMemo, useState } from 'react';

interface ClassListPageProps {
    section: Section;
    students: Student[];
}

function studentName(student: Student) {
    return [student.last_name, student.first_name, student.middle_name].filter(Boolean).join(', ');
}

export default function ClassListPage({ section, students }: ClassListPageProps) {
    const href = `/instructor/classes/${section.section_id}/class-list`;
    const [search, setSearch] = useState('');
    const [openCreateEnrollment, setOpenCreateEnrollment] = useState(false);
    const [selectedData, setSelectedData] = useState<number[]>([]);

    const filteredStudents = useMemo(() => {
        const query = search.toLowerCase().trim();

        if (!query) {
            return students;
        }

        return students.filter((student) => {
            const haystack = [studentName(student), student.student_number, student.email, student.course?.code, section.course?.code]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();

            return haystack.includes(query);
        });
    }, [search, section.course?.code, students]);

    const updatedSelectedData = (enrollment_id: number) => {
        if (selectedData.includes(enrollment_id)) {
            setSelectedData((prev) => prev.filter((id) => id !== enrollment_id));
        } else {
            setSelectedData((prev) => [...prev, enrollment_id]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            const activeEnrollmentIds = filteredStudents
                .map((student) => {
                    const enrollment = section.enrollments?.find((e) => e.student_id === student.student_id);
                    return enrollment?.enrollment_id;
                })
                .filter(Boolean) as number[];
            setSelectedData(activeEnrollmentIds);
        } else {
            setSelectedData([]);
        }
    };

    return (
        <InstructorClassroomLayout section={section} title="Class List" titleHref={href}>
            {openCreateEnrollment && <CreateEnrollmentModal section={section} setOpen={setOpenCreateEnrollment} />}

            <div className="min-h-[640px] rounded-sm bg-white dark:bg-neutral-900 px-5 py-5 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {selectedData.length > 0 ? (
                            <div className="flex h-10 items-center gap-2 rounded-full bg-gray-100 dark:bg-neutral-800 px-2 pe-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 rounded-full hover:bg-gray-200 dark:hover:bg-neutral-700 text-slate-700 dark:text-neutral-300"
                                    onClick={() => setSelectedData([])}
                                >
                                    <X size={16} />
                                </Button>
                                <p className="text-muted-foreground text-sm whitespace-nowrap">{selectedData.length} selected</p>
                                <Form
                                    action={route('enrollment.bulk_delete')}
                                    method="delete"
                                    onSuccess={() => setSelectedData([])}
                                    className="inline-flex"
                                >
                                    {({ processing }) => (
                                        <>
                                            {selectedData.map((id, i) => (
                                                <input key={id} type="hidden" name={`enrollment_ids[${i}]`} value={id} />
                                            ))}
                                            <Button
                                                type="submit"
                                                variant="ghost"
                                                className="h-8 px-2.5 py-1 text-xs text-red-500 dark:text-red-400"
                                                disabled={processing}
                                            >
                                                {processing ? <Spinner className="mr-1 size-3" /> : <Trash size={14} className="mr-1" />}
                                                Remove
                                            </Button>
                                        </>
                                    )}
                                </Form>
                            </div>
                        ) : (
                            <Input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search"
                                startIcon={<Search className="size-4 text-slate-400 dark:text-neutral-500" />}
                                className="h-10 w-64 rounded-full border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-none"
                            />
                        )}
                    </div>

                    <Button onClick={() => setOpenCreateEnrollment(true)}>
                        <UserPlus className="mr-1 size-4" /> Add Student
                    </Button>
                </div>

                <div className="overflow-x-auto rounded-lg bg-white dark:bg-neutral-900 shadow-sm">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 dark:bg-neutral-800/50 text-xs text-slate-500 dark:text-neutral-400 uppercase">
                            <tr>
                                <th className="w-12 px-4 py-3 text-center">
                                    <Checkbox
                                        checked={filteredStudents.length > 0 && selectedData.length === filteredStudents.length}
                                        onCheckedChange={(checked) => selectAllData(checked)}
                                    />
                                </th>
                                <th className="w-12 px-4 py-3 text-left">#</th>
                                <th className="px-4 py-3 text-left">ID</th>
                                <th className="px-4 py-3 text-left">Student</th>
                                <th className="px-4 py-3 text-left">Course</th>
                                <th className="w-20 px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/50">
                            {filteredStudents.length === 0 ? (
                                <EmptyTableRow colSpan={6} message="No students found." />
                            ) : (
                                filteredStudents.map((student, index) => {
                                    const enrollment = section.enrollments?.find((e) => e.student_id === student.student_id);
                                    const enrollmentId = enrollment?.enrollment_id;
                                    const isSelected = enrollmentId ? selectedData.includes(enrollmentId) : false;

                                    return (
                                        <tr
                                            key={student.student_id}
                                            onClick={() => enrollmentId && updatedSelectedData(enrollmentId)}
                                            className={cn('cursor-pointer hover:bg-slate-50 dark:hover:bg-neutral-800/50', isSelected && 'bg-blue-50/50 dark:bg-blue-950/20 hover:bg-blue-50 dark:hover:bg-blue-950/30')}
                                        >
                                            {/* CHECKBOX */}
                                            <td className="px-4 py-3 text-center" onClick={(e) => e.stopPropagation()}>
                                                <Checkbox
                                                    checked={isSelected}
                                                    onCheckedChange={() => enrollmentId && updatedSelectedData(enrollmentId)}
                                                />
                                            </td>

                                            {/* INDEX */}
                                            <td className="px-4 py-3 text-slate-400 dark:text-neutral-500">{index + 1}</td>

                                            {/* ID */}
                                            <td className="px-4 py-3 text-slate-700 dark:text-neutral-300">{student.student_number}</td>

                                            {/* STUDENT */}
                                            <td className="px-4 py-3">
                                                <div className="min-w-0">
                                                    <p className="truncate font-medium text-slate-800 dark:text-neutral-200 uppercase">{studentName(student)}</p>
                                                    <p className="text-xs text-slate-400 dark:text-neutral-500">{student.student_number}</p>
                                                </div>
                                            </td>

                                            {/* COURSE */}
                                            <td className="px-4 py-3 text-slate-600 dark:text-neutral-300">
                                                {student.course?.code ?? section.course?.code ?? 'BSIT'} {student.year_level}
                                            </td>

                                            {/* ACTIONS */}
                                            <td className="px-4 py-3 text-center" onClick={(e) => e.stopPropagation()}>
                                                {enrollmentId ? (
                                                    <Form action={route('enrollment.destroy', enrollmentId)} method="delete" className="inline-block">
                                                        {({ processing }) => (
                                                            <Button
                                                                type="submit"
                                                                variant="ghost"
                                                                size="sm"
                                                                disabled={processing}
                                                                className="h-8 w-8 rounded-full p-0 text-slate-400 dark:text-neutral-550 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-500 dark:hover:text-rose-400"
                                                            >
                                                                {processing ? <Spinner className="size-3.5" /> : <Trash className="size-4" />}
                                                            </Button>
                                                        )}
                                                    </Form>
                                                ) : (
                                                    <span className="text-xs text-slate-400 dark:text-neutral-500">—</span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </InstructorClassroomLayout>
    );
}
