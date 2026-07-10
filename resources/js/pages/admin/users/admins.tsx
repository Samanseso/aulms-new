import { index } from '@/actions/App/Http/Controllers/AdminController';
import AdminList from '@/components/admin-list';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Management',
        href: '',
    },
    {
        title: 'Administrators',
        href: index().url,
    },
];

const Administrators = () => {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Administrators" />

            <AdminList />
        </AppLayout>
    );
};

export default Administrators;
