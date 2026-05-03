import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Section, Student } from '@/types';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';

interface ProgressPageProps {
    section: Section;
    students: Student[];
    counts: {
        lessons: number;
        activities: number;
        performanceTasks: number;
        quizzes: number;
    };
}

function studentName(student: Student) {
    return [student.last_name, student.first_name].filter(Boolean).join(', ');
}

function ProgressPill({ value, total, color }: { value: number; total: number; color: string }) {
    const safeTotal = Math.max(1, total);
    const percent = Math.min(100, Math.round((value / safeTotal) * 100));

    return (
        <div className="relative h-5 min-w-28 overflow-hidden rounded-full bg-slate-100">
            <div className={`absolute inset-y-0 left-0 rounded-full ${color}`} style={{ width: `${percent}%` }} />
            <div className="relative flex h-full items-center justify-center text-[11px] font-semibold text-slate-700">
                {value}/{total}
            </div>
        </div>
    );
}

export default function StudentProgressPage({ section, students, counts }: ProgressPageProps) {
    const href = `/instructor/classes/${section.section_id}/student-progress`;
    const [search, setSearch] = useState('');

    const filteredStudents = useMemo(() => {
        const query = search.toLowerCase().trim();

        if (!query) {
            return students;
        }

        return students.filter((student) => [studentName(student), student.student_number].join(' ').toLowerCase().includes(query));
    }, [search, students]);

    return (
        <InstructorClassroomLayout section={section} title="Student Progress" titleHref={href}>
            <div className="min-h-[640px] rounded-sm bg-white px-5 py-5 shadow-sm">
                <div className="mb-5">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search"
                            className="focus:border-blue focus:ring-blue/15 h-10 w-full rounded-full border border-slate-200 pl-9 pr-3 text-sm outline-none focus:ring-2"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-[900px] text-left text-sm">
                        <thead className="bg-white text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">#</th>
                                <th className="px-4 py-3">ID No.</th>
                                <th className="px-4 py-3">Students</th>
                                <th className="px-4 py-3">Tasks</th>
                                <th className="px-4 py-3">Quizzes</th>
                                <th className="px-4 py-3">Performance Tasks</th>
                                <th className="px-4 py-3">Quarterly Assessment</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-4 py-8 text-slate-500">
                                        Empty Record...
                                    </td>
                                </tr>
                            ) : (
                                filteredStudents.map((student, index) => (
                                    <tr key={student.student_id}>
                                        <td className="px-4 py-3">{index + 1}</td>
                                        <td className="px-4 py-3">{student.student_number}</td>
                                        <td className="px-4 py-3 font-medium uppercase text-slate-800">{studentName(student)}</td>
                                        <td className="px-4 py-3">
                                            <ProgressPill value={index % Math.max(1, counts.activities + 1)} total={counts.activities} color="bg-sky-300" />
                                        </td>
                                        <td className="px-4 py-3">
                                            <ProgressPill value={index % Math.max(1, counts.quizzes + 1)} total={counts.quizzes} color="bg-rose-400" />
                                        </td>
                                        <td className="px-4 py-3">
                                            <ProgressPill
                                                value={index % Math.max(1, counts.performanceTasks + 1)}
                                                total={counts.performanceTasks}
                                                color="bg-yellow-300"
                                            />
                                        </td>
                                        <td className="px-4 py-3">
                                            <ProgressPill value={0} total={0} color="bg-orange-300" />
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </InstructorClassroomLayout>
    );
}
