import SectionList from '@/components/section-list';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, Course, Subject } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const Section = () => {
    const { props } = usePage<{ course?: Course | null; subject?: Subject | null }>();

    const breadcrumbs: BreadcrumbItem[] =
        props.course && props.subject
            ? [
                  {
                      title: 'Academic',
                      href: route('course.index'),
                  },
                  {
                      title: `${props.course.code} - ${props.course.branch?.name ?? ''}`.trim(),
                      href: route('course.show_subjects', { course_code: props.course.code }),
                  },
                  {
                      title: props.subject.name,
                      href: '',
                  },
              ]
            : [
                  {
                      title: 'Academic',
                      href: route('course.index'),
                  },
                  {
                      title: 'Sections',
                      href: route('section.index'),
                  },
              ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Sections" />

            <SectionList />
        </AppLayout>
    );
};

export default Section;
