import { Branch, Course, Department, Instructor, Pagination, Section, Subject } from "@/types";
import { router, usePage } from "@inertiajs/react";
import { Plus, Search } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import CreateSectionModal from "./create-section-modal";
import SectionTable from "./section-table";
import { TablePagination } from "./table-pagination";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";

type Filter = { property: string; value: string };

const columns = [
    "Code",
    "Instructor",
    "Schedule",
    "Meeting URL",
];

export default function SectionList() {
    const { props } = usePage<{
        sections: Pagination<Section[]>;
        course?: Course | null;
        subject?: Subject | null;
        selectedCourse?: Course | null;
        selectedSubject?: Subject | null;
        branches?: Branch[];
        departments?: Department[];
        instructors: Instructor[];
        courses?: Course[];
        subjects?: Subject[];
    }>();

    const [openCreate, setOpenCreate] = useState(false);
    const [editSection, setEditSection] = useState<Section | undefined>(undefined);

    const params = new URLSearchParams(window.location.search);
    const initialFilters: Filter[] = Array.from(params.entries()).map(
        ([property, value]) => ({ property, value }),
    );

    const [sections, setSections] = useState(props.sections.data);
    const [searchInput, setSearchInput] = useState(
        initialFilters.find((item) => item.property === "search")?.value ?? "",
    );
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const isContextualView = !!props.course && !!props.subject;
    const [filter, setFilter] = useState<Filter[]>(initialFilters);
    const branches = props.branches ?? [];
    const departments = props.departments ?? [];
    const courses = props.courses ?? [];
    const subjects = props.subjects ?? [];
    const selectedBranchId = filter.find((item) => item.property === "branch_id")?.value ?? "";
    const selectedDepartmentId = filter.find((item) => item.property === "department_id")?.value ?? "";
    const selectedCourseId = filter.find((item) => item.property === "course_id")?.value ?? "";
    const selectedSubjectId = filter.find((item) => item.property === "subject_id")?.value ?? "";
    const selectedInstructorId = filter.find((item) => item.property === "instructor_id")?.value ?? "";

    const filteredDepartments = useMemo(() => {
        if (!selectedBranchId) {
            return [];
        }

        return departments.filter((department) => String(department.branch_id) === selectedBranchId);
    }, [departments, selectedBranchId]);

    const filteredCourses = useMemo(() => {
        return courses.filter((course) => {
            if (selectedBranchId && String(course.branch_id) !== selectedBranchId) {
                return false;
            }

            if (selectedDepartmentId && String(course.department_id) !== selectedDepartmentId) {
                return false;
            }

            return true;
        });
    }, [courses, selectedBranchId, selectedDepartmentId]);

    const filteredSubjects = useMemo(() => {
        if (!selectedCourseId) {
            return [];
        }

        return subjects.filter((subject) => String(subject.course_id) === selectedCourseId);
    }, [selectedCourseId, subjects]);

    const selectedCourse = useMemo(() => {
        if (props.course) {
            return props.course;
        }

        if (props.selectedCourse) {
            return props.selectedCourse;
        }

        return courses.find((course) => String(course.course_id) === selectedCourseId);
    }, [courses, props.course, props.selectedCourse, selectedCourseId]);

    const selectedSubject = useMemo(() => {
        if (props.subject) {
            return props.subject;
        }

        if (props.selectedSubject) {
            return props.selectedSubject;
        }

        return subjects.find((subject) => String(subject.subject_id) === selectedSubjectId);
    }, [props.selectedSubject, props.subject, selectedSubjectId, subjects]);

    useEffect(() => {
        setSections(props.sections.data);
    }, [props.sections]);

    const applyFilters = useCallback((nextFilters: Filter[]) => {
        const query = nextFilters.reduce((acc, curr) => {
            acc[curr.property] = curr.value;
            return acc;
        }, {} as Record<string, string>);

        if (props.course && props.subject) {
            router.visit(route("course.show_sections", {
                course_code: props.course.code,
                subject_code: props.subject.code,
                ...query,
            }), {
                preserveState: true,
                preserveScroll: true,
            });

            return;
        }

        router.get(route("section.index"), query, {
            preserveState: true,
            preserveScroll: true,
        });
    }, [props.course, props.subject]);

    const commitFilters = (nextFilters: Filter[]) => {
        const pageRemoved = nextFilters.filter((item) => item.property !== "page");

        setFilter(pageRemoved);
        applyFilters(pageRemoved);
    };

    const handleSearch = () => {
        const next =
            searchInput.trim() === ""
                ? filter.filter((item) => item.property !== "search" && item.property !== "page")
                : [
                      ...filter.filter((item) => item.property !== "search" && item.property !== "page"),
                      { property: "search", value: searchInput.trim() },
                  ];

        commitFilters(next);
    };

    const handleBranchChange = (value: string) => {
        const next = filter.filter(
            (item) => !["branch_id", "department_id", "course_id", "subject_id", "page"].includes(item.property),
        );

        if (value !== "none") {
            next.push({ property: "branch_id", value });
        }

        commitFilters(next);
    };

    const handleDepartmentChange = (value: string) => {
        const next = filter.filter(
            (item) => !["department_id", "course_id", "subject_id", "page"].includes(item.property),
        );

        if (value !== "none") {
            next.push({ property: "department_id", value });
        }

        commitFilters(next);
    };

    const handleCourseChange = (value: string) => {
        const next = filter.filter((item) => !["course_id", "subject_id", "page"].includes(item.property));

        if (value !== "none") {
            next.push({ property: "course_id", value });
        }

        commitFilters(next);
    };

    const handleSubjectChange = (value: string) => {
        const next = filter.filter((item) => !["subject_id", "page"].includes(item.property));

        if (value !== "none") {
            next.push({ property: "subject_id", value });
        }

        commitFilters(next);
    };

    const handleInstructorChange = (value: string) => {
        const next = filter.filter((item) => !["instructor_id", "page"].includes(item.property));

        if (value !== "none") {
            next.push({ property: "instructor_id", value });
        }

        commitFilters(next);
    };

    useEffect(() => {
        if (!openCreate) {
            setEditSection(undefined);
        }
    }, [openCreate]);

    return (
        <div className="m-4 bg-white shadow rounded-lg h-full overflow-hidden">
            {openCreate && selectedCourse && selectedSubject && (
                <CreateSectionModal
                    courses={courses}
                    instructors={props.instructors}
                    course={selectedCourse}
                    subject={selectedSubject}
                    editSection={editSection}
                    setOpen={setOpenCreate}
                />
            )}

            <div className="flex flex-wrap justify-between items-center gap-3 py-3 px-5 my-3">
                <div className="flex flex-wrap items-center gap-2">
                    <Input
                        startIcon={<Search size={18} />}
                        placeholder="Search sections..."
                        onChange={(e) => setSearchInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                handleSearch();
                            }
                        }}
                        className="w-60"
                    />

                    {!isContextualView && (
                        <>
                            <Select
                                value={selectedBranchId || undefined}
                                onValueChange={handleBranchChange}
                            >
                                <SelectTrigger className="w-40">
                                    <SelectValue placeholder="Branch" />
                                </SelectTrigger>
                                <SelectContent>
                                    {selectedBranchId ? (
                                        <SelectItem value="none" className="text-red">
                                            Reset
                                        </SelectItem>
                                    ) : (
                                        <SelectItem value="none" className="hidden">
                                            Branch
                                        </SelectItem>
                                    )}

                                    {branches.map((branch) => (
                                        <SelectItem key={branch.branch_id} value={branch.branch_id.toString()}>
                                            {branch.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={selectedDepartmentId || undefined}
                                onValueChange={handleDepartmentChange}
                                disabled={!selectedBranchId}
                            >
                                <SelectTrigger className="w-40">
                                    <SelectValue placeholder={selectedBranchId ? "Department" : "Select branch first"} />
                                </SelectTrigger>
                                <SelectContent>
                                    {selectedDepartmentId ? (
                                        <SelectItem value="none" className="text-red">
                                            Reset
                                        </SelectItem>
                                    ) : (
                                        <SelectItem value="none" className="hidden">
                                            Department
                                        </SelectItem>
                                    )}

                                    {filteredDepartments.map((department) => (
                                        <SelectItem
                                            key={department.department_id}
                                            value={department.department_id.toString()}
                                        >
                                            {department.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={selectedCourseId || undefined}
                                onValueChange={handleCourseChange}
                                disabled={!selectedDepartmentId}
                            >
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder={selectedDepartmentId ? "Course" : "Select department first"} />
                                </SelectTrigger>
                                <SelectContent>
                                    {selectedCourseId ? (
                                        <SelectItem value="none" className="text-red">
                                            Reset
                                        </SelectItem>
                                    ) : (
                                        <SelectItem value="none" className="hidden">
                                            Course
                                        </SelectItem>
                                    )}

                                    {filteredCourses.map((course) => (
                                        <SelectItem key={course.course_id} value={course.course_id.toString()}>
                                            {course.code} - {course.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={selectedSubjectId || undefined}
                                onValueChange={handleSubjectChange}
                                disabled={!selectedCourseId}
                            >
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder={selectedCourseId ? "Subject" : "Select course first"} />
                                </SelectTrigger>
                                <SelectContent>
                                    {selectedSubjectId ? (
                                        <SelectItem value="none" className="text-red">
                                            Reset
                                        </SelectItem>
                                    ) : (
                                        <SelectItem value="none" className="hidden">
                                            Subject
                                        </SelectItem>
                                    )}

                                    {filteredSubjects.map((subject) => (
                                        <SelectItem key={subject.subject_id} value={subject.subject_id.toString()}>
                                            {subject.code ? `${subject.code} - ` : ""}{subject.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* <Select
                                value={selectedInstructorId || undefined}
                                onValueChange={handleInstructorChange}
                            >
                                <SelectTrigger className="w-44">
                                    <SelectValue placeholder="Instructor" />
                                </SelectTrigger>
                                <SelectContent>
                                    {selectedInstructorId ? (
                                        <SelectItem value="none" className="text-red">
                                            Reset
                                        </SelectItem>
                                    ) : (
                                        <SelectItem value="none" className="hidden">
                                            Instructor
                                        </SelectItem>
                                    )}

                                    {props.instructors.map((instructor) => (
                                        <SelectItem
                                            key={instructor.instructor_id}
                                            value={instructor.instructor_id.toString()}
                                        >
                                            {instructor.first_name} {instructor.last_name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select> */}
                        </>
                    )}
                </div>

                <Button
                    onClick={() => {
                        if (!selectedCourse || !selectedSubject) {
                            return;
                        }

                        setEditSection(undefined);
                        setOpenCreate(true);
                    }}
                    disabled={!selectedCourse || !selectedSubject}
                >
                    <Plus className="size-4" />
                    Add Section
                </Button>
            </div>

            {/* {!isContextualView && (
                <div className="px-5 pb-4 text-sm text-gray-500">
                    {selectedCourse && selectedSubject
                        ? `Showing sections for ${selectedSubject.code ? `${selectedSubject.code} - ` : ""}${selectedSubject.name} in ${selectedCourse.code} - ${selectedCourse.name}`
                        : "Select branch, department, course, and subject to keep the section list organized."}
                </div>
            )} */}

            {sections.length > 0 ? (
                <SectionTable
                    sections={sections}
                    columns={columns}
                    selectedData={selectedData}
                    setSelectedData={setSelectedData}
                    setOpenCreateModal={setOpenCreate}
                    setEditSection={setEditSection}
                    showAcademicContext={!isContextualView}
                />
            ) : (
                <div className="px-5 py-10 text-center text-sm text-slate-500">
                    No sections found yet.
                </div>
            )}

            {/* {props.sections.data.length > 0 && (
                <div className="flex w-full h-10 justify-between items-center px-5 mt-4 mb-5">
                    <p className="text-sm">
                        Showing {props.sections.from} to {props.sections.to} out of{" "}
                        {props.sections.total} entries
                    </p>
                    <TablePagination data={props.sections} />
                </div>
            )} */}
        </div>
    );
}
