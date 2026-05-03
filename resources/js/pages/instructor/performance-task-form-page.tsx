import { PerformanceTaskForm } from '@/components/instructor/performance-task-form';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { PerformanceTask, Rubric, Section } from '@/types';
import { router } from '@inertiajs/react';

interface InstructorPerformanceTaskFormPageProps {
    section: Section;
    performanceTask: PerformanceTask | null;
    rubrics: Rubric[];
}

export default function InstructorPerformanceTaskFormPage({ section, performanceTask, rubrics }: InstructorPerformanceTaskFormPageProps) {
    const performanceTasksHref = `/instructor/classes/${section.section_id}/performance-tasks`;

    return (
        <InstructorClassroomLayout
            section={section}
            title="Performance Tasks"
            titleHref={performanceTasksHref}
            actionTitle={performanceTask ? 'Edit' : 'Create'}
        >
            <PerformanceTaskForm
                section={section}
                rubrics={rubrics}
                performanceTask={performanceTask}
            />
        </InstructorClassroomLayout>
    );
}
