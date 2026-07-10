import SubjectList from '@/components/subject-list';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, Course } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const Subject = () => {
    const { props } = usePage<{ course?: Course | null }>();

    const breadcrumbs: BreadcrumbItem[] = props.course
        ? [
              {
                  title: 'Academic',
                  href: route('course.index'),
              },
              {
                  title: `${props.course.code} - ${props.course.branch?.name ?? ''}`.trim(),
                  href: '',
              },
          ]
        : [
              {
                  title: 'Academic',
                  href: route('course.index'),
              },
              {
                  title: 'Subjects',
                  href: route('subject.index'),
              },
          ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Subjects" />

            <SubjectList />
        </AppLayout>
    );
};

export default Subject;
