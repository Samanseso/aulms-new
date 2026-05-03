import { PerformanceTaskList } from '@/components/instructor/performance-task-list';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { PerformanceTask, Section } from '@/types';

interface InstructorPerformanceTasksPageProps {
    section: Section;
    sections: Section[];
    performanceTasks: PerformanceTask[];
}

export default function InstructorPerformanceTasksPage({ section, sections, performanceTasks }: InstructorPerformanceTasksPageProps) {
    const performanceTasksHref = `/instructor/classes/${section.section_id}/performance-tasks`;

    return (
        <InstructorClassroomLayout section={section} title="Performance Tasks" titleHref={performanceTasksHref}>
            <PerformanceTaskList section={section} sections={sections} performanceTasks={performanceTasks} />
        </InstructorClassroomLayout>
    );
}
