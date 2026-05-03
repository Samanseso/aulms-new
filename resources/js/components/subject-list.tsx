import { Branch, Course, Department, Pagination, Subject } from "@/types";
import { router, usePage } from "@inertiajs/react";
import { Plus, Search } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import CreateSubjectModal from "./create-subject-modal";
import SubjectTable from "./subject-table";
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

const contextualColumns = [
    "Subject Code",
    "Subject Name",
    "Units",
    "Semester",
];

const standaloneColumns = [
    "Subject Code",
    "Subject Name",
    "Course",
    "Branch",
    "Department",
    "Units",
    "Semester",
];

export default function SubjectList() {
    const { props } = usePage<{
        subjects: Pagination<Subject[]>;
        course?: Course | null;
        selectedCourse?: Course | null;
        branches?: Branch[];
        departments?: Department[];
        courses?: Course[];
    }>();

    const [openCreate, setOpenCreate] = useState(false);
    const [editSubject, setEditSubject] = useState<Subject | undefined>(undefined);

    const params = new URLSearchParams(window.location.search);
    const initialFilters: Filter[] = Array.from(params.entries()).map(
        ([property, value]) => ({ property, value }),
    );

    const [subjects, setSubjects] = useState(props.subjects.data);
    const [searchInput, setSearchInput] = useState(
        initialFilters.find((item) => item.property === "search")?.value ?? "",
    );
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const isContextualView = !!props.course;
    const [filter, setFilter] = useState<Filter[]>(initialFilters);
    const branches = props.branches ?? [];
    const departments = props.departments ?? [];
    const courses = props.courses ?? [];
    const selectedBranchId = filter.find((item) => item.property === "branch_id")?.value ?? "";
    const selectedDepartmentId = filter.find((item) => item.property === "department_id")?.value ?? "";
    const selectedCourseId = filter.find((item) => item.property === "course_id")?.value ?? "";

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

    const selectedCourse = useMemo(() => {
        if (props.course) {
            return props.course;
        }

        if (props.selectedCourse) {
            return props.selectedCourse;
        }

        return courses.find((course) => String(course.course_id) === selectedCourseId);
    }, [courses, props.course, props.selectedCourse, selectedCourseId]);

    useEffect(() => {
        setSubjects(props.subjects.data);
    }, [props.subjects]);

    const applyFilters = useCallback((nextFilters: Filter[]) => {
        const query = nextFilters.reduce((acc, curr) => {
            acc[curr.property] = curr.value;
            return acc;
        }, {} as Record<string, string>);

        if (props.course) {
            router.visit(route("course.show_subjects", { course_code: props.course.code, ...query }), {
                preserveState: true,
                preserveScroll: true,
            });

            return;
        }

        router.get(route("subject.index"), query, {
            preserveState: true,
            preserveScroll: true,
        });
    }, [props.course]);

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
            (item) => !["branch_id", "department_id", "course_id", "page"].includes(item.property),
        );

        if (value !== "none") {
            next.push({ property: "branch_id", value });
        }

        commitFilters(next);
    };

    const handleDepartmentChange = (value: string) => {
        const next = filter.filter(
            (item) => !["department_id", "course_id", "page"].includes(item.property),
        );

        if (value !== "none") {
            next.push({ property: "department_id", value });
        }

        commitFilters(next);
    };

    const handleCourseChange = (value: string) => {
        const next = filter.filter((item) => !["course_id", "page"].includes(item.property));

        if (value !== "none") {
            next.push({ property: "course_id", value });
        }

        commitFilters(next);
    };

    const handleSemesterChange = (value: string) => {
        const next = filter.filter((item) => !["semester", "page"].includes(item.property));

        if (value !== "none") {
            next.push({ property: "semester", value });
        }

        commitFilters(next);
    };

    useEffect(() => {
        if (!openCreate) {
            setEditSubject(undefined);
        }
    }, [openCreate]);

    return (
        <div className="m-4 bg-white shadow rounded-lg h-full overflow-hidden">
            {openCreate && selectedCourse && (
                <CreateSubjectModal
                    course={selectedCourse}
                    setOpen={setOpenCreate}
                    subject={editSubject}
                    editMode={editSubject !== undefined}
                />
            )}

            <div className="flex flex-wrap justify-between items-center gap-3 py-3 px-5 my-3">
                <div className="flex flex-wrap items-center gap-2">
                    <Input
                        startIcon={<Search size={18} />}
                        placeholder="Search subjects..."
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
                        </>
                    )}

                    <Select
                        value={filter.find((item) => item.property === "semester")?.value || undefined}
                        onValueChange={handleSemesterChange}
                    >
                        <SelectTrigger className="w-40 text-gray-500">
                            <SelectValue placeholder="Semester" />
                        </SelectTrigger>
                        <SelectContent>
                            {filter.find((item) => item.property === "semester")?.value ? (
                                <SelectItem value="none" className="text-red">
                                    Reset
                                </SelectItem>
                            ) : (
                                <SelectItem value="none" className="hidden">
                                    Semester
                                </SelectItem>
                            )}

                            <SelectItem value="1">1st Semester</SelectItem>
                            <SelectItem value="2">2nd Semester</SelectItem>
                            <SelectItem value="Summer">Summer</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <Button
                    onClick={() => {
                        if (!selectedCourse) {
                            return;
                        }

                        setOpenCreate(true);
                    }}
                    disabled={!selectedCourse}
                >
                    <Plus className="size-4" />
                    Add Subject
                </Button>
            </div>

            {/* {!isContextualView && (
                <div className="px-5 pb-4 text-sm text-gray-500">
                    {selectedCourse
                        ? `Showing subjects for ${selectedCourse.code} - ${selectedCourse.name}`
                        : "Select branch, department, and course to keep the subject list organized."}
                </div>
            )} */}

            {subjects.length > 0 ? (
                <SubjectTable
                    subjects={subjects}
                    columns={isContextualView ? contextualColumns : standaloneColumns}
                    selectedData={selectedData}
                    setSelectedData={setSelectedData}
                    setOpenCreateModal={setOpenCreate}
                    setEditSubject={setEditSubject}
                    showAcademicContext={!isContextualView}
                    course={selectedCourse}
                />
            ) : (
                <div className="px-5 py-10 text-center text-sm text-slate-500">
                    No subjects found yet.
                </div>
            )}

            {props.subjects.data.length > 0 && (
                <div className="flex w-full h-10 justify-between items-center px-5 mt-4">
                    <p className="text-sm">
                        Showing {props.subjects.from} to {props.subjects.to} out of{" "}
                        {props.subjects.total} entries
                    </p>
                    <TablePagination data={props.subjects} />
                </div>
            )}
        </div>
    );
}
