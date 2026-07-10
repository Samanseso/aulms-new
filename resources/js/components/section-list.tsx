import { Branch, Course, Department, Instructor, Pagination, Section, Subject } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { FileDown, FileUp, Plus, Search } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Import } from './import';

import { useModal } from '@/components/context/modal-context';
import { EmptyTableState } from './empty-table-state';
import SectionTable from './section-table';
import { TablePagination } from './table-pagination';
import { Button } from './ui/button';
import { Input } from './ui/input';
import UnifiedFilterAndSort from './UnifiedFilterAndSort';

type Filter = { property: string; value: string };

const columns = ['Code', 'Instructor', 'Schedule', 'Meeting URL'];

export default function SectionList() {
    const { props } = usePage<{
        sections: Pagination<Section[]>;
        selectedCourse?: Course | null;
        selectedSubject?: Subject | null;
        branches?: Branch[];
        departments?: Department[];
        selectedInstructor?: Instructor | null;
        courses?: Course[];
        subjects?: Subject[];
    }>();

    const params = new URLSearchParams(window.location.search);
    const initialFilters: Filter[] = Array.from(params.entries()).map(([property, value]) => ({ property, value }));

    const [sections, setSections] = useState(props.sections.data);
    const [searchInput, setSearchInput] = useState(initialFilters.find((item) => item.property === 'search')?.value ?? '');
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const [importOpen, setImportOpen] = useState(false);
    const [filter, setFilter] = useState<Filter[]>(initialFilters);
    const [rowsInput, setRowsInput] = useState(props.sections.per_page.toString());
    const { createModal } = useModal();
    const branches = props.branches ?? [];
    const departments = props.departments ?? [];
    const courses = props.courses ?? [];
    const subjects = props.subjects ?? [];
    const activeFilters = useMemo(() => {
        const params = new URLSearchParams(window.location.search);
        return Object.fromEntries(params.entries());
    }, [props.sections]);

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
                name: 'Subject',
                property: 'subject_id',
                placeholder: 'Select course first',
                disabled: (params: Record<string, string>) => !params.course_id,
                options: (params: Record<string, string>) => {
                    const courseId = params.course_id;
                    if (!courseId) return [];
                    return (props.subjects || [])
                        .filter((s) => String(s.course_id) === courseId)
                        .map((s) => ({ label: s.name, value: s.subject_id.toString() }));
                },
            },
            {
                name: 'Instructor',
                property: 'instructor_id',
                type: 'async-search' as const,
                searchUrl: route('section.instructors.search'),
                initialLabel: props.selectedInstructor ? `${props.selectedInstructor.first_name} ${props.selectedInstructor.last_name}` : '',
            },
        ],
        [props.branches, props.departments, props.courses, props.subjects, props.selectedInstructor],
    );

    const sortOptions = useMemo(
        () => [
            { label: 'Date Created', value: 'created_at' },
            { label: 'Section Code', value: 'code' },
            { label: 'Meeting Start Time', value: 'meeting_starts_at' },
            { label: 'Meeting End Time', value: 'meeting_ends_at' },
        ],
        [],
    );

    const selectedCourse = useMemo(() => {
        if (props.selectedCourse) return props.selectedCourse;
        const cId = filter.find((item) => item.property === 'course_id')?.value;
        return courses.find((course) => String(course.course_id) === cId);
    }, [courses, props.selectedCourse, filter]);

    const selectedSubject = useMemo(() => {
        if (props.selectedSubject) return props.selectedSubject;
        const sId = filter.find((item) => item.property === 'subject_id')?.value;
        return subjects.find((subject) => String(subject.subject_id) === sId);
    }, [props.selectedSubject, filter, subjects]);

    useEffect(() => {
        setSections(props.sections.data);
    }, [props.sections]);

    const applyFilters = useCallback((nextFilters: Filter[]) => {
        const query = nextFilters.reduce(
            (acc, curr) => {
                acc[curr.property] = curr.value;
                return acc;
            },
            {} as Record<string, string>,
        );

        router.get(route('section.index'), query, {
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

        window.location.href = route('section.export', query);
    };

    const handleBranchChange = (value: string) => {
        const next = filter.filter((item) => !['branch_id', 'department_id', 'course_id', 'subject_id', 'page'].includes(item.property));

        if (value !== 'none') {
            next.push({ property: 'branch_id', value });
        }

        commitFilters(next);
    };

    const handleDepartmentChange = (value: string) => {
        const next = filter.filter((item) => !['department_id', 'course_id', 'subject_id', 'page'].includes(item.property));

        if (value !== 'none') {
            next.push({ property: 'department_id', value });
        }

        commitFilters(next);
    };

    const handleCourseChange = (value: string) => {
        const next = filter.filter((item) => !['course_id', 'subject_id', 'page'].includes(item.property));

        if (value !== 'none') {
            next.push({ property: 'course_id', value });
        }

        commitFilters(next);
    };

    const handleSubjectChange = (value: string) => {
        const next = filter.filter((item) => !['subject_id', 'page'].includes(item.property));

        if (value !== 'none') {
            next.push({ property: 'subject_id', value });
        }

        commitFilters(next);
    };

    const handleInstructorChange = (value: string) => {
        const next = filter.filter((item) => !['instructor_id', 'page'].includes(item.property));

        if (value !== 'none') {
            next.push({ property: 'instructor_id', value });
        }

        commitFilters(next);
    };

    return (
        <div className="m-4 h-full overflow-hidden rounded-lg bg-white shadow dark:bg-neutral-900 dark:shadow-neutral-950/30">
            <div className="my-3 flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                <div className="flex flex-wrap items-center gap-2">
                    <Input
                        startIcon={<Search size={18} />}
                        placeholder="Search sections..."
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
                        defaultValue={props.sections.per_page}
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
                        <Link
                            href={
                                selectedCourse && selectedSubject
                                    ? route('section.create', {
                                          course_id: selectedCourse.course_id,
                                          subject_id: selectedSubject.subject_id,
                                      })
                                    : route('section.create')
                            }
                        >
                            <Plus className="size-4" />
                            Add Section
                        </Link>
                    </Button>
                </div>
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
                    showAcademicContext={true}
                />
            ) : (
                <EmptyTableState message="No sections found yet." className="mx-5" />
            )}

            {props.sections.data.length > 0 && (
                <div className="mt-4 mb-5 flex h-10 w-full items-center justify-between px-5">
                    <p className="text-sm">
                        Showing {props.sections.from} to {props.sections.to} out of {props.sections.total} entries
                    </p>
                    <TablePagination data={props.sections} />
                </div>
            )}
            <Import
                open={importOpen}
                setOpen={setImportOpen}
                entityLabel="Sections"
                importAction={{ url: route('section.import'), method: 'post' }}
            />
        </div>
    );
}
