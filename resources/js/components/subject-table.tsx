import { cn } from '@/lib/utils';
import { destroy } from '@/routes/subject';
import { Course, Subject } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { CheckedState } from '@radix-ui/react-checkbox';
import { EllipsisVertical, PenBox, Trash } from 'lucide-react';
import { SetStateAction } from 'react';
import { useConfirmAction } from './context/confirm-action-context';

import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface SubjectTableProps {
    subjects: Subject[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
    showAcademicContext?: boolean;
    course?: Course | null;
}

export default function SubjectTable({
    subjects,
    columns,
    selectedData,
    setSelectedData,
    showAcademicContext = false,
    course = null,
}: SubjectTableProps) {
    const { course: pageCourse } = usePage<{ course?: Course | null }>().props;
    const { confirmActionContentCreateModal } = useConfirmAction();

    const updateSelectedData = (subject_id: number) => {
        if (selectedData.includes(subject_id)) {
            setSelectedData((prev) => prev.filter((id) => id !== subject_id));
        } else {
            setSelectedData((prev) => [...prev, subject_id]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(subjects.map((subject) => subject.subject_id));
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
                                checked={subjects.length > 0 && selectedData.length === subjects.length}
                                onCheckedChange={selectAllData}
                            />
                        </th>

                        {columns.map((column) => (
                            <th key={column} className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">
                                {column}
                            </th>
                        ))}

                        <th className="ps-2 pe-7"></th>
                    </tr>
                </thead>

                <tbody>
                    {subjects.map((subject, idx) => (
                        <tr
                            key={subject.subject_id}
                            className={cn('border-t border-gray-300 dark:border-neutral-800', idx % 2 === 0 ? 'bg-stone-100 dark:bg-neutral-800/40' : '', 'hover:bg-blue-100 dark:hover:bg-neutral-800/70')}
                        >
                            <td className="ps-7 pe-2" data-stop-row-click>
                                <div className="flex justify-center">
                                    <Checkbox
                                        className="size-5 bg-white dark:bg-neutral-800"
                                        checked={selectedData.includes(subject.subject_id)}
                                        onCheckedChange={() => updateSelectedData(subject.subject_id)}
                                    />
                                </div>
                            </td>

                            <td className="px-4 py-4 text-sm">{subject.code}</td>
                            <td className="px-4 py-4 text-sm">{subject.name}</td>

                            {showAcademicContext && (
                                <>
                                    <td className="px-4 py-4 text-sm">
                                        <span className="font-medium">{subject.course?.code || '-'}</span>
                                    </td>
                                    <td className="px-4 py-4 text-sm">{subject.course?.branch?.name || '-'}</td>
                                    <td className="px-4 py-4 text-sm">{subject.course?.department?.name || '-'}</td>
                                </>
                            )}

                            <td className="px-4 py-4 text-sm">{subject.units}</td>
                            <td className="px-4 py-4 text-sm">{subject.semester}</td>

                            <td className="py-1 ps-2 pe-7 text-sm" data-stop-row-click>
                                <div className="flex items-center justify-center">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="sm" variant="ghost">
                                                <EllipsisVertical className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end" data-stop-row-click>
                                            <DropdownMenuItem asChild>
                                                <Link href={route('subject.edit', subject.subject_id)}>
                                                    <PenBox className="size-4 text-blue-500" />
                                                    Edit
                                                </Link>
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(subject.subject_id),
                                                        message: 'Are you sure you want to delete this subject?',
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
