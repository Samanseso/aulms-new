import { Head } from '@inertiajs/react'
import type { BreadcrumbItem } from '@/types'
import AppLayout from '@/layouts/app-layout';
import { index } from '@/routes/instructor';
import InstructorList from '@/components/instructor-list';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Management',
        href: '',
    },
    {
        title: 'Instructors',
        href: index().url,
    },

];


const Instructors = () => {
    
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Instructors" />

            <InstructorList />


        </AppLayout>
    )
}

export default Instructors