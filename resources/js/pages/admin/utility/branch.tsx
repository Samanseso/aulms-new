import CreateBranchModal from '@/components/create-branch-modal';
import BranchTable from '@/components/branch-table';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { index } from '@/routes/branch';
import { Branch, BreadcrumbItem, Pagination } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Plus, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TablePagination } from '@/components/table-pagination';
import { Input } from '@/components/ui/input';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Branch',
        href: index().url,
    },
];

export default function Branches() {
    const { props } = usePage<{ branches: Pagination<Branch[]> }>();
    const [branches, setBranches] = useState<Branch[]>(props.branches.data ?? []);
    const [openCreate, setOpenCreate] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editBranch, setEditBranch] = useState<Branch | undefined>(undefined);

    useEffect(() => {
        setBranches(props.branches.data ?? []);
    }, [props.branches]);

    useEffect(() => {
        if (!openCreate) {
            setEditBranch(undefined);
            setIsEdit(false);
        }
    }, [openCreate]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Branches" />

            {openCreate && (
                <CreateBranchModal
                    branch={editBranch}
                    setOpen={setOpenCreate}
                    editMode={isEdit}
                />
            )}

            <div className="m-4 h-[100%] overflow-hidden rounded-lg bg-white shadow">
                <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-5 rounded-t-lg mt-3 mb-3">
                    <div className="flex gap-2">
                        <Input
                            startIcon={<Search size={18} />}
                            placeholder="Search students..."
                            className="w-60"
                        />
                    </div>
                    <Button onClick={() => setOpenCreate(true)}>
                        <Plus />Add Branch
                    </Button>
                </div>

                <BranchTable
                    branches={branches}
                    setOpenCreate={setOpenCreate}
                    setIsEdit={setIsEdit}
                    setEditBranch={setEditBranch}
                />

                <div className="flex w-full h-10 justify-between items-center px-5 mt-4">
                    <p className="text-sm text-gray-600">
                        {props.branches.total > 0
                            ? `Showing ${props.branches.from} to ${props.branches.to} out of ${props.branches.total} entries`
                            : 'No branch records available.'}
                    </p>

                    <TablePagination data={props.branches} />
                </div>
            </div>
        </AppLayout>
    );
}
