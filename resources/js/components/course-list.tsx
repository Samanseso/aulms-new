import { Pagination, Course, Branch, Department } from "@/types";
import { router, usePage } from "@inertiajs/react";
import { Button } from "./ui/button";
import { useCallback, useEffect, useState } from "react";
import { Plus, Search, Trash, X } from "lucide-react";
import { TablePagination } from "./table-pagination";
import { Input } from "./ui/input";
import { CourseTable } from "./course-table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import CreateCourseModal from "./create-course-modal";

type Filter = { property: string; value: string };

const columns = [
    "Course Code",
    "Course Name",
    "Branch",
    "Department",
];

export default function CourseList() {
    const { props } = usePage<{
        courses: Pagination<(Course & { sections_count: number })[]>;
        branches: Branch[];
        departments: Department[];
    }>();

    const [openCreate, setOpenCreate] = useState(false);
    const [editCourse, setEditCourse] = useState<Course | undefined>(undefined);

    const [courses, setCourses] = useState(props.courses.data);
    const [searchInput, setSearchInput] = useState("");
    const [selectedData, setSelectedData] = useState<number[]>([]);

    const params = new URLSearchParams(window.location.search);
    const initialFilters: Filter[] = Array.from(params.entries()).map(
        ([property, value]) => ({ property, value })
    );

    const [filter, setFilter] = useState<Filter[]>(initialFilters);


    useEffect(() => {
        if (!openCreate) {
            setEditCourse(undefined);
        }
    }, [openCreate])

    useEffect(() => {
        setCourses(props.courses.data);
    }, [props.courses]);

    const applyFilters = useCallback((nextFilters: Filter[]) => {
        const params = nextFilters.reduce((acc, curr) => {
            acc[curr.property] = curr.value;
            return acc;
        }, {} as Record<string, string>);

        router.get(route("course.index"), params, {
            preserveState: true,
            preserveScroll: true,
        });
    }, []);

    const setOrRemoveParameter = (property: string, value?: string) => {
        const next =
            value === undefined || value === "none"
                ? filter.filter((item) => item.property !== property)
                : [
                    ...filter.filter((item) => item.property !== property),
                    { property, value },
                ];

        const pageRemoved = next.filter((item) => item.property !== "page");

        setFilter(next);
        applyFilters(pageRemoved);
    };

    const handleSearch = () => {
        setOrRemoveParameter("search", searchInput || undefined);
    };

    const handleBranchChange = (value: string) => {
        setOrRemoveParameter("branch", value);
    };

    const handleDepartmentChange = (value: string) => {
        setOrRemoveParameter("department", value);
    };

    return (
        <div className="m-4 bg-white shadow rounded-lg h-full overflow-hidden">

            {openCreate &&
                <CreateCourseModal
                    branches={props.branches}
                    departments={props.departments}
                    setOpen={setOpenCreate}
                    course={editCourse ?? undefined}
                    editMode={editCourse != undefined}
                />
            }

            {/* HEADER */}
            <div className="flex justify-between items-center py-3 px-5 my-3">

                <div className="flex items-center gap-2">

                    {/* SEARCH */}
                    <Input
                        startIcon={<Search size={18} />}
                        placeholder="Search courses..."
                        onChange={(e) => setSearchInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                handleSearch();
                            }
                        }}
                        className="w-60"
                    />

                    {/* BRANCH */}
                    <Select
                        defaultValue={
                            filter.find((i) => i.property === "branch")?.value ||
                            ""
                        }
                        onValueChange={handleBranchChange}
                    >
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="Branch" />
                        </SelectTrigger>
                        <SelectContent>
                            {filter.find((i) => i.property === "branch")?.value ? (
                                <SelectItem value="none" className="text-red">
                                    Reset
                                </SelectItem>
                            ) : (
                                <SelectItem value="none" className="hidden">
                                    Branch
                                </SelectItem>
                            )}

                            {props.branches.map((b) => (
                                <SelectItem
                                    key={b.branch_id}
                                    value={b.branch_id.toString()}
                                >
                                    {b.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {/* DEPARTMENT */}
                    <Select
                        defaultValue={
                            filter.find((i) => i.property === "department")?.value ||
                            ""
                        }
                        onValueChange={handleDepartmentChange}
                    >
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="Department" />
                        </SelectTrigger>
                        <SelectContent>
                            {filter.find((i) => i.property === "department")?.value ? (
                                <SelectItem value="none" className="text-red">
                                    Reset
                                </SelectItem>
                            ) : (
                                <SelectItem value="none" className="hidden">
                                    Department
                                </SelectItem>
                            )}

                            {props.departments.map((d) => (
                                <SelectItem
                                    key={d.department_id}
                                    value={d.department_id.toString()}
                                >
                                    {d.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* ADD BUTTON */}
                <Button onClick={() => setOpenCreate(true)}>
                    <Plus className="size-4" />
                    Add Course
                </Button>
            </div>

            {/* TABLE */}
            {courses.length > 0 ? (
                <CourseTable
                    courses={courses}
                    columns={columns}
                    selectedData={selectedData}
                    setSelectedData={setSelectedData}
                    setOpenCreateModal={setOpenCreate}
                    setEditCourse={setEditCourse}
                />
            ) : (
                <div className="px-5 py-10 text-center text-sm text-slate-500">
                    No courses found yet.
                </div>
            )}

            {/* PAGINATION */}
            {props.courses.data.length > 0 && (
                <div className="flex w-full h-10 justify-between items-center px-5 mt-4">
                    <p className="text-sm">
                        Showing {props.courses.from} to {props.courses.to} out of{" "}
                        {props.courses.total} entries
                    </p>
                    <TablePagination data={props.courses} />
                </div>
            )}
        </div>
    );
}