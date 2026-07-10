import { cn } from '@/lib/utils';
import { destroy } from '@/routes/department';
import { Department } from '@/types';
import { Link } from '@inertiajs/react';
import { EllipsisVertical, PenBox, Trash } from 'lucide-react';
import { useConfirmAction } from './context/confirm-action-context';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface DepartmentTableProps {
    departments: Department[];
}

const columns = ['Name', 'Branch', 'Description'];

export default function DepartmentTable({ departments }: DepartmentTableProps) {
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
                    {departments.map((department, index) => (
                        <tr
                            key={department.department_id}
                            className={cn('border-t border-gray-300 dark:border-neutral-800', index % 2 === 0 ? 'bg-stone-100 dark:bg-neutral-800/40' : '', 'hover:bg-blue-100 dark:hover:bg-neutral-800/70')}
                        >
                            <td className="ps-7 pe-2">
                                <div className="flex justify-center">
                                    <Checkbox className="size-5 bg-white dark:bg-neutral-800" />
                                </div>
                            </td>
                            <td className="max-w-55 px-4 py-4 text-sm">
                                <span className="font-bold">{department.name}</span> <br />
                                <span className="text-xs text-gray-500 dark:text-neutral-400">
                                    {department.courses?.length ? `${department.courses.length} courses` : '-'}
                                </span>{' '}
                                <br />
                            </td>

                            <td className="px-4 py-4 text-sm">{department.branch?.name || '-'}</td>

                            <td className="px-4 py-4 text-sm">{department.description || '-'}</td>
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
                                            <DropdownMenuItem asChild>
                                                <Link href={route('department.edit', department.department_id)}>
                                                    <PenBox className="size-4 text-blue-500" />
                                                    Edit
                                                </Link>
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(department.department_id),
                                                        message: 'Are you sure you want to delete this department?',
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
