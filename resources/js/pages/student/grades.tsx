import { EmptyTableRow } from '@/components/empty-table-state';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, PerformanceTaskGrade, QuizResponse } from '@/types';
import { Head } from '@inertiajs/react';

interface StudentGradesPageProps {
    gradeSummary?: {
        overall_grade: number | null;
        weights: Record<string, number>;
        sections: Array<{
            section: {
                section_id: number;
                code: string;
                subject?: { code?: string | null; name?: string | null } | null;
            };
            terms: Array<{
                term: string;
                grade: number | null;
                components: Record<string, { percent: number | null; earned: number | null; total: number | null }>;
            }>;
            overall_grade: number | null;
        }>;
    };
    performanceGrades: PerformanceTaskGrade[];
    quizResponses: QuizResponse[];
}

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Grades', href: '/lms/grades' }];

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function taskFromGrade(grade: PerformanceTaskGrade) {
    return grade.performance_task ?? grade.performanceTask;
}

function formatGrade(value?: number | string | null) {
    if (value === null || value === undefined || value === '') return '-';
    const numberValue = Number(value);
    return Number.isNaN(numberValue) ? String(value) : numberValue.toFixed(2);
}

export default function StudentGradesPage({ gradeSummary, performanceGrades, quizResponses }: StudentGradesPageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Grades" />

            <div className="min-h-[calc(100vh-112px)] p-5 pb-24">
                <section className="mb-5 rounded-lg bg-white dark:bg-neutral-900 p-5 shadow-sm border border-slate-200 dark:border-neutral-800">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h1 className="text-sm font-semibold text-slate-800 dark:text-neutral-200 uppercase">Consolidated Grade</h1>
                            <p className="mt-1 text-sm text-slate-500 dark:text-neutral-450">
                                Weighted across activities, quizzes/exams, performance tasks, and attendance.
                            </p>
                        </div>
                        <div className="rounded bg-slate-100 dark:bg-neutral-800 px-4 py-2 text-2xl font-semibold text-slate-900 dark:text-white">
                            {formatGrade(gradeSummary?.overall_grade)}
                        </div>
                    </div>

                    <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 dark:border-neutral-800">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-100 dark:bg-neutral-800/60 text-xs text-slate-500 dark:text-neutral-400 uppercase">
                                <tr>
                                    <th className="px-4 py-3">Class</th>
                                    <th className="px-4 py-3">Preliminaries</th>
                                    <th className="px-4 py-3">Midterm</th>
                                    <th className="px-4 py-3">Semi-finals</th>
                                    <th className="px-4 py-3">Finals</th>
                                    <th className="px-4 py-3">Overall</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                                {(gradeSummary?.sections ?? []).length === 0 ? (
                                    <EmptyTableRow colSpan={6} message="No consolidated grades yet." />
                                ) : (
                                    gradeSummary?.sections.map((section) => {
                                        const terms = new Map(section.terms.map((term) => [term.term, term.grade]));

                                        return (
                                            <tr key={section.section.section_id}>
                                                <td className="px-4 py-3 font-medium text-slate-800 dark:text-neutral-200">
                                                    {section.section.code}
                                                    <span className="ml-2 text-xs font-normal text-slate-505 dark:text-neutral-400">
                                                        {section.section.subject?.code ?? section.section.subject?.name ?? ''}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-slate-700 dark:text-neutral-300">{formatGrade(terms.get('Preliminaries'))}</td>
                                                <td className="px-4 py-3 text-slate-700 dark:text-neutral-300">{formatGrade(terms.get('Midterm'))}</td>
                                                <td className="px-4 py-3 text-slate-700 dark:text-neutral-300">{formatGrade(terms.get('Semi-finals'))}</td>
                                                <td className="px-4 py-3 text-slate-700 dark:text-neutral-300">{formatGrade(terms.get('Finals'))}</td>
                                                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{formatGrade(section.overall_grade)}</td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                <div className="grid gap-5 lg:grid-cols-2">
                    <section className="rounded-lg bg-white dark:bg-neutral-900 p-5 shadow-sm border border-slate-200 dark:border-neutral-800">
                        <h1 className="text-sm font-semibold text-slate-800 dark:text-neutral-200 uppercase">Quiz and Exam Scores</h1>
                        <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-neutral-800">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-100 dark:bg-neutral-800/60 text-xs text-slate-500 dark:text-neutral-400 uppercase">
                                    <tr>
                                        <th className="px-4 py-3">Assessment</th>
                                        <th className="px-4 py-3">Class</th>
                                        <th className="px-4 py-3">Score</th>
                                        <th className="px-4 py-3">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                                    {quizResponses.length === 0 ? (
                                        <EmptyTableRow colSpan={4} message="No quiz or exam scores yet." />
                                    ) : (
                                        quizResponses.map((response) => (
                                            <tr key={response.id ?? `${response.quiz_id}-${response.created_at}`}>
                                                <td className="px-4 py-3 font-medium text-slate-800 dark:text-neutral-200">{response.quiz?.title ?? 'Assessment'}</td>
                                                <td className="px-4 py-3 text-slate-500 dark:text-neutral-450">{response.quiz?.section?.code ?? '-'}</td>
                                                <td className="px-4 py-3 text-slate-700 dark:text-neutral-300">{response.score ?? '-'}</td>
                                                <td className="px-4 py-3 text-slate-500 dark:text-neutral-450">{formatDate(response.created_at)}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="rounded-lg bg-white dark:bg-neutral-900 p-5 shadow-sm border border-slate-200 dark:border-neutral-800">
                        <h1 className="text-sm font-semibold text-slate-800 dark:text-neutral-200 uppercase">Performance Task Scores</h1>
                        <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-neutral-800">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-100 dark:bg-neutral-800/60 text-xs text-slate-500 dark:text-neutral-400 uppercase">
                                    <tr>
                                        <th className="px-4 py-3">Task</th>
                                        <th className="px-4 py-3">Class</th>
                                        <th className="px-4 py-3">Score</th>
                                        <th className="px-4 py-3">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                                    {performanceGrades.length === 0 ? (
                                        <EmptyTableRow colSpan={4} message="No performance task scores yet." />
                                    ) : (
                                        performanceGrades.map((grade) => {
                                            const task = taskFromGrade(grade);

                                            return (
                                                <tr key={grade.id}>
                                                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-neutral-200">{task?.title ?? 'Performance task'}</td>
                                                    <td className="px-4 py-3 text-slate-500 dark:text-neutral-450">{task?.section?.code ?? '-'}</td>
                                                    <td className="px-4 py-3 text-slate-700 dark:text-neutral-300">{grade.score ?? '-'}</td>
                                                    <td className="px-4 py-3 text-slate-500 dark:text-neutral-450">{formatDate(grade.posted_at)}</td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </div>
        </AppLayout>
    );
}
