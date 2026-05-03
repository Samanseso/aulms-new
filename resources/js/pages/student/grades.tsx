import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, PerformanceTaskGrade, QuizResponse } from '@/types';
import { Head } from '@inertiajs/react';

interface StudentGradesPageProps {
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

export default function StudentGradesPage({ performanceGrades, quizResponses }: StudentGradesPageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Grades" />

            <div className="min-h-[calc(100vh-112px)] p-5 pb-24">
                <div className="grid gap-5 lg:grid-cols-2">
                    <section className="rounded-lg bg-white p-5 shadow-sm">
                        <h1 className="text-sm font-semibold uppercase text-slate-800">Quiz and Exam Scores</h1>
                        <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                                    <tr>
                                        <th className="px-4 py-3">Assessment</th>
                                        <th className="px-4 py-3">Class</th>
                                        <th className="px-4 py-3">Score</th>
                                        <th className="px-4 py-3">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {quizResponses.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="px-4 py-10 text-center text-slate-400">No quiz or exam scores yet.</td>
                                        </tr>
                                    ) : (
                                        quizResponses.map((response) => (
                                            <tr key={response.id ?? `${response.quiz_id}-${response.created_at}`}>
                                                <td className="px-4 py-3 font-medium text-slate-800">{response.quiz?.title ?? 'Assessment'}</td>
                                                <td className="px-4 py-3 text-slate-500">{response.quiz?.section?.code ?? '-'}</td>
                                                <td className="px-4 py-3 text-slate-700">{response.score ?? '-'}</td>
                                                <td className="px-4 py-3 text-slate-500">{formatDate(response.created_at)}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="rounded-lg bg-white p-5 shadow-sm">
                        <h1 className="text-sm font-semibold uppercase text-slate-800">Performance Task Scores</h1>
                        <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                                    <tr>
                                        <th className="px-4 py-3">Task</th>
                                        <th className="px-4 py-3">Class</th>
                                        <th className="px-4 py-3">Score</th>
                                        <th className="px-4 py-3">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {performanceGrades.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="px-4 py-10 text-center text-slate-400">No performance task scores yet.</td>
                                        </tr>
                                    ) : (
                                        performanceGrades.map((grade) => {
                                            const task = taskFromGrade(grade);

                                            return (
                                                <tr key={grade.id}>
                                                    <td className="px-4 py-3 font-medium text-slate-800">{task?.title ?? 'Performance task'}</td>
                                                    <td className="px-4 py-3 text-slate-500">{task?.section?.code ?? '-'}</td>
                                                    <td className="px-4 py-3 text-slate-700">{grade.score ?? '-'}</td>
                                                    <td className="px-4 py-3 text-slate-500">{formatDate(grade.posted_at)}</td>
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
