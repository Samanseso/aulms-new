import { ResourceForm } from '@/components/instructor/resource-form';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { ClassResource, Section } from '@/types';
import { router } from '@inertiajs/react';

interface InstructorResourceFormPageProps {
    section: Section;
    resource: ClassResource | null;
}

export default function InstructorResourceFormPage({ section, resource }: InstructorResourceFormPageProps) {
    const resourcesHref = `/instructor/classes/${section.section_id}/resources`;

    return (
        <InstructorClassroomLayout section={section} title="Resources" titleHref={resourcesHref} actionTitle={resource ? 'Edit' : 'Create'}>
            <ResourceForm section={section} resource={resource} />
        </InstructorClassroomLayout>
    );
}
