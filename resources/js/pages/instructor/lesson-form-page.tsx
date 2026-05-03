import { LessonForm } from '@/components/instructor/lesson-form';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Lesson, Section } from '@/types';
import { router } from '@inertiajs/react';

interface InstructorLessonFormPageProps {
    section: Section;
    lesson: Lesson | null;
}

export default function InstructorLessonFormPage({ section, lesson }: InstructorLessonFormPageProps) {
    const lessonsHref = `/instructor/classes/${section.section_id}/lessons`;

    return (
        <InstructorClassroomLayout section={section} title="Lessons" titleHref={lessonsHref} actionTitle={lesson ? 'Edit' : 'Create'}>
            <LessonForm section={section} lesson={lesson} />
        </InstructorClassroomLayout>
    );
}
