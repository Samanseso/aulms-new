import { Branch } from '@/types';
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
import { destroy } from '@/routes/branch';

interface BranchTableProps {
    branches: Branch[];
    setOpenCreate: React.Dispatch<React.SetStateAction<boolean>>;
    setIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
    setEditBranch: React.Dispatch<React.SetStateAction<Branch | undefined>>;
}

const columns = [
    "Name",
    "Address",
    "Contact"
];

export default function BranchTable({ branches, setOpenCreate, setIsEdit, setEditBranch }: BranchTableProps) {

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
                    {branches.map((branch, index) => (
                        <tr key={branch.branch_id} className={`border-t border-t-gray-300 ${index % 2 === 0 ? 'bg-stone-100' : ''}`}>
                            <td className="ps-7 pe-2">
                                <div className="flex items-center justify-center">
                                    <Checkbox />
                                </div>
                            </td>
                            <td className="px-4 py-2 text-sm max-w-55">
                                <span className="font-bold">{branch.name}</span> <br />
                                <span className="text-xs text-gray-500">{branch.departments?.length ? `${branch.departments.length} departments` : '-'}</span> <br />
                            </td>

                            <td className="px-4 py-2 text-sm">{branch.address || '-'}</td>
                            <td className="px-4 py-2 text-sm">{branch.contact || '-'}</td>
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
                                                setEditBranch(branch);
                                                setIsEdit(true);
                                            }}>
                                                <PenBox className="size-4 text-blue-500" />
                                                Edit
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(branch.branch_id),
                                                        message: "Are you sure you want to delete this branch?",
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
