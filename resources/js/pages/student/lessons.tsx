import { Button } from '@/components/ui/button';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { Lesson, Section } from '@/types';
import { CalendarDays, FileText } from 'lucide-react';

interface StudentLessonsPageProps {
    section: Section;
    lessons: Lesson[];
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function cleanText(value?: string | null) {
    return value?.replace(/<[^>]+>/g, '').trim() || 'No description provided.';
}

export default function StudentLessonsPage({ section, lessons }: StudentLessonsPageProps) {
    const href = `/lms/classes/${section.section_id}/lessons`;

    return (
        <StudentClassroomLayout section={section} title="Lessons" titleHref={href}>
            <div className="min-h-[640px] p-5">
                {lessons.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-20 text-slate-400">
                        <p className="text-sm">No lessons posted yet.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {lessons.map((lesson) => (
                            <article key={lesson.lesson_id} className="rounded-lg bg-slate-100 p-5 shadow-sm">
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <p className="text-xs text-slate-400">
                                            {lesson.term ?? 'Preliminaries'} · Lesson #{lesson.lesson_no ?? '-'}
                                        </p>
                                        <h2 className="mt-1 text-lg font-semibold text-slate-800">{lesson.title}</h2>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <CalendarDays className="size-3.5 text-slate-400" />
                                        {formatDate(lesson.published_at)}
                                    </div>
                                </div>

                                <p className="mt-4 text-sm leading-6 text-slate-600">{cleanText(lesson.description)}</p>

                                {lesson.embed_code && (
                                    <div className="mt-4 overflow-hidden rounded-md bg-white p-3 text-sm text-slate-600">
                                        <div dangerouslySetInnerHTML={{ __html: lesson.embed_code }} />
                                    </div>
                                )}

                                {lesson.files && lesson.files.length > 0 && (
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {lesson.files.map((file) => (
                                            <Button key={file.lesson_file_id} asChild variant="secondary">
                                                <a href={file.url} target="_blank" rel="noreferrer">
                                                    <FileText className="size-4" />
                                                    {file.original_name || 'Open material'}
                                                </a>
                                            </Button>
                                        ))}
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </StudentClassroomLayout>
    );
}
