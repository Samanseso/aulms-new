import { cn } from '@/lib/utils';
import { User } from '@/types';
import { CheckedState } from '@radix-ui/react-checkbox';
import { Edit, EllipsisVertical, KeyRound, Power, Trash } from 'lucide-react';
import { SetStateAction } from 'react';
import StatusTag from './status-tag';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

interface AdminTableProps {
    admins: User[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
    onEdit: (admin: User) => void;
    onResetPassword: (admin: User) => void;
    onToggleStatus: (admin: User) => void;
    onDelete: (admin: User) => void;
}

export function AdminTable({ admins, columns, selectedData, setSelectedData, onEdit, onResetPassword, onToggleStatus, onDelete }: AdminTableProps) {
    const updateSelectedData = (userId: number) => {
        if (selectedData.includes(userId)) {
            setSelectedData((prev) => prev.filter((data) => data !== userId));
        } else {
            setSelectedData((prev) => [...prev, userId]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(admins.map((admin) => admin.user_id));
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
                                checked={admins.length > 0 && selectedData.length === admins.length}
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
                    {admins.map((admin, index) => (
                        <tr
                            key={admin.user_id}
                            className={cn('border-t border-gray-300 dark:border-neutral-800', index % 2 === 0 ? 'bg-stone-100 dark:bg-neutral-800/40' : '', 'hover:bg-blue-100 dark:hover:bg-neutral-800/70')}
                        >
                            <td className="ps-7 pe-2">
                                <div className="flex justify-center">
                                    <Checkbox
                                        className="size-5 bg-white dark:bg-neutral-800"
                                        checked={selectedData.includes(admin.user_id)}
                                        onCheckedChange={() => updateSelectedData(admin.user_id)}
                                    />
                                </div>
                            </td>

                            <td className="px-4 py-4 text-sm">{admin.user_id}</td>

                            <td className="px-4 py-4 text-sm">
                                <span className="font-bold">{admin.name}</span>
                            </td>

                            <td className="px-4 py-4 text-sm">
                                <span className="text-xs text-gray-500 dark:text-neutral-400">{admin.email}</span>
                            </td>

                            <td className="px-4 py-4 text-sm">
                                <StatusTag text={admin.status || 'Unknown'} />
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
                                            <DropdownMenuItem onClick={() => onEdit(admin)}>
                                                <Edit className="size-4 text-slate-500" />
                                                Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => onResetPassword(admin)}>
                                                <KeyRound className="size-4 text-slate-500" />
                                                Reset Password
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => onToggleStatus(admin)}>
                                                <Power className="size-4 text-slate-500" />
                                                {admin.status === 'active' ? 'Deactivate' : 'Activate'}
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => onDelete(admin)}>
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
