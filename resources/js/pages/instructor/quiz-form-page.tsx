import { QuizForm } from '@/components/instructor/quiz-form';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Quiz, Section } from '@/types';
import { router } from '@inertiajs/react';

interface InstructorQuizFormPageProps {
    section: Section;
    quiz: Quiz | null;
    assessmentType: string;
    title: string;
}

export default function InstructorQuizFormPage({ section, quiz, assessmentType, title }: InstructorQuizFormPageProps) {
    const quizzesHref = `/instructor/classes/${section.section_id}/${assessmentType}`;

    return (
        <InstructorClassroomLayout section={section} title={title} titleHref={quizzesHref} actionTitle={quiz ? 'Edit' : 'Create'}>
            <QuizForm
                section={section}
                quiz={quiz}
                assessmentType={assessmentType}
                title={title}
            />
        </InstructorClassroomLayout>
    );
}
