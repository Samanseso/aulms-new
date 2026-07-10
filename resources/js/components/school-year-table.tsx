import { cn } from '@/lib/utils';
import { destroy } from '@/routes/school-year';
import { SchoolYear } from '@/types';
import { Link } from '@inertiajs/react';
import { CheckCircle, EllipsisVertical, PenBox, Trash } from 'lucide-react';
import { useConfirmAction } from './context/confirm-action-context';
import StatusTag from './status-tag';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface SchoolYearTableProps {
    schoolYears: SchoolYear[];
}

const columns = ['School Year', 'Status'];

export default function SchoolYearTable({ schoolYears }: SchoolYearTableProps) {
    const { confirmActionContentCreateModal } = useConfirmAction();

    return (
        <div className="h-full max-h-[calc(100vh-275px)] w-full table-fixed overflow-auto border-b [&::-webkit-scrollbar]:w-0">
            <table className="w-full">
                <thead>
                    <tr className="border-t">
                        <th className="ps-7 pe-2">
                            <Checkbox className="mt-1.5 size-5" />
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
                    {schoolYears.map((sy, index) => (
                        <tr
                            key={sy.school_year_id}
                            className={cn('border-t border-gray-300 dark:border-neutral-800', index % 2 === 0 ? 'bg-stone-100 dark:bg-neutral-800/40' : '', 'hover:bg-blue-100 dark:hover:bg-neutral-800/70')}
                        >
                            <td className="ps-7 pe-2">
                                <div className="flex justify-center">
                                    <Checkbox className="size-5 bg-white dark:bg-neutral-800" />
                                </div>
                            </td>

                            <td className="max-w-55 px-4 py-4 text-sm">
                                <span className="font-bold">
                                    {sy.start_year} - {sy.end_year}
                                </span>{' '}
                                <br />
                            </td>

                            <td className="px-4 py-4 text-sm">{sy.is_active ? <StatusTag text="active" /> : <StatusTag text="inactive" />}</td>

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
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(sy.school_year_id),
                                                        message: 'Are you sure you want to delete this school year?',
                                                        action: 'Delete',
                                                    })
                                                }
                                            >
                                                <CheckCircle className="size-4 text-green-500" />
                                                Activate
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem asChild>
                                                <Link href={route('school-year.edit', sy.school_year_id)}>
                                                    <PenBox className="size-4 text-blue-500" />
                                                    Edit
                                                </Link>
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(sy.school_year_id),
                                                        message: 'Are you sure you want to delete this school year?',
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
