import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { EllipsisVertical, Eye, PenBox, Trash } from "lucide-react";
import { SetStateAction, useState } from "react";
import { CheckedState } from "@radix-ui/react-checkbox";
import { Course } from "@/types";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuSeparator,
    DropdownMenuItem
} from "./ui/dropdown-menu";
import { useConfirmAction } from "./context/confirm-action-context";
import { destroy } from "@/routes/course";
import { router } from "@inertiajs/react";
import { cn } from "@/lib/utils";
import CreateCourseModal from "./create-course-modal";

interface CourseTableProps {
    courses: (Course & { sections_count: number })[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
    setOpenCreateModal: React.Dispatch<SetStateAction<boolean>>;
    setEditCourse: React.Dispatch<SetStateAction<Course | undefined>>;
}

export function CourseTable({
    courses,
    columns,
    selectedData,
    setSelectedData,
    setOpenCreateModal,
    setEditCourse,
}: CourseTableProps) {

    const { confirmActionContentCreateModal } = useConfirmAction();

    const updateSelectedData = (course_id: number) => {
        if (selectedData.includes(course_id)) {
            setSelectedData(prev => prev.filter(id => id !== course_id));
        } else {
            setSelectedData(prev => [...prev, course_id]);
        }
    };

    const selectAllData = (checked: CheckedState) => {
        if (checked === true) {
            setSelectedData(courses.map(course => course.course_id));
        } else {
            setSelectedData([]);
        }
    };

    return (
        <div className="table-fixed w-full h-full max-h-[calc(100vh-270px)] overflow-auto [&::-webkit-scrollbar]:w-0 border-b">
            <table className="w-full">
                <thead>
                    <tr className="border-t">
                        {/* SELECT ALL */}
                        <th className="rounded-l-md ps-9 pe-2">
                            <Checkbox
                                className="size-5 mt-1.5 cursor-pointer"
                                checked={
                                    courses.length > 0 &&
                                    selectedData.length === courses.length
                                }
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

                        <th className="ps-2 pe-9"></th>
                    </tr>
                </thead>

                <tbody>
                    {courses.map((course, idx) => (
                        <tr
                            key={course.course_id}
                            className={cn("cursor-pointer border-t border-gray-300",
                                idx % 2 === 0 ? "bg-stone-100" : "",
                                "hover:bg-blue-100"
                            )}

                            onClick={(e) => {
                                const el = e.target as HTMLElement;

                                if (el.closest("[data-stop-row-click]")) return;

                                router.visit(route("course.show_subjects", { course_code: course.code }));
                            }}
                        >
                            {/* CHECKBOX */}
                            <td className="ps-9 pe-2">
                                <div className="flex justify-center" data-stop-row-click>
                                    <Checkbox
                                        className="size-5 cursor-pointer bg-white"
                                        checked={selectedData.includes(course.course_id)}
                                        onCheckedChange={() =>
                                            updateSelectedData(course.course_id)
                                        }
                                    />
                                </div>
                            </td>

                            {/* CODE */}
                            <td className="px-4 py-4.5 text-sm">
                                {course.code}
                            </td>

                            {/* NAME */}
                            <td className="px-4 py-4.5 text-sm">
                                {course.name}
                            </td>

                            {/* BRANCH */}
                            <td className="px-4 py-4.5 text-sm">
                                {course.branch?.name || "—"}
                            </td>

                            {/* DEPARTMENT */}
                            <td className="px-4 py-4.5 text-sm">
                                {course.department?.name || "—"}
                            </td>

                            {/* Actions */}
                            <td className="ps-2 pe-9 py-1 text-sm">
                                <div className="flex items-center lg:justify-center space-x-1">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="sm" variant="ghost">
                                                <EllipsisVertical className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>

                                        <DropdownMenuContent align="end" data-stop-row-click>
                                            <DropdownMenuItem onClick={() => {
                                                setOpenCreateModal(true);
                                                setEditCourse(course)
                                            }}>
                                                <PenBox className="size-4 text-blue-500" />
                                                Edit
                                            </DropdownMenuItem>

                                            <DropdownMenuSeparator />

                                            <DropdownMenuItem
                                                onClick={() =>
                                                    confirmActionContentCreateModal({
                                                        url: destroy(course.course_id),
                                                        message: "Are you sure you want to delete this student?",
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