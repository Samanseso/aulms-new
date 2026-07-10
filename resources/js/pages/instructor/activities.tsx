import { ActivityList } from '@/components/instructor/activity-list';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Activity, Section } from '@/types';

interface InstructorActivitiesPageProps {
    section: Section;
    sections: Section[];
    activities: Activity[];
}

export default function InstructorActivitiesPage({ section, sections, activities }: InstructorActivitiesPageProps) {
    const activitiesHref = `/instructor/classes/${section.section_id}/activity`;

    return (
        <InstructorClassroomLayout section={section} title="Activity" titleHref={activitiesHref}>
            <ActivityList section={section} sections={sections} activities={activities} />
        </InstructorClassroomLayout>
    );
}
