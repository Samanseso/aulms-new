import { useModal } from '@/components/context/modal-context';
import { EmptyTableState } from '@/components/empty-table-state';
import SchoolYearTable from '@/components/school-year-table';
import { TablePagination } from '@/components/table-pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { index } from '@/routes/school-year';
import { BreadcrumbItem, Pagination, SchoolYear } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Plus, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'School Year',
        href: index().url,
    },
];

type Filter = { property: string; value: string };

export default function SchoolYears() {
    const { props } = usePage<{ schoolYears: Pagination<SchoolYear[]> }>();
    const [schoolYears, setSchoolYears] = useState<SchoolYear[]>(props.schoolYears.data ?? []);

    const params = new URLSearchParams(window.location.search);
    const initialFilters: Filter[] = Array.from(params.entries()).map(([property, value]) => ({ property, value }));

    const [filter, setFilter] = useState<Filter[]>(initialFilters);
    const [searchInput, setSearchInput] = useState(initialFilters.find((item) => item.property === 'search')?.value ?? '');
    const [rowsInput, setRowsInput] = useState(props.schoolYears.per_page.toString());
    const { createModal } = useModal();

    useEffect(() => {
        setSchoolYears(props.schoolYears.data ?? []);
    }, [props.schoolYears]);

    const applyFilters = useCallback((nextFilters: Filter[]) => {
        const query = nextFilters.reduce(
            (acc, curr) => {
                acc[curr.property] = curr.value;
                return acc;
            },
            {} as Record<string, string>,
        );

        router.get(route('school-year.index'), query, {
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
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="School Years" />

            <div className="m-4 h-[100%] overflow-hidden rounded-lg bg-white shadow">
                <div className="mt-3 mb-3 flex flex-wrap items-center justify-between gap-3 rounded-t-lg px-5 py-3">
                    <div className="flex gap-2">
                        <Input
                            startIcon={<Search size={18} />}
                            placeholder="Search school years..."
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
                        <Input
                            prefix="Show"
                            suffix="rows"
                            type="number"
                            className="w-32"
                            defaultValue={props.schoolYears.per_page}
                            onChange={(e) => setRowsInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleRowsInputChange();
                                }
                            }}
                        />
                    </div>
                    <Button asChild>
                        <Link href={route('school-year.create')}>
                            <Plus />
                            Add School Year
                        </Link>
                    </Button>
                </div>

                {schoolYears.length > 0 ? (
                    <SchoolYearTable schoolYears={schoolYears} />
                ) : (
                    <EmptyTableState message="No school year records available." className="mx-5" />
                )}

                {props.schoolYears.data.length > 0 && (
                    <div className="mt-4 flex h-10 w-full items-center justify-between px-5">
                        <p className="text-sm text-gray-600">
                            Showing {props.schoolYears.from} to {props.schoolYears.to} out of {props.schoolYears.total} entries
                        </p>

                        <TablePagination data={props.schoolYears} />
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
