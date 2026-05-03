import { Department } from '@/types';
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Trash2, Eye, EllipsisVertical, Check, Ban, Trash, PenBox } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuSeparator,
    DropdownMenuItem
} from "./ui/dropdown-menu";
import { useConfirmAction } from './context/confirm-action-context';
import { destroy } from '@/routes/department';

interface DepartmentTableProps {
    departments: Department[];
    setOpenCreate: React.Dispatch<React.SetStateAction<boolean>>;
    setIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
    setEditDepartment: React.Dispatch<React.SetStateAction<Department | undefined>>;
}

const columns = [
    "Name",
    "Branch",
    "Description"
];

export default function DepartmentTable({ departments, setOpenCreate, setIsEdit, setEditDepartment }: DepartmentTableProps) {

    const { confirmActionContentCreateModal } = useConfirmAction();

    return (
        <div className="table-fixed w-full h-full max-h-[63vh] overflow-auto [&::-webkit-scrollbar]:w-0 border-b">
            <table className="w-full">
                <thead>
                    <tr className="border-t">
                        <th className="rounded-l-md ps-7 pe-2">
                            <Checkbox />
                        </th>
                        {columns.map((col) => (
                            <th key={col} className="px-4 py-2 text-left text-xs text-gray-500 font-semibold whitespace-nowrap uppercase">
                                {col}
                            </th>
                        ))}
                        <th className="ps-2 pe-7"></th>
                    </tr>
                </thead>
                <tbody>
                    {departments.map((department, index) => (
                        <tr key={department.department_id} className={`border-t border-t-gray-300 ${index % 2 === 0 ? 'bg-stone-100' : ''}`}>
                            <td className="ps-7 pe-2">
                                <div className="flex items-center justify-center">
                                    <Checkbox />
                                </div>
                            </td>
                            <td className="px-4 py-2 text-sm max-w-55">
                                <span className="font-bold">{department.name}</span> <br />
                                <span className="text-xs text-gray-500">{department.courses?.length ? `${department.courses.length} courses` : '-'}</span> <br />
                            </td>


                            <td className="px-4 py-2 text-sm">{department.branch?.name || '-'}</td>

                            <td className="px-4 py-2 text-sm">{department.description || '-'}</td>
                            {/* Actions */}
                            <td className="ps-2 pe-7 py-1 text-sm">
                                <div className="flex items-center lg:justify-center space-x-1">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="sm" variant="ghost">
                                                <EllipsisVertical className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => {
                                                setOpenCreate(true);
                                                setEditDepartment(department);
                                                setIsEdit(true);
                                            }}>
                                                <PenBox className="size-4 text-blue-500" />
                                                Edit
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(department.department_id),
                                                        message: "Are you sure you want to delete this department?",
                                                        action: "Delete"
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
