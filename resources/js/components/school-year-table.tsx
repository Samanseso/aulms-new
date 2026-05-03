import { SchoolYear } from '@/types';
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Trash2, Eye, EllipsisVertical, Check, Ban, Trash, PenBox, CheckCircle } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuSeparator,
    DropdownMenuItem
} from "./ui/dropdown-menu";
import { useConfirmAction } from './context/confirm-action-context';
import { destroy } from '@/routes/school-year';
import StatusTag from './status-tag';

interface SchoolYearTableProps {
    schoolYears: SchoolYear[];
    setOpenCreate: React.Dispatch<React.SetStateAction<boolean>>;
    setIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
    setEditSchoolYear: React.Dispatch<React.SetStateAction<SchoolYear | undefined>>;
}

const columns = [
    "School Year",
    "Status"
];

export default function SchoolYearTable({ schoolYears, setOpenCreate, setIsEdit, setEditSchoolYear }: SchoolYearTableProps) {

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
                    {schoolYears.map((sy, index) => (
                        <tr key={sy.school_year_id} className={`border-t border-t-gray-300 ${index % 2 === 0 ? 'bg-stone-100' : ''}`}>
                            <td className="ps-7 pe-2">
                                <div className="flex items-center justify-center">
                                    <Checkbox />
                                </div>
                            </td>

                            <td className="px-4 py-4 text-sm max-w-55">
                                <span className="font-bold">{sy.start_year} - {sy.end_year}</span> <br />
                            </td>

                            <td className="px-4 py-2 text-sm">
                                {sy.is_active ? <StatusTag text="active" /> : <StatusTag text="inactive" />}
                            </td>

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
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(sy.school_year_id),
                                                        message: "Are you sure you want to delete this school year?",
                                                        action: "Delete"
                                                    })
                                                }>
                                                <CheckCircle className="size-4 text-green-500" />
                                                Activate
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem onClick={() => {
                                                setOpenCreate(true);
                                                setEditSchoolYear(sy);
                                                setIsEdit(true);
                                            }}>
                                                <PenBox className="size-4 text-blue-500" />
                                                Edit
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(sy.school_year_id),
                                                        message: "Are you sure you want to delete this school year?",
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
