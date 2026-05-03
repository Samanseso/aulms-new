import { ResourceList } from '@/components/instructor/resource-list';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { ClassResource, Section } from '@/types';

interface InstructorResourcesPageProps {
    section: Section;
    sections: Section[];
    resources: ClassResource[];
}

export default function InstructorResourcesPage({ section, sections, resources }: InstructorResourcesPageProps) {
    const resourcesHref = `/instructor/classes/${section.section_id}/resources`;

    return (
        <InstructorClassroomLayout section={section} title="Resources" titleHref={resourcesHref}>
            <ResourceList section={section} sections={sections} resources={resources} />
        </InstructorClassroomLayout>
    );
}
