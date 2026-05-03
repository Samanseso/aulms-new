import CreateDepartmentModal from '@/components/create-department-modal';
import DepartmentTable from '@/components/department-table';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { index } from '@/routes/department';
import { Branch, BreadcrumbItem, Department, Pagination } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TablePagination } from '@/components/table-pagination';
import { Input } from '@/components/ui/input';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Department',
        href: index().url,
    },
];

export default function Departments() {
    const { props } = usePage<{ departments: Pagination<Department[]>; branches: Branch[] }>();
    const [departments, setDepartments] = useState<Department[]>(props.departments.data ?? []);
    const [openCreate, setOpenCreate] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editDepartment, setEditDepartment] = useState<Department | undefined>(undefined);

    useEffect(() => {
        setDepartments(props.departments.data ?? []);
    }, [props.departments]);

    useEffect(() => {
        if (!openCreate) {
            setEditDepartment(undefined);
            setIsEdit(false);
        }
    }, [openCreate]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Departments" />

            {openCreate && (
                <CreateDepartmentModal
                    branches={props.branches}
                    department={editDepartment}
                    setOpen={setOpenCreate}
                    editMode={isEdit}
                />
            )}

            <div className="m-4 h-[100%] overflow-hidden rounded-lg bg-white shadow">
                <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-5 rounded-t-lg mt-3 mb-3">
                    <div className="flex gap-2">
                        <Input placeholder='Search department' />
                    </div>
                    <Button onClick={() => setOpenCreate(true)}>
                        <Plus />Add Department
                    </Button>
                </div>

                <DepartmentTable
                    departments={departments}
                    setOpenCreate={setOpenCreate}
                    setIsEdit={setIsEdit}
                    setEditDepartment={setEditDepartment}
                />

                <div className="flex w-full h-10 justify-between items-center px-5 mt-4">
                    <p className="text-sm text-gray-600">
                        {props.departments.total > 0
                            ? `Showing ${props.departments.from} to ${props.departments.to} out of ${props.departments.total} entries`
                            : 'No department records available.'}
                    </p>

                    <TablePagination data={props.departments} />
                </div>
            </div>
        </AppLayout>
    );
}
