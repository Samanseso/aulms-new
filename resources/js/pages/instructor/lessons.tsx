import { LessonList } from '@/components/instructor/lesson-list';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Lesson, Section } from '@/types';

interface InstructorLessonsPageProps {
    section: Section;
    sections: Section[];
    lessons: Lesson[];
}

export default function InstructorLessonsPage({ section, sections, lessons }: InstructorLessonsPageProps) {
    return (
        <InstructorClassroomLayout section={section} title="Lessons">
            <LessonList section={section} sections={sections} lessons={lessons} />
        </InstructorClassroomLayout>
    );
}
