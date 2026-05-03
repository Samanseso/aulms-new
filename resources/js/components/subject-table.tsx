import { CheckedState } from "@radix-ui/react-checkbox";
import { Course, Subject } from "@/types";
import { cn } from "@/lib/utils";
import { router, usePage } from "@inertiajs/react";
import { EllipsisVertical, PenBox, Trash } from "lucide-react";
import { SetStateAction } from "react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";

interface SubjectTableProps {
    subjects: Subject[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
    setOpenCreateModal: React.Dispatch<SetStateAction<boolean>>;
    setEditSubject: React.Dispatch<SetStateAction<Subject | undefined>>;
    showAcademicContext?: boolean;
    course?: Course | null;
}

export default function SubjectTable({
    subjects,
    columns,
    selectedData,
    setSelectedData,
    setOpenCreateModal,
    setEditSubject,
    showAcademicContext = false,
    course = null,
}: SubjectTableProps) {
    const { course: pageCourse } = usePage<{ course?: Course | null }>().props;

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
        <div className="table-fixed w-full h-full max-h-[calc(100vh-270px)] overflow-auto [&::-webkit-scrollbar]:w-0 border-b">
            <table className="w-full">
                <thead>
                    <tr className="border-t">
                        <th className="ps-7 pe-2">
                            <Checkbox
                                className="size-5 mt-1.5"
                                checked={subjects.length > 0 && selectedData.length === subjects.length}
                                onCheckedChange={selectAllData}
                            />
                        </th>

                        {columns.map((column) => (
                            <th
                                key={column}
                                className="px-4 py-2 text-left text-xs text-gray-500 font-semibold uppercase"
                            >
                                {column}
                            </th>
                        ))}

                        <th className="pe-9"></th>
                    </tr>
                </thead>

                <tbody>
                    {subjects.map((subject, idx) => (
                        <tr
                            key={subject.subject_id}
                            className={cn(
                                "cursor-pointer border-t border-gray-300",
                                idx % 2 === 0 ? "bg-stone-100" : "",
                                "hover:bg-blue-100",
                            )}
                            onClick={(e) => {
                                const el = e.target as HTMLElement;
                                const activeCourseCode = subject.course?.code ?? course?.code ?? pageCourse?.code;

                                if (el.closest("[data-stop-row-click]")) return;
                                if (!activeCourseCode || !subject.code) return;

                                router.visit(route("course.show_sections", { course_code: activeCourseCode, subject_code: subject.code }));
                            }}
                        >
                            <td className="ps-7 pe-2" data-stop-row-click>
                                <div className="flex justify-center">
                                    <Checkbox
                                        className="size-5 bg-white"
                                        checked={selectedData.includes(subject.subject_id)}
                                        onCheckedChange={() => updateSelectedData(subject.subject_id)}
                                    />
                                </div>
                            </td>

                            <td className="px-4 py-4.5 text-sm">{subject.code}</td>
                            <td className="px-4 py-4.5 text-sm">{subject.name}</td>

                            {showAcademicContext && (
                                <>
                                    <td className="px-4 py-4.5 text-sm">
                                        <span className="font-medium">{subject.course?.code || "-"}</span>
                                        {/* <br />
                                        <span className="text-xs text-gray-500">{subject.course?.name || "-"}</span> */}
                                    </td>
                                    <td className="px-4 py-4.5 text-sm">{subject.course?.branch?.name || "-"}</td>
                                    <td className="px-4 py-4.5 text-sm">{subject.course?.department?.name || "-"}</td>
                                </>
                            )}

                            <td className="px-4 py-4.5 text-sm">{subject.units}</td>
                            <td className="px-4 py-4.5 text-sm">{subject.semester}</td>

                            <td className="ps-2 pe-9 py-1 text-sm" data-stop-row-click>
                                <div className="flex items-center lg:justify-center space-x-1">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="sm" variant="ghost">
                                                <EllipsisVertical className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end" data-stop-row-click>
                                            <DropdownMenuItem
                                                onClick={() => {
                                                    setOpenCreateModal(true);
                                                    setEditSubject(subject);
                                                }}
                                            >
                                                <PenBox className="size-4 text-blue-500" />
                                                Edit
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                            // onClick={() =>
                                            //     confirmActionContentCreateModal({...})
                                            // }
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
