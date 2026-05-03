import { Button } from '@/components/ui/button';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Activity, PerformanceTask, Quiz, Section, Student } from '@/types';
import { Filter, LockKeyhole } from 'lucide-react';
import { useState } from 'react';

interface ClassRecordPageProps {
    section: Section;
    students: Student[];
    activities: Activity[];
    performanceTasks: PerformanceTask[];
    quizzes: Quiz[];
}

function studentName(student: Student) {
    return [student.last_name, student.first_name, student.middle_name].filter(Boolean).join(', ');
}

function scoreMax(item: Activity | Quiz | PerformanceTask | null) {
    if (!item) {
        return '';
    }

    if ('total_points' in item) {
        return item.total_points ?? '';
    }

    return item.max_points ?? '';
}

export default function ClassRecordPage({ section, students, activities, performanceTasks, quizzes }: ClassRecordPageProps) {
    const href = `/instructor/classes/${section.section_id}/class-record`;
    const [unlocked, setUnlocked] = useState(false);
    const [password, setPassword] = useState('');
    const scoreColumns = [...activities, ...quizzes, ...performanceTasks].slice(0, 10);

    return (
        <InstructorClassroomLayout section={section} title="Class Record" titleHref={href}>
            {!unlocked ? (
                <div className="relative min-h-[640px] rounded-sm bg-[#eaf5f2] p-8 shadow-sm">
                    <div className="rounded-sm bg-white p-5 shadow-sm">
                        <div className="border-l-4 border-blue px-5 py-4">
                            <p className="text-sm font-semibold text-slate-700">LMS</p>
                            <div className="mt-4 border border-slate-200 px-8 py-8 text-center text-2xl font-bold text-slate-900">
                                SIIT - LMS is now Online!!
                            </div>
                        </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/55">
                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                setUnlocked(password.trim().length > 0);
                            }}
                            className="w-full max-w-sm rounded-sm bg-white px-8 py-9 text-center shadow-xl"
                        >
                            <div className="mx-auto flex size-24 items-center justify-center rounded-full bg-blue/15 text-blue">
                                <LockKeyhole className="size-12" />
                            </div>
                            <h2 className="mt-5 text-lg font-medium text-slate-800">Go to Class Record?</h2>
                            <p className="mt-1 text-sm font-semibold text-slate-600">Enter your password to continue</p>
                            <input
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                className="focus:border-blue focus:ring-blue/15 mt-4 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                            />
                            <div className="mt-5 flex justify-center gap-3">
                                <Button type="submit" className="min-w-24 rounded-full">
                                    Allow
                                </Button>
                                <Button type="button" variant="destructive" className="min-w-24 rounded-full" onClick={() => setPassword('')}>
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="min-h-[640px] rounded-sm bg-white shadow-sm">
                    <div className="flex flex-wrap items-end justify-between gap-4 bg-[#eaf5f2] px-5 py-5">
                        <div className="grid gap-3 md:grid-cols-[120px_120px_auto]">
                            <label className="space-y-1 text-xs text-slate-500">
                                School Year
                                <select className="h-9 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm text-slate-700">
                                    <option>2025-2026</option>
                                </select>
                            </label>
                            <label className="space-y-1 text-xs text-slate-500">
                                Semester
                                <select className="h-9 w-full rounded-sm border border-slate-200 bg-white px-3 text-sm text-slate-700">
                                    <option>1st Sem</option>
                                </select>
                            </label>
                            <Button type="button" className="mt-auto h-9 gap-2">
                                <Filter className="size-4" />
                                Filter
                            </Button>
                        </div>
                        <label className="space-y-1 text-xs text-slate-500">
                            Subjects
                            <select className="h-9 min-w-80 rounded-sm border border-slate-200 bg-white px-3 text-sm text-slate-700">
                                <option>
                                    [{section.subject_id}] {section.subject?.code ?? section.code} ({section.code})
                                </option>
                            </select>
                        </label>
                    </div>

                    <div className="px-5 pt-5">
                        <div className="mb-5 flex items-center gap-8 border-b border-slate-200 text-sm font-medium">
                            <span className="border-b-2 border-blue px-2 pb-3 text-blue">MIDTERM</span>
                            <span className="px-2 pb-3 text-slate-600">FINAL</span>
                            <span className="px-2 pb-3 text-slate-600">GRADING SHEET</span>
                        </div>
                        <div className="mb-4 text-center text-sm text-slate-700">
                            SY: 2025-2026 1ST SEMESTER <span className="mx-2">|</span> MIDTERM <span className="mx-2">|</span>{' '}
                            {section.subject?.code ?? section.code} <span className="mx-2">|</span> {section.code}
                        </div>
                    </div>

                    <div className="overflow-x-auto px-5 pb-6">
                        <table className="min-w-[1100px] border-collapse text-left text-sm">
                            <thead>
                                <tr className="bg-blue text-white">
                                    <th rowSpan={2} className="border border-blue/70 px-4 py-4">
                                        #
                                    </th>
                                    <th rowSpan={2} className="border border-blue/70 px-4 py-4">
                                        ID No
                                    </th>
                                    <th rowSpan={2} className="min-w-56 border border-blue/70 px-4 py-4">
                                        Name
                                    </th>
                                    <th rowSpan={2} className="border border-blue/70 px-4 py-4">
                                        Course-Yr
                                    </th>
                                    <th colSpan={Math.max(1, scoreColumns.length)} className="border border-blue/70 px-4 py-3 text-center">
                                        Summative
                                    </th>
                                    <th rowSpan={2} className="border border-blue/70 bg-green-300 px-4 py-4 text-slate-900">
                                        Grade
                                    </th>
                                </tr>
                                <tr className="bg-slate-100 text-center text-xs text-slate-600">
                                    {(scoreColumns.length ? scoreColumns : [null]).map((item, index) => (
                                        <th key={index} className="border border-slate-200 px-3 py-2">
                                            {index + 1}
                                        </th>
                                    ))}
                                </tr>
                                <tr className="bg-slate-50 text-xs text-slate-500">
                                    <th colSpan={4} className="border border-slate-200 px-4 py-2 text-right italic">
                                        Highest Possible Score
                                    </th>
                                    {(scoreColumns.length ? scoreColumns : [null]).map((item, index) => (
                                        <th key={index} className="border border-slate-200 px-2 py-2 text-center">
                                            <input
                                                defaultValue={scoreMax(item)}
                                                className="h-8 w-14 rounded-sm border border-slate-200 text-center"
                                            />
                                        </th>
                                    ))}
                                    <th className="border border-slate-200 bg-green-200 px-2 py-2 text-center">100%</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.length === 0 ? (
                                    <tr>
                                        <td colSpan={6 + scoreColumns.length} className="border border-slate-200 px-4 py-8 text-slate-500">
                                            Empty Record...
                                        </td>
                                    </tr>
                                ) : (
                                    students.map((student, index) => (
                                        <tr key={student.student_id}>
                                            <td className="border border-slate-200 px-4 py-3">{index + 1}</td>
                                            <td className="border border-slate-200 px-4 py-3">{student.student_number}</td>
                                            <td className="border border-slate-200 px-4 py-3 uppercase">{studentName(student)}</td>
                                            <td className="border border-slate-200 px-4 py-3">
                                                {student.course?.code ?? section.course?.code ?? 'BSIT'} {student.year_level}
                                            </td>
                                            {(scoreColumns.length ? scoreColumns : [null]).map((_, scoreIndex) => (
                                                <td key={scoreIndex} className="border border-slate-200 px-2 py-2 text-center">
                                                    <input className="h-8 w-14 rounded-sm border border-slate-200 text-center" />
                                                </td>
                                            ))}
                                            <td className="border border-slate-200 bg-green-200 px-4 py-3 text-center font-semibold">-</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </InstructorClassroomLayout>
    );
}
