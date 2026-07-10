import { EmptyTableRow } from '@/components/empty-table-state';
import { TablePagination } from '@/components/table-pagination';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem, Pagination, User } from '@/types';
import { Head, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';

type AuditLog = {
    audit_log_id: number;
    action: string;
    auditable_type?: string | null;
    auditable_id?: number | null;
    ip_address?: string | null;
    payload?: Record<string, unknown> | null;
    created_at?: string | null;
    user?: User | null;
};

interface SystemLogsPageProps {
    logs: Pagination<AuditLog[]>;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Utilities', href: '' },
    { title: 'System Logs', href: '/utility/system-logs' },
];

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function SystemLogsPage({ logs }: SystemLogsPageProps) {
    const [search, setSearch] = useState('');

    function applySearch() {
        router.get('/utility/system-logs', { search }, { preserveState: true, preserveScroll: true });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="System Logs" />

            <div className="m-4 rounded-lg bg-white shadow">
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                    <div>
                        <h1 className="text-lg font-semibold text-slate-900">System Logs</h1>
                        <p className="text-sm text-slate-500">Tracked administrator and LMS actions.</p>
                    </div>
                    <Input
                        startIcon={<Search className="size-4" />}
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                applySearch();
                            }
                        }}
                        placeholder="Search logs..."
                        className="w-64"
                    />
                </div>

                <div className="h-full max-h-[calc(100vh-275px)] w-full table-fixed overflow-auto border-b [&::-webkit-scrollbar]:w-0">
                    <table className="w-full">
                        <thead>
                            <tr className="border-t">
                                <th className="py-2 ps-7 pe-4 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">Date</th>
                                <th className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">User</th>
                                <th className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">Action</th>
                                <th className="px-4 py-2 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">Target</th>
                                <th className="py-2 ps-4 pe-7 text-left text-xs font-semibold whitespace-nowrap text-gray-500 uppercase">IP</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.data.length === 0 ? (
                                <EmptyTableRow colSpan={5} message="No audit logs found." />
                            ) : (
                                logs.data.map((log, index) => (
                                    <tr
                                        key={log.audit_log_id}
                                        className={cn('border-t border-gray-300', index % 2 === 0 ? 'bg-stone-100' : '', 'hover:bg-blue-100')}
                                    >
                                        <td className="py-4 ps-7 pe-4 text-sm text-slate-500">{formatDate(log.created_at)}</td>
                                        <td className="px-4 py-4 text-sm">
                                            <p className="font-medium text-slate-800">{log.user?.name ?? 'System'}</p>
                                            <p className="text-xs text-slate-400">{log.user?.email}</p>
                                        </td>
                                        <td className="px-4 py-4 text-sm font-medium text-slate-800">{log.action}</td>
                                        <td className="px-4 py-4 text-sm text-slate-500">
                                            {log.auditable_type ? `${log.auditable_type} #${log.auditable_id ?? '-'}` : '-'}
                                        </td>
                                        <td className="py-4 ps-4 pe-7 text-sm text-slate-500">{log.ip_address ?? '-'}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {logs.data.length > 0 && (
                    <div className="flex items-center justify-between px-5 py-4">
                        <p className="text-sm text-slate-500">
                            Showing {logs.from} to {logs.to} out of {logs.total} entries
                        </p>
                        <TablePagination data={logs} />
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
