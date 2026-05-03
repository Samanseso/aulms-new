import { QuizList } from '@/components/instructor/quiz-list';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Quiz, Section } from '@/types';

interface InstructorQuizzesPageProps {
    section: Section;
    sections: Section[];
    quizzes: Quiz[];
    assessmentType: string;
    title: string;
}

export default function InstructorQuizzesPage({ section, sections, quizzes, assessmentType, title }: InstructorQuizzesPageProps) {
    const quizzesHref = `/instructor/classes/${section.section_id}/${assessmentType}`;

    return (
        <InstructorClassroomLayout section={section} title={title} titleHref={quizzesHref}>
            <QuizList section={section} sections={sections} quizzes={quizzes} assessmentType={assessmentType} title={title} />
        </InstructorClassroomLayout>
    );
}
