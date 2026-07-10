import { ActivityForm } from '@/components/instructor/activity-form';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Activity, Section } from '@/types';

interface InstructorActivityFormPageProps {
    section: Section;
    activity: Activity | null;
}

export default function InstructorActivityFormPage({ section, activity }: InstructorActivityFormPageProps) {
    const activitiesHref = `/instructor/classes/${section.section_id}/activity`;

    return (
        <InstructorClassroomLayout section={section} title="Activity" titleHref={activitiesHref} actionTitle={activity ? 'Edit' : 'Create'}>
            <ActivityForm section={section} activity={activity} />
        </InstructorClassroomLayout>
    );
}
