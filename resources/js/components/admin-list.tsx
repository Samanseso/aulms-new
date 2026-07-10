import { Pagination, User } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { Plus, Search, Trash, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminTable } from './admin-table';
import { useConfirmAction } from './context/confirm-action-context';
import { useModal } from './context/modal-context';
import { EmptyTableState } from './empty-table-state';
import { TablePagination } from './table-pagination';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import UnifiedFilterAndSort from './UnifiedFilterAndSort';

const columns = ['ID', 'Name', 'Email', 'Status'];

export default function AdminList() {
    const { props } = usePage<{ admins: Pagination<User[]> }>();

    const [admins, setAdmins] = useState<User[]>(props.admins.data);
    const [rowsInput, setRowsInput] = useState(props.admins.per_page.toString());
    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState<number[]>([]);
    const [editingAdmin, setEditingAdmin] = useState<User | null>(null);
    const [adminDialogOpen, setAdminDialogOpen] = useState(false);
    const [resetAdmin, setResetAdmin] = useState<User | null>(null);
    const [form, setForm] = useState({ name: '', email: '', status: 'active', password: '', password_confirmation: '' });
    const [passwordForm, setPasswordForm] = useState({ password: '', password_confirmation: '' });
    const { createModal } = useModal();

    const activeFilters = useMemo(() => {
        const params = new URLSearchParams(window.location.search);
        return Object.fromEntries(params.entries());
    }, [props.admins]);

    const filters = useMemo(
        () => [
            {
                name: 'Status',
                property: 'status',
                options: [
                    { label: 'Active', value: 'active' },
                    { label: 'Inactive', value: 'inactive' },
                ],
            },
        ],
        [],
    );

    const sortOptions = useMemo(
        () => [
            { label: 'Date Created', value: 'created_at' },
            { label: 'Name', value: 'name' },
            { label: 'Email', value: 'email' },
            { label: 'Status', value: 'status' },
        ],
        [],
    );

    useEffect(() => {
        setAdmins(props.admins.data);
    }, [props.admins]);

    const applyFilters = useCallback((params: Record<string, string>) => {
        router.get(route('admin.index'), params, {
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
                status: 'error',
                action: 'get',
                title: 'Invalid Rows',
                message: 'Rows should be from 1 - 99 only',
            });
            return;
        }

        applyFilters({ rows: n.toString() });
    };

    function openCreateDialog() {
        setEditingAdmin(null);
        setForm({ name: '', email: '', status: 'active', password: '', password_confirmation: '' });
        setAdminDialogOpen(true);
    }

    function openEditDialog(admin: User) {
        setEditingAdmin(admin);
        setForm({
            name: admin.name ?? '',
            email: admin.email ?? '',
            status: admin.status ?? 'active',
            password: '',
            password_confirmation: '',
        });
        setAdminDialogOpen(true);
    }

    function saveAdmin(event: React.FormEvent) {
        event.preventDefault();

        if (editingAdmin) {
            router.patch(
                `/user/admin/${editingAdmin.user_id}`,
                {
                    name: form.name,
                    email: form.email,
                    status: form.status,
                },
                {
                    preserveScroll: true,
                    onSuccess: () => setAdminDialogOpen(false),
                },
            );
            return;
        }

        router.post('/user/admin', form, {
            preserveScroll: true,
            onSuccess: () => setAdminDialogOpen(false),
        });
    }

    const { setConfirmActionContent } = useConfirmAction();

    function toggleStatus(admin: User) {
        const status = admin.status === 'active' ? 'inactive' : 'active';

        router.patch(`/user/admin/${admin.user_id}/status`, { status }, { preserveScroll: true });
    }

    function deleteAdmin(admin: User) {
        setConfirmActionContent({
            url: { url: `/user/admin/${admin.user_id}`, method: 'delete' },
            action: 'Delete',
            message: `Delete administrator ${admin.name}?`,
        });
    }

    function openResetPassword(admin: User) {
        setResetAdmin(admin);
        setPasswordForm({ password: '', password_confirmation: '' });
    }

    function resetPassword(event: React.FormEvent) {
        event.preventDefault();

        if (!resetAdmin) {
            return;
        }

        router.patch(`/user/admin/${resetAdmin.user_id}/password`, passwordForm, {
            preserveScroll: true,
            onSuccess: () => setResetAdmin(null),
        });
    }

    return (
        <div className="m-4 h-full overflow-hidden rounded-lg bg-card shadow dark:shadow-neutral-950/30">
            <div className="my-3 flex items-center justify-between px-5 py-3">
                <div className="flex w-full items-center justify-between">
                    {selectedData.length > 0 ? (
                        <div className="flex items-center rounded-full bg-gray-100 pe-2">
                            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setSelectedData([])}>
                                <X size={18} />
                            </Button>

                            <p className="text-muted-foreground text-sm">{selectedData.length} selected</p>

                            <Button variant="ghost" className="text-red-500">
                                <Trash /> Delete
                            </Button>
                        </div>
                    ) : (
                        <>
                            <div className="flex gap-2">
                                <Input
                                    startIcon={<Search size={18} />}
                                    placeholder="Search administrators..."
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
                                    onApply={applyFilters}
                                />

                                <Input
                                    prefix="Show"
                                    suffix="rows"
                                    type="number"
                                    className="w-32"
                                    defaultValue={props.admins.per_page}
                                    onChange={(e) => setRowsInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            handleRowsInputChange();
                                        }
                                    }}
                                />
                            </div>
                            <Button onClick={openCreateDialog}>
                                <Plus className="size-4" />
                                Add Administrator
                            </Button>{' '}
                        </>
                    )}
                </div>
            </div>

            {admins.length > 0 ? (
                <AdminTable
                    admins={admins}
                    selectedData={selectedData}
                    setSelectedData={setSelectedData}
                    columns={columns}
                    onEdit={openEditDialog}
                    onResetPassword={openResetPassword}
                    onToggleStatus={toggleStatus}
                    onDelete={deleteAdmin}
                />
            ) : (
                <EmptyTableState message="No administrators found." className="mx-5" />
            )}

            {props.admins.data.length > 0 && (
                <div className="mt-4 flex h-10 w-full items-center justify-between px-5">
                    <p className="text-sm">
                        Showing {props.admins.from} to {props.admins.to} out of {props.admins.total} entries
                    </p>
                    <TablePagination data={props.admins} />
                </div>
            )}

            <Dialog open={adminDialogOpen} onOpenChange={setAdminDialogOpen}>
                <DialogContent className="bg-card sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>{editingAdmin ? 'Edit Administrator' : 'Add Administrator'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={saveAdmin} className="space-y-4">
                        <Input
                            value={form.name}
                            onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))}
                            placeholder="Full name"
                            required
                        />
                        <Input
                            value={form.email}
                            onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))}
                            placeholder="Email"
                            type="email"
                            required
                        />
                        <Select value={form.status} onValueChange={(status) => setForm((current) => ({ ...current, status }))}>
                            <SelectTrigger>
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="inactive">Inactive</SelectItem>
                            </SelectContent>
                        </Select>
                        {!editingAdmin && (
                            <div className="grid gap-3 sm:grid-cols-2">
                                <Input
                                    value={form.password}
                                    onChange={(e) => setForm((current) => ({ ...current, password: e.target.value }))}
                                    placeholder="Password"
                                    type="password"
                                    required
                                />
                                <Input
                                    value={form.password_confirmation}
                                    onChange={(e) => setForm((current) => ({ ...current, password_confirmation: e.target.value }))}
                                    placeholder="Confirm password"
                                    type="password"
                                    required
                                />
                            </div>
                        )}
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setAdminDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button type="submit">{editingAdmin ? 'Save Changes' : 'Create Administrator'}</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={!!resetAdmin} onOpenChange={(open) => !open && setResetAdmin(null)}>
                <DialogContent className="bg-card sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Reset Password</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={resetPassword} className="space-y-4">
                        <p className="text-sm text-slate-500 dark:text-neutral-400">Set a new password for {resetAdmin?.name}.</p>
                        <Input
                            value={passwordForm.password}
                            onChange={(e) => setPasswordForm((current) => ({ ...current, password: e.target.value }))}
                            placeholder="New password"
                            type="password"
                            required
                        />
                        <Input
                            value={passwordForm.password_confirmation}
                            onChange={(e) => setPasswordForm((current) => ({ ...current, password_confirmation: e.target.value }))}
                            placeholder="Confirm password"
                            type="password"
                            required
                        />
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setResetAdmin(null)}>
                                Cancel
                            </Button>
                            <Button type="submit">Reset Password</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
