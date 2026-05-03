import { Pagination, Instructor } from "@/types";
import { router, usePage } from "@inertiajs/react";
import { Button } from "./ui/button";
import { useCallback, useEffect, useState } from "react";
import { Plus, Search, Trash, X } from "lucide-react";
import { TablePagination } from "./table-pagination";
import { Input } from "./ui/input";
import { useModal } from "./context/modal-context";
import { InstructorTable } from "./instructor-table";
import CreateInstructorModal from "./create-instructor";
import { useConfirmAction } from "./context/confirm-action-context";

const columns = [
    "ID",
    "Name",
    "Email",
    "Department",
    "Status",
];

export default function InstructorList() {
    const { props } = usePage<{ instructors: Pagination<Instructor[]> }>();

    const [instructors, setInstructors] = useState<Instructor[]>(props.instructors.data);
    const [rowsInput, setRowsInput] = useState(props.instructors.per_page.toString());
    const [searchInput, setSearchInput] = useState("");
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const [openCreateModal, setOpenCreateModal] = useState(false);

    const { createModal } = useModal();

    useEffect(() => {
        setInstructors(props.instructors.data);
    }, [props.instructors]);

    const applyFilters = useCallback((params: Record<string, string>) => {
        router.get(route("instructor.index"), params, {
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

            {openCreateModal && (
                <CreateInstructorModal setOpen={setOpenCreateModal}/>
            )}

            {/* HEADER */}
            <div className="flex justify-between items-center py-6 px-5">

                <div className="flex items-center gap-2">
                    {selectedData.length > 0 ? (
                        <div className="flex pe-2 bg-gray-100 rounded-full items-center">

                            {/* CLEAR */}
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

                            {/* DELETE */}
                            <Button
                                variant="ghost"
                                className="text-red-500"
                            // onClick={() =>
                            //     confirmActionContentCreateModal({
                            //         url: route("instructors.bulk-delete"),
                            //         message: "Delete selected instructors?",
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
                                placeholder="Search instructors..."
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
                                defaultValue={props.instructors.per_page}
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
                    <Plus /> Add Instructor
                </Button>
            </div>

            {/* TABLE */}
            {instructors.length > 0 && (
                <InstructorTable
                    instructors={instructors}
                    selectedData={selectedData}
                    setSelectedData={setSelectedData}
                    columns={columns}
                />
            )}

            {/* PAGINATION */}
            {props.instructors.data.length > 0 && (
                <div className="flex w-full h-10 justify-between items-center px-5 mt-4">
                    <p className="text-sm">
                        Showing {props.instructors.from} to {props.instructors.to} out of{" "}
                        {props.instructors.total} entries
                    </p>
                    <TablePagination data={props.instructors} />
                </div>
            )}
        </div>
    );
}
