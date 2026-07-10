import { cn } from '@/lib/utils';
import { destroy } from '@/routes/course';
import { Course } from '@/types';
import { Link } from '@inertiajs/react';
import { CheckedState } from '@radix-ui/react-checkbox';
import { EllipsisVertical, PenBox, Trash } from 'lucide-react';
import { SetStateAction } from 'react';
import { useConfirmAction } from './context/confirm-action-context';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface CourseTableProps {
    courses: (Course & { sections_count: number })[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
}

export function CourseTable({ courses, columns, selectedData, setSelectedData }: CourseTableProps) {
    const { confirmActionContentCreateModal } = useConfirmAction();

    const updateSelectedData = (course_id: number) => {
        if (selectedData.includes(course_id)) {
            setSelectedData((prev) => prev.filter((id) => id !== course_id));
        } else {
            setSelectedData((prev) => [...prev, course_id]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(courses.map((course) => course.course_id));
        } else {
            setSelectedData([]);
        }
    };

    return (
        <div className="h-full max-h-[calc(100vh-275px)] w-full table-fixed overflow-auto border-b [&::-webkit-scrollbar]:w-0">
            <table className="w-full">
                <thead>
                    <tr className="border-t">
                        {/* SELECT ALL */}
                        <th className="ps-7 pe-2">
                            <Checkbox
                                className="mt-1.5 size-5"
                                checked={courses.length > 0 && selectedData.length === courses.length}
                                onCheckedChange={selectAllData}
                            />
                        </th>

                        {columns.map((col) => (
                            <th key={col} className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">
                                {col}
                            </th>
                        ))}

                        <th className="ps-2 pe-7"></th>
                    </tr>
                </thead>

                <tbody>
                    {courses.map((course, idx) => (
                        <tr
                            key={course.course_id}
                            className={cn('border-t border-gray-300 dark:border-neutral-800', idx % 2 === 0 ? 'bg-stone-100 dark:bg-neutral-800/40' : '', 'hover:bg-blue-100 dark:hover:bg-neutral-800/70')}
                        >
                            {/* CHECKBOX */}
                            <td className="ps-7 pe-2">
                                <div className="flex justify-center" data-stop-row-click>
                                    <Checkbox
                                        className="size-5 bg-white dark:bg-neutral-800"
                                        checked={selectedData.includes(course.course_id)}
                                        onCheckedChange={() => updateSelectedData(course.course_id)}
                                    />
                                </div>
                            </td>

                            {/* CODE */}
                            <td className="px-4 py-4 text-sm">{course.code}</td>

                            {/* NAME */}
                            <td className="px-4 py-4 text-sm">{course.name}</td>

                            {/* BRANCH */}
                            <td className="px-4 py-4 text-sm">{course.branch?.name || '—'}</td>

                            {/* DEPARTMENT */}
                            <td className="px-4 py-4 text-sm">{course.department?.name || '—'}</td>

                            {/* Actions */}
                            <td className="py-1 ps-2 pe-7 text-sm">
                                <div className="flex items-center justify-center">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="sm" variant="ghost">
                                                <EllipsisVertical className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end" data-stop-row-click>
                                            <DropdownMenuItem asChild>
                                                <Link href={route('course.edit', course.course_id)}>
                                                    <PenBox className="size-4 text-blue-500" />
                                                    Edit
                                                </Link>
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(course.course_id),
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
