import { Branch, Course, Pagination, Student } from "@/types";
import { router, usePage } from "@inertiajs/react";
import { Button } from "./ui/button";
import { useCallback, useEffect, useState } from "react";
import { Plus, Search, Trash, X } from "lucide-react";
import { TablePagination } from "./table-pagination";
import { Input } from "./ui/input";
import { useModal } from "./context/modal-context";
import { StudentTable } from "./student-table";
import CreateStudentModal from "./create-student";

const columns = [
    "ID",
    "Name",
    "Student Number",
    "Year Level",
    "Branch",
    "Course",
    "Status",
];

export default function StudentList() {
    const { props } = usePage<{ students: Pagination<Student[]>; branches: Branch[]; courses: Course[] }>();

    const [students, setStudents] = useState<Student[]>(props.students.data);
    const [rowsInput, setRowsInput] = useState(props.students.per_page.toString());
    const [searchInput, setSearchInput] = useState("");
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const [openCreateModal, setOpenCreateModal] = useState(false);

    const { createModal } = useModal();

    useEffect(() => {
        setStudents(props.students.data);
    }, [props.students]);

    const applyFilters = useCallback((params: Record<string, string>) => {
        router.get(route("student.index"), params, {
            preserveState: true,
            preserveScroll: true,
        });
    }, []);

    const handleSearch = () => {
        applyFilters({ search: searchInput });
    };

    const handleRowsInputChange = () => {
        const n = parseInt(rowsInput);
        if (Number.isNaN(n) || n < 1 || n > 99) {
            createModal({
                status: "error",
                action: "get",
                title: "Invalid Rows",
                message: "Rows should be from 1 - 99 only",
            });
            return;
        }

        applyFilters({ rows: n.toString() });
    };

    return (
        <div className="m-4 bg-white shadow rounded-lg h-full overflow-hidden">
            {openCreateModal && <CreateStudentModal setOpen={setOpenCreateModal} branches={props.branches} courses={props.courses} />}
            {/* HEADER */}
            <div className="flex justify-between items-center py-3 px-5 my-3">

                <div className="flex items-center gap-2">
                    {selectedData.length > 0 ? (
                        <div className="flex pe-2 bg-gray-100 rounded-full items-center">

                            <Button
                                variant="ghost"
                                size="icon"
                                className="rounded-full"
                                onClick={() => setSelectedData([])}
                            >
                                <X size={18} />
                            </Button>

                            <p className="text-sm text-muted-foreground">
                                {selectedData.length} selected
                            </p>

                            <Button
                                variant="ghost"
                                className="text-red-500"
                            // onClick={() =>
                            //     confirmActionContentCreateModal({
                            //         url: bulk_delete(),
                            //         message: "Delete selected students?",
                            //         action: "Delete",
                            //         data: { user_ids: selectedData },
                            //     })
                            // }
                            >
                                <Trash /> Delete
                            </Button>
                        </div>
                    ) : (
                        <div className="flex gap-2">

                            {/* SEARCH */}
                            <Input
                                startIcon={<Search size={18} />}
                                placeholder="Search students..."
                                onChange={(e) => setSearchInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        handleSearch();
                                    }
                                }}
                                className="w-60"
                            />

                            {/* ROWS */}
                            <Input
                                prefix="Show"
                                suffix="rows"
                                type="number"
                                className="w-32"
                                defaultValue={props.students.per_page}
                                onChange={(e) => setRowsInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        handleRowsInputChange();
                                    }
                                }}
                            />
                        </div>
                    )}
                </div>

                {/* ADD BUTTON */}
                <Button onClick={() => setOpenCreateModal(true)}>
                    <Plus /> Add Student
                </Button>
            </div>

            {/* TABLE */}
            {students.length > 0 && (
                <StudentTable
                    students={students}
                    selectedData={selectedData}
                    setSelectedData={setSelectedData}
                    columns={columns}
                    branches={props.branches}
                    courses={props.courses}
                />
            )}

            {/* PAGINATION */}
            {props.students.data.length > 0 && (
                <div className="flex w-full h-10 justify-between items-center px-5 mt-4">
                    <p className="text-sm">
                        Showing {props.students.from} to {props.students.to} out of{" "}
                        {props.students.total} entries
                    </p>
                    <TablePagination data={props.students} />
                </div>
            )}
        </div>
    );
}
