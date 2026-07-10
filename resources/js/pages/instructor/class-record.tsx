import { EmptyTableRow } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Activity, PerformanceTask, Quiz, Section, Student } from '@/types';
import { FileDown, Filter, LockKeyhole } from 'lucide-react';
import { useState } from 'react';

interface ClassRecordPageProps {
    section: Section;
    students: Student[];
    activities: Activity[];
    performanceTasks: PerformanceTask[];
    quizzes: Quiz[];
    gradebook?: {
        students: Array<{
            student: {
                student_id: number;
                student_number: string;
                name: string;
            };
            terms: Array<{
                term: string;
                grade: number | null;
            }>;
            overall_grade: number | null;
        }>;
    };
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

function formatGrade(value?: number | string | null) {
    if (value === null || value === undefined || value === '') return '-';
    const numberValue = Number(value);
    return Number.isNaN(numberValue) ? String(value) : numberValue.toFixed(2);
}

export default function ClassRecordPage({ section, students, activities, performanceTasks, quizzes, gradebook }: ClassRecordPageProps) {
    const href = `/instructor/classes/${section.section_id}/class-record`;
    const [unlocked, setUnlocked] = useState(false);
    const [password, setPassword] = useState('');
    const scoreColumns = [...activities, ...quizzes, ...performanceTasks].slice(0, 10);
    const termColumns = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
    const gradebookByStudent = new Map((gradebook?.students ?? []).map((row) => [row.student.student_id, row]));

    return (
        <InstructorClassroomLayout section={section} title="Class Record" titleHref={href}>
            {!unlocked ? (
                <div className="relative min-h-[640px] rounded-sm bg-[#eaf5f2] dark:bg-emerald-950/20 p-8 shadow-sm">
                    <div className="rounded-sm bg-white dark:bg-neutral-900 p-5 shadow-sm">
                        <div className="border-blue border-l-4 px-5 py-4">
                            <p className="text-sm font-semibold text-slate-700 dark:text-neutral-300">LMS</p>
                            <div className="mt-4 border border-slate-200 dark:border-neutral-800 px-8 py-8 text-center text-2xl font-bold text-slate-900 dark:text-neutral-100">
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
                            className="w-full max-w-sm rounded-sm bg-white dark:bg-neutral-900 px-8 py-9 text-center shadow-xl"
                        >
                            <div className="bg-blue/15 dark:bg-blue-950/40 text-blue dark:text-blue-400 mx-auto flex size-24 items-center justify-center rounded-full">
                                <LockKeyhole className="size-12" />
                            </div>
                            <h2 className="mt-5 text-lg font-medium text-slate-800 dark:text-neutral-200">Go to Class Record?</h2>
                            <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-neutral-400">Enter your password to continue</p>
                            <Input
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                className="focus-within:ring-blue/15 mt-4 h-10 w-full rounded-sm border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-none"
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
                <div className="min-h-[640px] rounded-sm bg-white dark:bg-neutral-900 shadow-sm">
                    <div className="flex flex-wrap items-end justify-between gap-4 bg-[#eaf5f2] dark:bg-emerald-950/20 px-5 py-5">
                        <div className="grid items-end gap-3 md:grid-cols-[120px_120px_auto]">
                            <label className="block w-full space-y-1 text-xs text-slate-500 dark:text-neutral-400">
                                School Year
                                <Select defaultValue="2025-2026">
                                    <SelectTrigger className="mt-1 h-9 w-full rounded-sm border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 text-sm text-slate-700 dark:text-neutral-200 shadow-none">
                                        <SelectValue placeholder="School Year" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="2025-2026">2025-2026</SelectItem>
                                    </SelectContent>
                                </Select>
                            </label>
                            <label className="block w-full space-y-1 text-xs text-slate-500 dark:text-neutral-400">
                                Semester
                                <Select defaultValue="1st Sem">
                                    <SelectTrigger className="mt-1 h-9 w-full rounded-sm border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 text-sm text-slate-700 dark:text-neutral-200 shadow-none">
                                        <SelectValue placeholder="Semester" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1st Sem">1st Sem</SelectItem>
                                    </SelectContent>
                                </Select>
                            </label>
                            <Button type="button" className="mt-auto h-9 gap-2">
                                <Filter className="size-4" />
                                Filter
                            </Button>
                        </div>
                        <label className="block space-y-1 text-xs text-slate-500 dark:text-neutral-400">
                            Subjects
                            <Select defaultValue="subject">
                                <SelectTrigger className="mt-1 h-9 min-w-80 rounded-sm border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 text-sm text-slate-700 dark:text-neutral-200 shadow-none">
                                    <SelectValue placeholder="Subject" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="subject">
                                        [{section.subject_id}] {section.subject?.code ?? section.code} ({section.code})
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </label>
                        <Button asChild variant="outline" className="bg-white dark:bg-neutral-950">
                            <a href={`/instructor/classes/${section.section_id}/exports/gradebook`}>
                                <FileDown className="size-4" />
                                Export Gradebook
                            </a>
                        </Button>
                    </div>

                    <div className="px-5 pt-5">
                        <div className="mb-5 flex items-center gap-8 border-b border-slate-200 dark:border-neutral-800 text-sm font-medium">
                            <span className="border-blue text-blue border-b-2 px-2 pb-3">MIDTERM</span>
                            <span className="px-2 pb-3 text-slate-600 dark:text-neutral-400">FINAL</span>
                            <span className="px-2 pb-3 text-slate-600 dark:text-neutral-400">GRADING SHEET</span>
                        </div>
                        <div className="mb-4 text-center text-sm text-slate-700 dark:text-neutral-355 text-slate-700 dark:text-neutral-300">
                            SY: 2025-2026 1ST SEMESTER <span className="mx-2">|</span> MIDTERM <span className="mx-2">|</span>{' '}
                            {section.subject?.code ?? section.code} <span className="mx-2">|</span> {section.code}
                        </div>
                    </div>

                    <div className="overflow-x-auto px-5 pb-6">
                        <table className="min-w-[1100px] border-collapse text-left text-sm">
                            <thead>
                                <tr className="bg-blue dark:bg-blue-950/80 text-white">
                                    <th rowSpan={2} className="border-blue/70 dark:border-neutral-800 border px-4 py-4">
                                        #
                                    </th>
                                    <th rowSpan={2} className="border-blue/70 dark:border-neutral-800 border px-4 py-4">
                                        ID No
                                    </th>
                                    <th rowSpan={2} className="border-blue/70 dark:border-neutral-800 min-w-56 border px-4 py-4">
                                        Name
                                    </th>
                                    <th rowSpan={2} className="border-blue/70 dark:border-neutral-800 border px-4 py-4">
                                        Course-Yr
                                    </th>
                                    <th colSpan={Math.max(1, scoreColumns.length)} className="border-blue/70 dark:border-neutral-800 border px-4 py-3 text-center">
                                        Summative
                                    </th>
                                    <th colSpan={termColumns.length} className="border-blue/70 dark:border-neutral-800 border px-4 py-3 text-center">
                                        Term Grades
                                    </th>
                                    <th rowSpan={2} className="border-blue/70 dark:border-neutral-800 border bg-green-300 dark:bg-green-900/60 px-4 py-4 text-slate-900 dark:text-green-200">
                                        Grade
                                    </th>
                                </tr>
                                <tr className="bg-slate-100 dark:bg-neutral-800/40 text-center text-xs text-slate-600 dark:text-neutral-450 text-slate-650 dark:text-neutral-400">
                                    {(scoreColumns.length ? scoreColumns : [null]).map((item, index) => (
                                        <th key={index} className="border border-slate-200 dark:border-neutral-850 px-3 py-2">
                                            {index + 1}
                                        </th>
                                    ))}
                                    {termColumns.map((term) => (
                                        <th key={term} className="border border-slate-200 dark:border-neutral-850 px-3 py-2">
                                            {term}
                                        </th>
                                    ))}
                                </tr>
                                <tr className="bg-slate-50 dark:bg-neutral-800/20 text-xs text-slate-500 dark:text-neutral-400">
                                    <th colSpan={4} className="border border-slate-200 dark:border-neutral-800 px-4 py-2 text-right italic">
                                        Highest Possible Score
                                    </th>
                                    {(scoreColumns.length ? scoreColumns : [null]).map((item, index) => (
                                        <th key={index} className="border border-slate-200 dark:border-neutral-800 px-2 py-2 text-center">
                                            <Input
                                                defaultValue={scoreMax(item)}
                                                className="h-8 w-14 rounded-sm border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-1 py-0 text-center shadow-none [&_input]:text-center"
                                            />
                                        </th>
                                    ))}
                                    {termColumns.map((term) => (
                                        <th key={term} className="border border-slate-200 dark:border-neutral-800 px-2 py-2 text-center">
                                            100%
                                        </th>
                                    ))}
                                    <th className="border border-slate-200 dark:border-neutral-800 bg-green-250 dark:bg-green-950/40 px-2 py-2 text-center text-green-800 dark:text-green-300">100%</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.length === 0 ? (
                                    <EmptyTableRow colSpan={6 + scoreColumns.length} message="No class record students found." />
                                ) : (
                                    students.map((student, index) => {
                                        const gradeRow = gradebookByStudent.get(student.student_id);
                                        const termGrades = new Map((gradeRow?.terms ?? []).map((term) => [term.term, term.grade]));

                                        return (
                                            <tr key={student.student_id}>
                                                <td className="border border-slate-200 dark:border-neutral-800 px-4 py-3 text-slate-600 dark:text-neutral-400">{index + 1}</td>
                                                <td className="border border-slate-200 dark:border-neutral-800 px-4 py-3 text-slate-700 dark:text-neutral-300">{student.student_number}</td>
                                                <td className="border border-slate-200 dark:border-neutral-800 px-4 py-3 uppercase text-slate-800 dark:text-neutral-200">{studentName(student)}</td>
                                                <td className="border border-slate-200 dark:border-neutral-800 px-4 py-3 text-slate-700 dark:text-neutral-300">
                                                    {student.course?.code ?? section.course?.code ?? 'BSIT'} {student.year_level}
                                                </td>
                                                {(scoreColumns.length ? scoreColumns : [null]).map((_, scoreIndex) => (
                                                    <td key={scoreIndex} className="border border-slate-200 dark:border-neutral-800 px-2 py-2 text-center">
                                                        <Input className="h-8 w-14 rounded-sm border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-1 py-0 text-center shadow-none [&_input]:text-center" />
                                                    </td>
                                                ))}
                                                {termColumns.map((term) => (
                                                    <td key={term} className="border border-slate-200 dark:border-neutral-800 px-3 py-2 text-center font-medium text-slate-700 dark:text-neutral-300">
                                                        {formatGrade(termGrades.get(term))}
                                                    </td>
                                                ))}
                                                <td className="border border-slate-200 dark:border-neutral-800 bg-green-200 dark:bg-green-950/40 px-4 py-3 text-center font-semibold text-green-800 dark:text-green-300">
                                                    {formatGrade(gradeRow?.overall_grade)}
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </InstructorClassroomLayout>
    );
}
