import CourseList from '@/components/course-list';
import AppLayout from '@/layouts/app-layout';
import { index } from '@/routes/course';
import type { BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Academic',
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
