import { Section, Student } from "@/types";
import { cn } from "@/lib/utils";
import { Link, usePage } from "@inertiajs/react";
import { Calendar, Clock, EllipsisVertical, PenBox, Trash, User, Users } from "lucide-react";
import { SetStateAction, useState } from "react";

import ManageSection from "./manage-section";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { show } from "@/routes/section";

interface SectionTableProps {
    sections: Section[];
    columns: string[];
    selectedData: number[];
    setSelectedData: React.Dispatch<SetStateAction<number[]>>;
    setOpenCreateModal: React.Dispatch<SetStateAction<boolean>>;
    setEditSection: React.Dispatch<SetStateAction<Section | undefined>>;
    showAcademicContext?: boolean;
}

function initials(value: string | null | undefined) {
    return (value || 'SC')
        .split(' ')
        .map((part) => part[0] || '')
        .join('')
        .slice(0, 2)
        .toUpperCase();
}

export default function SectionTable({
    sections,
    columns,
    selectedData,
    setSelectedData,
    setOpenCreateModal,
    setEditSection,
    showAcademicContext = false,
}: SectionTableProps) {
    const { props } = usePage<{ students: Student[] }>();
    const [openSection, setOpenSection] = useState<Section | null>(null);

    return (
        <div className="w-full h-full max-h-[calc(100vh-220px)] overflow-auto [&::-webkit-scrollbar]:w-0 px-5 pb-5">
            {openSection && (
                <ManageSection
                    section={openSection}
                    students={props.students}
                    setOpen={setOpenSection}
                />
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {sections.map((section) => (
                    <Card
                        key={section.section_id}
                        className="overflow-hidden border-slate-200 bg-white shadow-sm hover:shadow-md"
                    >
                        {/* Gradient Header */}
                        <div className="relative overflow-hidden bg-linear-to-br from-blue-100 via-white to-sky-100 px-6 py-8">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(239,68,68,0.15),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(239,68,68,0.18),_transparent_35%)]" />
                            <div className="relative flex items-start justify-between gap-3">
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                                        {showAcademicContext
                                            ? (section.subject?.code || section.code)
                                            : section.code}
                                    </p>
                                    <h3 className="mt-2 text-xl font-semibold text-slate-900 truncate">
                                        {showAcademicContext
                                            ? (section.subject?.name || section.code)
                                            : section.code}
                                    </h3>
                                    {showAcademicContext && (
                                        <p className="mt-1 text-sm text-slate-600 truncate">
                                            {section.code}
                                        </p>
                                    )}
                                </div>
                                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-lg font-semibold text-white shadow-lg">
                                    {initials(
                                        showAcademicContext
                                            ? (section.subject?.code || section.code)
                                            : section.code
                                    )}
                                </div>
                            </div>
                        </div>

                        <CardContent className="space-y-4 p-6">
                            {/* Academic context block */}
                            {showAcademicContext && (
                                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                                    <p className="text-xs font-semibold uppercase text-slate-500">
                                        {section.course?.code || "Course"}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        {section.course?.branch?.name ? `${section.course.branch.name}` : ""}
                                        {section.course?.department?.name ? ` · ${section.course.department.name}` : ""}
                                    </p>
                                </div>
                            )}

                            {/* Info rows */}
                            <div className="space-y-2 text-sm text-slate-600">
                                <div className="flex items-center gap-2">
                                    <User className="size-4 shrink-0 text-slate-400" />
                                    <span className="truncate">
                                        {section.instructor
                                            ? `${section.instructor.first_name} ${section.instructor.last_name}`
                                            : <span className="italic text-slate-400">No instructor</span>}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Users className="size-4 shrink-0 text-slate-400" />
                                    <span>{section.enrollments.length} enrolled</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Calendar className="size-4 shrink-0 text-slate-400" />
                                    <span className="truncate">
                                        {section.schedule
                                            ? section.schedule
                                            : <span className="italic text-slate-400">No schedule</span>}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Clock className="size-4 shrink-0 text-slate-400" />
                                    <span>
                                        {section.meeting_starts_at ?? "-"} to {section.meeting_ends_at ?? "-"}
                                    </span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3">
                                <Link href={show(section.code)} className="flex-1">
                                    <Button className="w-full">Open Section</Button>
                                </Link>

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="secondary" size="icon">
                                            <EllipsisVertical className="size-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" side="top" sideOffset={15}>
                                        <DropdownMenuItem
                                            onClick={() => {
                                                setEditSection(section);
                                                setOpenCreateModal(true);
                                            }}
                                        >
                                            <PenBox className="size-4 text-blue-500" />
                                            Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem>
                                            <Trash className="size-4 text-rose-500" />
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}