import { useModal } from '@/components/context/modal-context';
import { Branch, Course, Department, Pagination } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { FileUp, Plus, Search } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CourseTable } from './course-table';
import { EmptyTableState } from './empty-table-state';
import { Import } from './import';
import { TablePagination } from './table-pagination';
import { Button } from './ui/button';
import { Input } from './ui/input';
import UnifiedFilterAndSort from './UnifiedFilterAndSort';

type Filter = { property: string; value: string };

const columns = ['Course Code', 'Course Name', 'Branch', 'Department'];

export default function CourseList() {
    const { props } = usePage<{
        courses: Pagination<(Course & { sections_count: number })[]>;
        branches: Branch[];
        departments: Department[];
    }>();

    const [courses, setCourses] = useState(props.courses.data);
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const [importOpen, setImportOpen] = useState(false);

    const params = new URLSearchParams(window.location.search);
    const initialFilters: Filter[] = Array.from(params.entries()).map(([property, value]) => ({ property, value }));

    const [filter, setFilter] = useState<Filter[]>(initialFilters);
    const [searchInput, setSearchInput] = useState(initialFilters.find((item) => item.property === 'search')?.value ?? '');
    const [rowsInput, setRowsInput] = useState(props.courses.per_page.toString());
    const { createModal } = useModal();

    const activeFilters = useMemo(() => {
        const params = new URLSearchParams(window.location.search);
        return Object.fromEntries(params.entries());
    }, [props.courses]);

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
        ],
        [props.branches, props.departments],
    );

    const sortOptions = useMemo(
        () => [
            { label: 'Date Created', value: 'created_at' },
            { label: 'Course Name', value: 'name' },
            { label: 'Course Code', value: 'code' },
        ],
        [],
    );

    useEffect(() => {
        setCourses(props.courses.data);
    }, [props.courses]);

    const applyFilters = useCallback((nextFilters: Filter[]) => {
        const query = nextFilters.reduce(
            (acc, curr) => {
                acc[curr.property] = curr.value;
                return acc;
            },
            {} as Record<string, string>,
        );

        router.get(route('course.index'), query, {
            preserveState: true,
            preserveScroll: true,
        });
    }, []);

    const commitFilters = (nextFilters: Filter[]) => {
        const pageRemoved = nextFilters.filter((item) => item.property !== 'page');

        setFilter(pageRemoved);
        applyFilters(pageRemoved);
    };

    const handleSearch = () => {
        const next =
            searchInput.trim() === ''
                ? filter.filter((item) => item.property !== 'search' && item.property !== 'page')
                : [
                      ...filter.filter((item) => item.property !== 'search' && item.property !== 'page'),
                      { property: 'search', value: searchInput.trim() },
                  ];

        commitFilters(next);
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

        const next = [...filter.filter((item) => item.property !== 'rows' && item.property !== 'page'), { property: 'rows', value: n.toString() }];
        commitFilters(next);
    };

    return (
        <div className="m-4 h-full overflow-hidden rounded-lg bg-white shadow dark:bg-neutral-900 dark:shadow-neutral-950/30">
            {/* HEADER */}
            <div className="my-3 flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-2">
                    {/* SEARCH */}
                    <Input
                        startIcon={<Search size={18} />}
                        placeholder="Search courses..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                handleSearch();
                            }
                        }}
                        className="w-60"
                    />

                    <UnifiedFilterAndSort
                        filters={filters}
                        sortOptions={sortOptions}
                        activeFilters={activeFilters}
                        onApply={(params) => {
                            const next = Object.entries(params).map(([property, value]) => ({ property, value }));
                            setFilter(next);
                            applyFilters(next);
                        }}
                    />

                    {/* ROWS */}
                    <Input
                        prefix="Show"
                        suffix="rows"
                        type="number"
                        className="w-32"
                        defaultValue={props.courses.per_page}
                        onChange={(e) => setRowsInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                handleRowsInputChange();
                            }
                        }}
                    />
                </div>

                {/* ADD BUTTON */}
                <div className="flex items-center gap-2">
                    <Button type="button" variant="outline" onClick={() => setImportOpen(true)}>
                        <FileUp className="size-4" /> Import
                    </Button>
                    <Button asChild>
                        <Link href={route('course.create')}>
                            <Plus className="size-4" />
                            Add Course
                        </Link>
                    </Button>
                </div>
            </div>

            <Import open={importOpen} setOpen={setImportOpen} entityLabel="Courses" importAction={{ url: route('course.import'), method: 'post' }} />

            {/* TABLE */}
            {courses.length > 0 ? (
                <CourseTable courses={courses} columns={columns} selectedData={selectedData} setSelectedData={setSelectedData} />
            ) : (
                <EmptyTableState message="No courses found yet." className="mx-5" />
            )}

            {/* PAGINATION */}
            {props.courses.data.length > 0 && (
                <div className="mt-4 flex h-10 w-full items-center justify-between px-5">
                    <p className="text-sm">
                        Showing {props.courses.from} to {props.courses.to} out of {props.courses.total} entries
                    </p>
                    <TablePagination data={props.courses} />
                </div>
            )}
        </div>
    );
}
