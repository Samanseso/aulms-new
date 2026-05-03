import { Head } from '@inertiajs/react'
import type { BreadcrumbItem } from '@/types'
import AppLayout from '@/layouts/app-layout';
import { index } from '@/actions/App/Http/Controllers/AdminController';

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


        </AppLayout>
    )
}

export default Administrators