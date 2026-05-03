import { ForumForm } from '@/components/instructor/forum-form';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { ForumTopic, Section } from '@/types';
import { router } from '@inertiajs/react';

interface InstructorForumFormPageProps {
    section: Section;
    forumTopic: ForumTopic | null;
}

export default function InstructorForumFormPage({ section, forumTopic }: InstructorForumFormPageProps) {
    const forumHref = `/instructor/classes/${section.section_id}/forum`;

    return (
        <InstructorClassroomLayout section={section} title="Forum" titleHref={forumHref} actionTitle={forumTopic ? 'Edit' : 'Create'}>
            <ForumForm section={section} forumTopic={forumTopic} />
        </InstructorClassroomLayout>
    );
}
