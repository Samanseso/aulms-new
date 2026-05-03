import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Eye, EllipsisVertical, Trash, PenBox } from "lucide-react";
import { SetStateAction, useState } from "react";
import { CheckedState } from "@radix-ui/react-checkbox";
import { Instructor } from "@/types";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuSeparator,
    DropdownMenuItem
} from "./ui/dropdown-menu";
import { Link } from "@inertiajs/react";
import { useConfirmAction } from "./context/confirm-action-context";
import StatusTag from "./status-tag";
import CreateInstructorModal from "./create-instructor";
import { destroy } from "@/routes/user";

interface InstructorTableProps {
    instructors: Instructor[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
}

export function InstructorTable({
    instructors,
    columns,
    selectedData,
    setSelectedData
}: InstructorTableProps) {

    const [editInstructor, setEditInstructor] = useState<Instructor | undefined>(undefined);
    const [openCreateModal, setOpenCreateModal] = useState(false);
    const { confirmActionContentCreateModal } = useConfirmAction();

    const updatedSelectedData = (user_id: number) => {
        if (selectedData.includes(user_id)) {
            setSelectedData(prev => prev.filter(data => data !== user_id));
        } else {
            setSelectedData(prev => [...prev, user_id]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(instructors.map(inst => inst.user_id));
        } else {
            setSelectedData([]);
        }
    };

    return (
        <div className="table-fixed w-full h-full max-h-[63vh] overflow-auto [&::-webkit-scrollbar]:w-0 border-b">
            <table className="w-full">
                {openCreateModal && <CreateInstructorModal setOpen={setOpenCreateModal} instructor={editInstructor} editMode={true} />}
                {/* HEADER */}
                <thead>
                    <tr className="border-t">
                        <th className="rounded-l-md ps-7 pe-2">
                            <Checkbox
                                className="size-5 mt-1.25 cursor-pointer"
                                checked={selectedData.length === instructors.length}
                                onCheckedChange={selectAllData}
                            />
                        </th>

                        {columns.map((col) => (
                            <th
                                key={col}
                                className="px-4 py-2 text-left text-xs text-gray-500 font-semibold uppercase whitespace-nowrap"
                            >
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
                            className={`cursor-pointer border-t border-gray-300 ${idx % 2 === 0 ? "bg-stone-100" : ""}`}
                        >

                            {/* Checkbox */}
                            <td className="ps-7 pe-2">
                                <div className="flex justify-center">
                                    <Checkbox
                                        className="size-5 bg-white"
                                        checked={selectedData.includes(inst.user_id)}
                                        onCheckedChange={() => updatedSelectedData(inst.user_id)}
                                    />
                                </div>
                            </td>

                            {/* ID */}
                            <td className="px-4 py-2 text-sm">{inst.instructor_id}</td>

                            {/* Name + Email */}
                            <td className="px-4 py-2 text-sm">
                                <span className="font-bold">
                                    {inst.first_name} {inst.last_name}
                                </span>
                                <br />
                                <span className="text-xs text-gray-500">
                                    {inst.email}
                                </span>
                            </td>


                            {/* Branch */}
                            <td className="px-4 py-2 text-sm">
                                {inst.branch}
                            </td>

                            {/* Department */}
                            <td className="px-4 py-2 text-sm">
                                {inst.department}
                            </td>

                            {/* Status */}
                            <td className="px-4 py-2 text-sm">
                                <StatusTag text={inst.user?.status || "Unknown"} />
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

                                            {/* EDIT */}
                                            <DropdownMenuItem onClick={() => {
                                                setOpenCreateModal(true);
                                                setEditInstructor(inst)
                                            }}>
                                                <PenBox className="size-4 text-blue-500" />
                                                Edit
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            {/* DELETE */}
                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(inst.user_id),
                                                        message: "Are you sure you want to delete this instructor?",
                                                        action: "Delete",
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