import { Head, usePage } from '@inertiajs/react';
import type { BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { index } from '@/routes/course';
import CourseList from '@/components/course-list';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Academic Management',
        href: '',
    },
    {
        title: 'Courses',
        href: index().url,
    },
];

const Courses = () => {
    const { props } = usePage<{ courses: any }>();

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Courses" />

            <CourseList />
        </AppLayout>
    );
};

export default Courses;