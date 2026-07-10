import { cn } from '@/lib/utils';
import { destroy } from '@/routes/user';
import { Instructor } from '@/types';
import { Link } from '@inertiajs/react';
import { CheckedState } from '@radix-ui/react-checkbox';
import { EllipsisVertical, PenBox, Trash } from 'lucide-react';
import { SetStateAction } from 'react';
import { useConfirmAction } from './context/confirm-action-context';
import StatusTag from './status-tag';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface InstructorTableProps {
    instructors: Instructor[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
}

function placementName(value: Instructor['branch'] | Instructor['department']) {
    if (!value) {
        return '-';
    }

    return typeof value === 'string' ? value : value.name;
}

export function InstructorTable({ instructors, columns, selectedData, setSelectedData }: InstructorTableProps) {
    const { confirmActionContentCreateModal } = useConfirmAction();

    const updatedSelectedData = (user_id: number) => {
        if (selectedData.includes(user_id)) {
            setSelectedData((prev) => prev.filter((data) => data !== user_id));
        } else {
            setSelectedData((prev) => [...prev, user_id]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(instructors.map((inst) => inst.user_id));
        } else {
            setSelectedData([]);
        }
    };

    return (
        <div className="h-full max-h-[calc(100vh-275px)] w-full table-fixed overflow-auto border-b [&::-webkit-scrollbar]:w-0">
            <table className="w-full">
                {/* HEADER */}
                <thead>
                    <tr className="border-t">
                        <th className="ps-7 pe-2">
                            <Checkbox
                                className="mt-1.5 size-5"
                                checked={instructors.length > 0 && selectedData.length === instructors.length}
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

                {/* BODY */}
                <tbody>
                    {instructors.map((inst, idx) => (
                        <tr
                            key={inst.instructor_id}
                            className={cn('border-t border-gray-300 dark:border-neutral-800', idx % 2 === 0 ? 'bg-stone-100 dark:bg-neutral-800/40' : '', 'hover:bg-blue-100 dark:hover:bg-neutral-800/70')}
                        >
                            {/* Checkbox */}
                            <td className="ps-7 pe-2">
                                <div className="flex justify-center">
                                    <Checkbox
                                        className="size-5 bg-white dark:bg-neutral-800"
                                        checked={selectedData.includes(inst.user_id)}
                                        onCheckedChange={() => updatedSelectedData(inst.user_id)}
                                    />
                                </div>
                            </td>

                            {/* ID */}
                            <td className="px-4 py-4 text-sm">{inst.instructor_id}</td>

                            {/* Name + Email */}
                            <td className="px-4 py-4 text-sm">
                                <span className="font-bold">
                                    {inst.first_name} {inst.last_name}
                                </span>
                                <br />
                                <span className="text-xs text-gray-500 dark:text-neutral-400">{inst.email}</span>
                            </td>

                            {/* Branch */}
                            <td className="px-4 py-4 text-sm">{placementName(inst.branch)}</td>

                            {/* Department */}
                            <td className="px-4 py-4 text-sm">{placementName(inst.department)}</td>

                            {/* Status */}
                            <td className="px-4 py-4 text-sm">
                                <StatusTag text={inst.user?.status || 'Unknown'} />
                            </td>

                            {/* Actions */}
                            <td className="py-1 ps-2 pe-7 text-sm">
                                <div className="flex items-center justify-center">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="sm" variant="ghost">
                                                <EllipsisVertical className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end">
                                            {/* EDIT */}
                                            <DropdownMenuItem asChild>
                                                <Link href={route('instructor.edit', inst.instructor_id)}>
                                                    <PenBox className="size-4 text-blue-500" />
                                                    Edit
                                                </Link>
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            {/* DELETE */}
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(inst.user_id),
                                                        message: 'Are you sure you want to delete this instructor?',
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
