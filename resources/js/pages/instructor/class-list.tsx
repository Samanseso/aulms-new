import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Section, Student } from '@/types';
import { Search, UserRound } from 'lucide-react';
import { useMemo, useState } from 'react';

interface ClassListPageProps {
    section: Section;
    students: Student[];
}

function studentName(student: Student) {
    return [student.last_name, student.first_name, student.middle_name].filter(Boolean).join(', ');
}

export default function ClassListPage({ section, students }: ClassListPageProps) {
    const href = `/instructor/classes/${section.section_id}/class-list`;
    const [search, setSearch] = useState('');

    const filteredStudents = useMemo(() => {
        const query = search.toLowerCase().trim();

        if (!query) {
            return students;
        }

        return students.filter((student) => {
            const haystack = [studentName(student), student.student_number, student.email, student.course?.code, section.course?.code]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();

            return haystack.includes(query);
        });
    }, [search, section.course?.code, students]);

    return (
        <InstructorClassroomLayout section={section} title="Class List" titleHref={href}>
            <div className="min-h-[640px] rounded-sm bg-white px-5 py-5 shadow-sm">
                <div className="mb-5 flex">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search"
                            className="focus:border-blue focus:ring-blue/15 h-10 w-64 rounded-full border border-slate-200 pl-9 pr-3 text-sm outline-none focus:ring-2"
                        />
                    </div>
                </div>

                <div className="rounded-lg bg-white shadow-sm overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3 text-left">#</th>
                                <th className="px-4 py-3 text-left">ID</th>
                                <th className="px-4 py-3 text-left">Student</th>
                                <th className="px-4 py-3 text-left">Course</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-4 py-10 text-center text-slate-400">
                                        No students found.
                                    </td>
                                </tr>
                            ) : (
                                filteredStudents.map((student, index) => (
                                    <tr key={student.student_id} className="hover:bg-slate-50">
                                        {/* INDEX */}
                                        <td className="px-4 py-3 text-slate-400">
                                            {index + 1}
                                        </td>

                                        {/* ID */}
                                        <td className="px-4 py-3 text-slate-700">
                                            {student.student_number}
                                        </td>

                                        {/* STUDENT */}
                                        <td className="px-4 py-3">
                                            <div className="min-w-0">
                                                <p className="truncate font-medium uppercase text-slate-800">
                                                    {studentName(student)}
                                                </p>
                                                <p className="text-xs text-slate-400">
                                                    {student.student_number}
                                                </p>
                                            </div>
                                        </td>


                                        {/* COURSE */}
                                        <td className="px-4 py-3 text-slate-600">
                                            {student.course?.code ?? section.course?.code ?? 'BSIT'} {student.year_level}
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
