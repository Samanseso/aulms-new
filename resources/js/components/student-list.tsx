import { bulk_delete } from '@/routes/user';
import { Branch, Course, Pagination, PaginationLink, Student } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { FileDown, FileUp, Plus, Search, Trash, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useConfirmAction } from './context/confirm-action-context';
import { useModal } from './context/modal-context';
import { EmptyTableState } from './empty-table-state';
import { Import } from './import';
import { StudentTable } from './student-table';
import { TablePagination } from './table-pagination';
import { Button } from './ui/button';
import { Input } from './ui/input';
import UnifiedFilterAndSort from './UnifiedFilterAndSort';

const columns = [
    // "ID",
    'Student #',
    'Name',
    'Year Level',
    'Branch',
    'Course',
    'Status',
];

function updatePaginationMetadata<T>(prev: Pagination<T>, newTotal: number): Pagination<T> {
    const perPage = prev.per_page;
    const lastPage = Math.ceil(newTotal / perPage) || 1;
    const currentPage = prev.current_page;
    const path = prev.path;

    const getPageUrl = (page: number) => {
        const params = new URLSearchParams(window.location.search);
        params.set('page', page.toString());
        return `${path}?${params.toString()}`;
    };

    const links: PaginationLink[] = [];

    links.push({
        url: currentPage > 1 ? getPageUrl(currentPage - 1) : (null as any),
        label: '&laquo; Previous',
        active: false,
    });

    for (let p = 1; p <= lastPage; p++) {
        links.push({
            url: getPageUrl(p),
            label: p.toString(),
            active: p === currentPage,
        });
    }

    links.push({
        url: currentPage < lastPage ? getPageUrl(currentPage + 1) : (null as any),
        label: 'Next &raquo;',
        active: false,
    });

    return {
        ...prev,
        total: newTotal,
        last_page: lastPage,
        last_page_url: getPageUrl(lastPage),
        next_page_url: currentPage < lastPage ? getPageUrl(currentPage + 1) : null,
        prev_page_url: currentPage > 1 ? getPageUrl(currentPage - 1) : null,
        links,
    };
}

export default function StudentList() {
    const { props } = usePage<{ students: Pagination<Student[]>; branches: Branch[]; courses: Course[] }>();
    const { auth } = usePage<{ auth: { user: { user_id: number } } }>().props;
    const userId = auth?.user?.user_id;

    const [pagination, setPagination] = useState<Pagination<Student[]>>(props.students);
    const students = pagination.data;
    const [rowsInput, setRowsInput] = useState(props.students.per_page.toString());
    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const [importOpen, setImportOpen] = useState(false);

    const activeFilters = useMemo(() => {
        const params = new URLSearchParams(window.location.search);
        return Object.fromEntries(params.entries());
    }, [props.students]);

    const filters = useMemo(
        () => [
            {
                name: 'Branch',
                property: 'branch_id',
                options: props.branches.map((b) => ({ label: b.name, value: b.branch_id.toString() })),
            },
            {
                name: 'Course',
                property: 'course_id',
                placeholder: 'Select branch first',
                disabled: (params: Record<string, string>) => !params.branch_id,
                options: (params: Record<string, string>) => {
                    const branchId = params.branch_id;
                    if (!branchId) return [];
                    return props.courses
                        .filter((c) => String(c.branch_id) === branchId)
                        .map((c) => ({ label: c.name, value: c.course_id.toString() }));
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
        [props.branches, props.courses],
    );

    const sortOptions = useMemo(
        () => [
            { label: 'Date Created', value: 'created_at' },
            { label: 'Last Name', value: 'last_name' },
            { label: 'First Name', value: 'first_name' },
            { label: 'Student Number', value: 'student_number' },
            { label: 'Email', value: 'email' },
            { label: 'Status', value: 'status' },
        ],
        [],
    );

    const { createModal } = useModal();
    const { confirmActionContentCreateModal } = useConfirmAction();

    useEffect(() => {
        setPagination(props.students);
        const visibleUserIds = props.students.data.map((s) => s.user_id);
        setSelectedData((prev) => prev.filter((id) => visibleUserIds.includes(id)));
    }, [props.students]);

    useEffect(() => {
        const handleRowSucceeded = (event: Event) => {
            const detail = (event as CustomEvent<{ type: string; data: any }>).detail;
            if (detail && detail.type === 'student' && detail.data) {
                setPagination((prev) => {
                    const student = detail.data;
                    // Check if already exists to avoid duplicates
                    if (prev.data.some((s) => s.student_id === student.student_id)) {
                        return prev;
                    }

                    const updatedData = [student, ...prev.data];
                    const perPage = prev.per_page;
                    if (updatedData.length > perPage) {
                        updatedData.pop();
                    }

                    const newTotal = prev.total + 1;
                    const from = prev.from || 1;
                    const newTo = from + updatedData.length - 1;

                    const updatedPagination = updatePaginationMetadata(prev, newTotal);

                    return {
                        ...updatedPagination,
                        data: updatedData,
                        from,
                        to: newTo,
                    };
                });
            }
        };

        window.addEventListener('import:row-succeeded', handleRowSucceeded);
        return () => {
            window.removeEventListener('import:row-succeeded', handleRowSucceeded);
        };
    }, []);

    const applyFilters = useCallback((params: Record<string, string>) => {
        router.get(route('student.index'), params, {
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
        window.location.href = route('student.export', query);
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

    // Removed old synchronous handleImport

    return (
        <div className="m-4 h-full overflow-hidden rounded-lg bg-white shadow dark:bg-neutral-900 dark:shadow-neutral-950/30">
            {/* HEADER */}
            <div className="my-3 flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-2">
                    {selectedData.length > 0 ? (
                        <div className="flex items-center rounded-full bg-gray-100 pe-2 dark:bg-neutral-800">
                            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setSelectedData([])}>
                                <X size={18} />
                            </Button>

                            <p className="text-muted-foreground text-sm">{selectedData.length} selected</p>

                            <Button
                                variant="ghost"
                                className="text-red-500"
                                onClick={() =>
                                    confirmActionContentCreateModal({
                                        url: bulk_delete(),
                                        message: 'Delete selected students?',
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
                                placeholder="Search students..."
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
                                defaultValue={pagination.per_page}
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
                    <Button asChild>
                        <Link href={route('student.create')}>
                            <Plus /> Add Student
                        </Link>
                    </Button>
                </div>
            </div>

            <Import
                open={importOpen}
                setOpen={setImportOpen}
                entityLabel="Students"
                importAction={{ url: route('student.import'), method: 'post' }}
            />

            {/* TABLE */}
            {students.length > 0 && (
                <StudentTable students={students} selectedData={selectedData} setSelectedData={setSelectedData} columns={columns} />
            )}

            {students.length === 0 && <EmptyTableState message="No students found yet." className="mx-5" />}

            {/* PAGINATION */}
            {pagination.data.length > 0 && (
                <div className="mt-4 flex h-10 w-full items-center justify-between px-5">
                    <p className="text-sm">
                        Showing {pagination.from} to {pagination.to} out of {pagination.total} entries
                    </p>
                    <TablePagination data={pagination} />
                </div>
            )}
        </div>
    );
}
