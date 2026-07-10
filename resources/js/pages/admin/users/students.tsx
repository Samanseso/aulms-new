import StudentList from '@/components/student-list';
import AppLayout from '@/layouts/app-layout';
import { index } from '@/routes/student';
import type { BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Management',
        href: '',
    },
    {
        title: 'Students',
        href: index().url,
    },
];

const Students = () => {
    const { props } = usePage<{ students: any }>();

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Students" />

            <StudentList />
        </AppLayout>
    );
};

export default Students;
