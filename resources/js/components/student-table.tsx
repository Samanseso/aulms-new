import { cn } from '@/lib/utils';
import { destroy } from '@/routes/user';
import { Student } from '@/types';
import { Link } from '@inertiajs/react';
import { CheckedState } from '@radix-ui/react-checkbox';
import { EllipsisVertical, PenBox, Trash } from 'lucide-react';
import { SetStateAction } from 'react';
import { useConfirmAction } from './context/confirm-action-context';
import StatusTag from './status-tag';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface StudentTableProps {
    students: Student[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
}

export function StudentTable({ students, columns, selectedData, setSelectedData }: StudentTableProps) {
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
        <div className="h-full max-h-[calc(100vh-275px)] w-full table-fixed overflow-auto border-b [&::-webkit-scrollbar]:w-0">
            <table className="w-full">
                <thead>
                    <tr className="border-t">
                        <th className="ps-7 pe-2">
                            <Checkbox
                                className="mt-1.5 size-5"
                                checked={students.length > 0 && selectedData.length === students.length}
                                onCheckedChange={selectAllData}
                            />
                        </th>

                        {columns.map((col) => (
                            <th key={col} className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase dark:text-neutral-400">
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
                            className={cn('border-t border-gray-300 dark:border-neutral-700', idx % 2 === 0 ? 'bg-stone-100 dark:bg-neutral-800/50' : '', 'hover:bg-blue-100 dark:hover:bg-neutral-800')}
                        >
                            <td className="ps-7 pe-2">
                                <div className="flex justify-center">
                                    <Checkbox
                                        className="size-5 bg-white dark:bg-neutral-700"
                                        checked={selectedData.includes(student.user_id)}
                                        onCheckedChange={() => updateSelectedData(student.user_id)}
                                    />
                                </div>
                            </td>

                            {/* <td className="px-4 py-4 text-sm">{student.student_id}</td> */}
                            <td className="px-4 py-4 text-sm">{student.student_number}</td>

                            <td className="px-4 py-4 text-sm">
                                <span className="font-medium">
                                    {student.first_name} {student.middle_name ?? ''} {student.last_name}
                                </span>
                                <br />
                                <span className="text-xs text-gray-500 dark:text-neutral-400">{student.email}</span>
                            </td>

                            <td className="px-4 py-4 text-sm">Year {student.year_level}</td>

                            <td className="px-4 py-4 text-sm">{student.branch?.name || '-'}</td>

                            <td className="px-4 py-4 text-sm">
                                {student.course ? <span className="font-medium">{student.course.code || '-'}</span> : '-'}
                            </td>

                            <td className="px-4 py-4 text-sm">
                                <StatusTag text={student.user?.status || 'Unknown'} />
                            </td>

                            <td className="py-1 ps-2 pe-7 text-sm">
                                <div className="flex items-center justify-center">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="sm" variant="ghost">
                                                <EllipsisVertical className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem asChild>
                                                <Link href={route('student.edit', student.student_id)}>
                                                    <PenBox className="size-4 text-blue-500" />
                                                    Edit
                                                </Link>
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
