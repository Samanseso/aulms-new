import CreateSchoolYearModal from '@/components/create-school-year-modal';
import SchoolYearTable from '@/components/school-year-table';
import SearchBar from '@/components/search-bar';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { index } from '@/routes/school-year';
import { BreadcrumbItem, Pagination, SchoolYear } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Plus, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TablePagination } from '@/components/table-pagination';
import { Input } from '@/components/ui/input';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'School Year',
        href: index().url,
    },
];

export default function SchoolYears() {
    const { props } = usePage<{ schoolYears: Pagination<SchoolYear[]> }>();
    const [schoolYears, setSchoolYears] = useState<SchoolYear[]>(props.schoolYears.data ?? []);
    const [openCreate, setOpenCreate] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editSchoolYear, setEditSchoolYear] = useState<SchoolYear | undefined>(undefined);

    useEffect(() => {
        setSchoolYears(props.schoolYears.data ?? []);
    }, [props.schoolYears]);

    useEffect(() => {
        if (!openCreate) {
            setEditSchoolYear(undefined);
            setIsEdit(false);
        }
    }, [openCreate]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="School Years" />

            {openCreate && (
                <CreateSchoolYearModal
                    schoolYear={editSchoolYear}
                    setOpen={setOpenCreate}
                    editMode={isEdit}
                />
            )}

            <div className="m-4 h-[100%] overflow-hidden rounded-lg bg-white shadow">
                <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-5 rounded-lg mt-3 mb-3">
                    <Input
                        startIcon={<Search size={18} />}
                        placeholder="Search school years..."
                        className="w-60"
                    />
                    <Button onClick={() => setOpenCreate(true)}>
                        <Plus />Add School Year
                    </Button>
                </div>

                <SchoolYearTable
                    schoolYears={schoolYears}
                    setOpenCreate={setOpenCreate}
                    setIsEdit={setIsEdit}
                    setEditSchoolYear={setEditSchoolYear}
                />

                <div className="flex w-full h-10 justify-between items-center px-5 mt-4">
                    <p className="text-sm text-gray-600">
                        {props.schoolYears.total > 0
                            ? `Showing ${props.schoolYears.from} to ${props.schoolYears.to} out of ${props.schoolYears.total} entries`
                            : 'No school year records available.'}
                    </p>

                    <TablePagination data={props.schoolYears} />
                </div>
            </div>
        </AppLayout>
    );
}
