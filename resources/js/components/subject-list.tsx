import { Branch, Course, Department, Pagination, Subject } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { FileDown, FileUp, Plus, Search } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Import } from './import';

import { useModal } from '@/components/context/modal-context';
import { EmptyTableState } from './empty-table-state';
import SubjectTable from './subject-table';
import { TablePagination } from './table-pagination';
import { Button } from './ui/button';
import { Input } from './ui/input';
import UnifiedFilterAndSort from './UnifiedFilterAndSort';

type Filter = { property: string; value: string };

const columns = ['Subject Code', 'Subject Name', 'Course', 'Branch', 'Department', 'Units', 'Semester'];

export default function SubjectList() {
    const { props } = usePage<{
        subjects: Pagination<Subject[]>;
        selectedCourse?: Course | null;
        branches?: Branch[];
        departments?: Department[];
        courses?: Course[];
    }>();

    const params = new URLSearchParams(window.location.search);
    const initialFilters: Filter[] = Array.from(params.entries()).map(([property, value]) => ({ property, value }));

    const [subjects, setSubjects] = useState(props.subjects.data);
    const [searchInput, setSearchInput] = useState(initialFilters.find((item) => item.property === 'search')?.value ?? '');
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const [importOpen, setImportOpen] = useState(false);

    const [filter, setFilter] = useState<Filter[]>(initialFilters);
    const [rowsInput, setRowsInput] = useState(props.subjects.per_page.toString());
    const { createModal } = useModal();
    const branches = props.branches ?? [];
    const departments = props.departments ?? [];
    const courses = props.courses ?? [];
    const activeFilters = useMemo(() => {
        const params = new URLSearchParams(window.location.search);
        return Object.fromEntries(params.entries());
    }, [props.subjects]);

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
                name: 'Course',
                property: 'course_id',
                placeholder: 'Select department first',
                disabled: (params: Record<string, string>) => !params.branch_id || !params.department_id,
                options: (params: Record<string, string>) => {
                    const branchId = params.branch_id;
                    const deptId = params.department_id;
                    if (!branchId || !deptId) return [];
                    return (props.courses || [])
                        .filter((c) => String(c.branch_id) === branchId && String(c.department_id) === deptId)
                        .map((c) => ({ label: c.name, value: c.course_id.toString() }));
                },
            },
            {
                name: 'Semester',
                property: 'semester',
                options: [
                    { label: '1st Semester', value: '1' },
                    { label: '2nd Semester', value: '2' },
                    { label: 'Summer', value: 'Summer' },
                ],
            },
        ],
        [props.branches, props.departments, props.courses],
    );

    const sortOptions = useMemo(
        () => [
            { label: 'Date Created', value: 'created_at' },
            { label: 'Subject Name', value: 'name' },
            { label: 'Subject Code', value: 'code' },
            { label: 'Units', value: 'units' },
            { label: 'Semester', value: 'semester' },
        ],
        [],
    );

    const selectedCourse = useMemo(() => {
        if (props.selectedCourse) return props.selectedCourse;
        const cId = filter.find((item) => item.property === 'course_id')?.value;
        return courses.find((course) => String(course.course_id) === cId);
    }, [courses, props.selectedCourse, filter]);

    useEffect(() => {
        setSubjects(props.subjects.data);
    }, [props.subjects]);

    const applyFilters = useCallback((nextFilters: Filter[]) => {
        const query = nextFilters.reduce(
            (acc, curr) => {
                acc[curr.property] = curr.value;
                return acc;
            },
            {} as Record<string, string>,
        );

        router.get(route('subject.index'), query, {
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

    const handleExport = () => {
        const query = filter.reduce(
            (acc, curr) => {
                acc[curr.property] = curr.value;
                return acc;
            },
            {} as Record<string, string>,
        );

        window.location.href = route('subject.export', query);
    };

    const handleBranchChange = (value: string) => {
        const next = filter.filter((item) => !['branch_id', 'department_id', 'course_id', 'page'].includes(item.property));

        if (value !== 'none') {
            next.push({ property: 'branch_id', value });
        }

        commitFilters(next);
    };

    const handleDepartmentChange = (value: string) => {
        const next = filter.filter((item) => !['department_id', 'course_id', 'page'].includes(item.property));

        if (value !== 'none') {
            next.push({ property: 'department_id', value });
        }

        commitFilters(next);
    };

    const handleCourseChange = (value: string) => {
        const next = filter.filter((item) => !['course_id', 'page'].includes(item.property));

        if (value !== 'none') {
            next.push({ property: 'course_id', value });
        }

        commitFilters(next);
    };

    const handleSemesterChange = (value: string) => {
        const next = filter.filter((item) => !['semester', 'page'].includes(item.property));

        if (value !== 'none') {
            next.push({ property: 'semester', value });
        }

        commitFilters(next);
    };

    return (
        <div className="m-4 h-full overflow-hidden rounded-lg bg-white shadow dark:bg-neutral-900 dark:shadow-neutral-950/30">
            <div className="my-3 flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                <div className="flex flex-wrap items-center gap-2">
                    <Input
                        startIcon={<Search size={18} />}
                        placeholder="Search subjects..."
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
                        defaultValue={props.subjects.per_page}
                        onChange={(e) => setRowsInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                handleRowsInputChange();
                            }
                        }}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Button type="button" variant="outline" onClick={() => setImportOpen(true)}>
                        <FileUp className="size-4" /> Import
                    </Button>
                    <Button type="button" variant="outline" onClick={handleExport}>
                        <FileDown className="size-4" /> Export
                    </Button>
                    <Button asChild>
                        <Link href={selectedCourse ? route('subject.create', { course_id: selectedCourse.course_id }) : route('subject.create')}>
                            <Plus className="size-4" />
                            Add Subject
                        </Link>
                    </Button>
                </div>
            </div>

            <Import
                open={importOpen}
                setOpen={setImportOpen}
                entityLabel="Subjects"
                importAction={{ url: route('subject.import'), method: 'post' }}
            />

            {subjects.length > 0 ? (
                <SubjectTable
                    subjects={subjects}
                    columns={columns}
                    selectedData={selectedData}
                    setSelectedData={setSelectedData}
                    showAcademicContext={true}
                    course={selectedCourse}
                />
            ) : (
                <EmptyTableState message="No subjects found yet." className="mx-5" />
            )}

            {props.subjects.data.length > 0 && (
                <div className="mt-4 flex h-10 w-full items-center justify-between px-5">
                    <p className="text-sm">
                        Showing {props.subjects.from} to {props.subjects.to} out of {props.subjects.total} entries
                    </p>
                    <TablePagination data={props.subjects} />
                </div>
            )}
        </div>
    );
}
