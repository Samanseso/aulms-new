import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { EllipsisVertical, PenBox, Trash } from 'lucide-react';
import { SetStateAction, useState } from 'react';
import { CheckedState } from '@radix-ui/react-checkbox';
import { Branch, Course, Student } from '@/types';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuSeparator,
    DropdownMenuItem,
} from './ui/dropdown-menu';
import { useConfirmAction } from './context/confirm-action-context';
import StatusTag from './status-tag';
import { destroy } from '@/routes/user';
import CreateStudentModal from './create-student';
import { cn } from '@/lib/utils';

interface StudentTableProps {
    students: Student[];
    branches: Branch[];
    courses: Course[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
}

export function StudentTable({
    students,
    branches,
    courses,
    columns,
    selectedData,
    setSelectedData,
}: StudentTableProps) {
    const [openCreateModal, setOpenCreateModal] = useState(false);
    const [editStudent, setEditStudent] = useState<Student | undefined>(undefined);
    const { confirmActionContentCreateModal } = useConfirmAction();

    const updateSelectedData = (userId: number) => {
        if (selectedData.includes(userId)) {
            setSelectedData((prev) => prev.filter((data) => data !== userId));
        } else {
            setSelectedData((prev) => [...prev, userId]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(students.map((student) => student.user_id));
        } else {
            setSelectedData([]);
        }
    };

    return (
        <div className="table-fixed w-full h-full max-h-[calc(100vh-270px)] overflow-auto [&::-webkit-scrollbar]:w-0 border-b">
            {openCreateModal && (
                <CreateStudentModal
                    setOpen={setOpenCreateModal}
                    branches={branches}
                    courses={courses}
                    student={editStudent}
                    editMode={true}
                />
            )}
            <table className="w-full">
                <thead>
                    <tr className="border-t">
                        <th className="rounded-l-md ps-7 pe-2 h-8">
                            <Checkbox
                                className="size-5 mt-1.25 cursor-pointer"
                                checked={selectedData.length === students.length}
                                onCheckedChange={selectAllData}
                            />
                        </th>

                        {columns.map((col) => (
                            <th
                                key={col}
                                className="px-4 py-2 text-left text-xs text-gray-500 font-semibold uppercase whitespace-nowrap"
                            >
                                {col}
                            </th>
                        ))}

                        <th className="ps-2 pe-7"></th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student, idx) => (
                        <tr
                            key={student.student_id}
                            className={cn(
                                'cursor-pointer border-t border-gray-300',
                                idx % 2 === 0 ? 'bg-stone-100' : '',
                                'hover:bg-blue-100',
                            )}
                        >
                            <td className="ps-7 pe-2">
                                <div className="flex justify-center">
                                    <Checkbox
                                        className="size-5 bg-white"
                                        checked={selectedData.includes(student.user_id)}
                                        onCheckedChange={() => updateSelectedData(student.user_id)}
                                    />
                                </div>
                            </td>

                            <td className="px-4 py-2 text-sm">{student.student_id}</td>

                            <td className="px-4 py-2 text-sm">
                                <span className="font-bold">
                                    {student.first_name} {student.middle_name ?? ''} {student.last_name}
                                </span>
                                <br />
                                <span className="text-xs text-gray-500">{student.email}</span>
                            </td>

                            <td className="px-4 py-2 text-sm">{student.student_number}</td>

                            <td className="px-4 py-2 text-sm">Year {student.year_level}</td>

                            <td className="px-4 py-2 text-sm">{student.branch?.name || '-'}</td>

                            <td className="px-4 py-2 text-sm">
                                {student.course ? (
                                    <>
                                        <span className="font-medium">{student.course.code || '-'}</span>
                                        <br />
                                        <span className="text-xs text-gray-500">{student.course.name}</span>
                                    </>
                                ) : (
                                    '-'
                                )}
                            </td>

                            <td className="px-4 py-2 text-sm">
                                <StatusTag text={student.user?.status || 'Unknown'} />
                            </td>

                            <td className="ps-2 pe-7 py-1 text-sm">
                                <div className="flex items-center lg:justify-center space-x-1">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="sm" variant="ghost">
                                                <EllipsisVertical className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem
                                                onClick={() => {
                                                    setOpenCreateModal(true);
                                                    setEditStudent(student);
                                                }}
                                            >
                                                <PenBox className="size-4 text-blue-500" />
                                                Edit
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(student.user_id),
                                                        message: 'Are you sure you want to delete this student?',
                                                        action: 'Delete',
                                                    })
                                                }
                                            >
                                                <Trash className="size-4 text-rose-500" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
