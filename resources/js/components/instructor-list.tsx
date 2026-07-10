import { bulk_delete } from '@/routes/user';
import { Branch, Department, Instructor, Pagination } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { FileDown, FileUp, Plus, Search, Trash, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useConfirmAction } from './context/confirm-action-context';
import { useModal } from './context/modal-context';
import CreateInstructorModal from './create-instructor';
import { Import } from './import';
import { InstructorTable } from './instructor-table';
import { TablePagination } from './table-pagination';
import { Button } from './ui/button';
import { Input } from './ui/input';
import UnifiedFilterAndSort from './UnifiedFilterAndSort';

const columns = ['ID', 'Name', 'Email', 'Department', 'Status'];

export default function InstructorList() {
    const { props } = usePage<{
        instructors: Pagination<Instructor[]>;
        branches: Branch[];
        departments: Department[];
    }>();

    const [instructors, setInstructors] = useState<Instructor[]>(props.instructors.data);
    const [rowsInput, setRowsInput] = useState(props.instructors.per_page.toString());
    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const [openCreateModal, setOpenCreateModal] = useState(false);
    const [importOpen, setImportOpen] = useState(false);

    const { createModal } = useModal();
    const { confirmActionContentCreateModal } = useConfirmAction();

    const activeFilters = useMemo(() => {
        const params = new URLSearchParams(window.location.search);
        return Object.fromEntries(params.entries());
    }, [props.instructors]);

    const filters = useMemo(
        () => [
            {
                name: 'Branch',
                property: 'branch_id',
                options: (props.branches || []).map((b) => ({ label: b.name, value: b.branch_id.toString() })),
            },
            {
                name: 'Department',
                property: 'department_id',
                placeholder: 'Select branch first',
                disabled: (params: Record<string, string>) => !params.branch_id,
                options: (params: Record<string, string>) => {
                    const branchId = params.branch_id;
                    if (!branchId) return [];
                    return (props.departments || [])
                        .filter((d) => String(d.branch_id) === branchId)
                        .map((d) => ({ label: d.name, value: d.department_id.toString() }));
                },
            },
            {
                name: 'Status',
                property: 'status',
                options: [
                    { label: 'Active', value: 'active' },
                    { label: 'Inactive', value: 'inactive' },
                ],
            },
        ],
        [props.branches, props.departments],
    );

    const sortOptions = useMemo(
        () => [
            { label: 'Date Created', value: 'created_at' },
            { label: 'Last Name', value: 'last_name' },
            { label: 'First Name', value: 'first_name' },
            { label: 'Email', value: 'email' },
            { label: 'Status', value: 'status' },
        ],
        [],
    );

    useEffect(() => {
        setInstructors(props.instructors.data);
        const visibleUserIds = props.instructors.data.map((i) => i.user_id);
        setSelectedData((prev) => prev.filter((id) => visibleUserIds.includes(id)));
    }, [props.instructors]);

    const applyFilters = useCallback((params: Record<string, string>) => {
        router.get(route('instructor.index'), params, {
            preserveState: true,
            preserveScroll: true,
        });
    }, []);

    const handleSearch = () => {
        applyFilters({ search: searchInput });
    };

    const handleExport = () => {
        const params = new URLSearchParams(window.location.search);
        const query: Record<string, string> = {};
        const search = params.get('search');
        if (search) {
            query.search = search;
        }
        window.location.href = route('instructor.export', query);
    };

    const handleRowsInputChange = () => {
        const n = parseInt(rowsInput);
        if (Number.isNaN(n) || n < 1 || n > 99) {
            createModal({
                status: 'error',
                action: 'get',
                title: 'Invalid Rows',
                message: 'Rows should be from 1 - 99 only',
            });
            return;
        }

        applyFilters({ rows: n.toString() });
    };

    return (
        <div className="m-4 h-full overflow-hidden rounded-lg bg-white shadow dark:bg-neutral-900 dark:shadow-neutral-950/30">
            {openCreateModal && <CreateInstructorModal setOpen={setOpenCreateModal} />}

            {/* HEADER */}
            <div className="flex items-center justify-between px-5 py-6">
                <div className="flex items-center gap-2">
                    {selectedData.length > 0 ? (
                        <div className="flex items-center rounded-full bg-gray-100 pe-2">
                            {/* CLEAR */}
                            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setSelectedData([])}>
                                <X size={18} />
                            </Button>

                            <p className="text-muted-foreground text-sm">{selectedData.length} selected</p>

                            {/* DELETE */}
                            <Button
                                variant="ghost"
                                className="text-red-500"
                                onClick={() =>
                                    confirmActionContentCreateModal({
                                        url: bulk_delete(),
                                        message: 'Delete selected instructors?',
                                        action: 'Delete',
                                        data: { user_ids: selectedData },
                                        promptPassword: true,
                                    })
                                }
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
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleSearch();
                                    }
                                }}
                                className="w-60"
                            />

                            <UnifiedFilterAndSort filters={filters} sortOptions={sortOptions} activeFilters={activeFilters} onApply={applyFilters} />

                            {/* ROWS */}
                            <Input
                                prefix="Show"
                                suffix="rows"
                                type="number"
                                className="w-32"
                                defaultValue={props.instructors.per_page}
                                onChange={(e) => setRowsInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleRowsInputChange();
                                    }
                                }}
                            />
                        </div>
                    )}
                </div>

                {/* ADD BUTTON */}
                <div className="flex items-center gap-2">
                    <Button type="button" variant="outline" onClick={() => setImportOpen(true)}>
                        <FileUp className="size-4" /> Import
                    </Button>
                    <Button type="button" variant="outline" onClick={handleExport}>
                        <FileDown className="size-4" /> Export
                    </Button>
                    <Button onClick={() => setOpenCreateModal(true)}>
                        <Plus /> Add Instructor
                    </Button>
                </div>
            </div>

            {/* TABLE */}
            {instructors.length > 0 && (
                <InstructorTable instructors={instructors} selectedData={selectedData} setSelectedData={setSelectedData} columns={columns} />
            )}

            {/* PAGINATION */}
            {props.instructors.data.length > 0 && (
                <div className="mt-4 flex h-10 w-full items-center justify-between px-5">
                    <p className="text-sm">
                        Showing {props.instructors.from} to {props.instructors.to} out of {props.instructors.total} entries
                    </p>
                    <TablePagination data={props.instructors} />
                </div>
            )}
            <Import
                open={importOpen}
                setOpen={setImportOpen}
                entityLabel="Instructors"
                importAction={{ url: route('instructor.import'), method: 'post' }}
            />
        </div>
    );
}
