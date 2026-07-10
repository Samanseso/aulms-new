import { EmptyTableState } from '@/components/empty-table-state';
import { TablePagination } from '@/components/table-pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import { cn } from '@/lib/utils';
import type { Lesson, LessonFile, Pagination, Section } from '@/types';
import { BookOpen, Clock, FileText, MonitorPlay, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

interface StudentLessonsPageProps {
    section: Section;
    lessons: Lesson[] | Pagination<Lesson[]>;
}

function formatDate(value?: string | null) {
    if (!value) {
        return 'No publish date';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value.slice(0, 10);
    }

    return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
}

function cleanText(value?: string | null) {
    return value?.replace(/<[^>]+>/g, '').trim() || 'No description provided.';
}

function firstFile(lesson: Lesson) {
    return lesson.files?.[0] ?? null;
}

function isPdf(file: LessonFile | null) {
    return (file?.original_name ?? file?.url ?? '').toLowerCase().endsWith('.pdf');
}

function isVideoLesson(lesson: Lesson, file: LessonFile | null) {
    const source = `${lesson.embed_code ?? ''} ${file?.original_name ?? ''} ${file?.url ?? ''}`.toLowerCase();

    return source.includes('youtube') || source.includes('iframe') || source.endsWith('.mp4') || source.endsWith('.mov') || source.endsWith('.avi');
}

function LessonPreview({ lesson, file }: { lesson: Lesson; file: LessonFile | null }) {
    if (isPdf(file)) {
        return (
            <div className="flex h-20 w-30 shrink-0 items-center justify-center rounded-sm bg-slate-100 dark:bg-neutral-800">
                <div className="mt-1 px-3 py-1 font-bold text-slate-500 dark:text-neutral-400">PDF</div>
            </div>
        );
    }

    if (isVideoLesson(lesson, file)) {
        return (
            <div className="relative flex h-28 w-36 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-slate-100 dark:bg-neutral-800">
                <MonitorPlay className="size-14 text-slate-600 dark:text-neutral-400" />
                <div className="absolute inset-x-0 bottom-0 bg-slate-900/80 px-2 py-1 text-[10px] text-white">Video Lesson</div>
            </div>
        );
    }

    return (
        <div className="flex h-20 w-30 shrink-0 items-center justify-center rounded-sm bg-slate-100 dark:bg-neutral-800">
            <div className="mt-1 px-3 py-1 font-bold text-slate-500 dark:text-neutral-400">
                <FileText className="size-7" />
            </div>
        </div>
    );
}

export default function StudentLessonsPage({ section, lessons }: StudentLessonsPageProps) {
    const lessonItems = Array.isArray(lessons) ? lessons : lessons.data;
    const pagination = Array.isArray(lessons) ? null : lessons;
    const [search, setSearch] = useState('');
    const [termFilter, setTermFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

    const href = `/lms/classes/${section.section_id}/lessons`;

    const terms = useMemo(() => {
        return Array.from(new Set(lessonItems.map((lesson) => lesson.term ?? 'Preliminaries')));
    }, [lessonItems]);

    const filteredLessons = useMemo(() => {
        return lessonItems.filter((lesson) => {
            const file = firstFile(lesson);
            const termName = lesson.term ?? 'Preliminaries';

            const matchesSearch = lesson.title.toLowerCase().includes(search.toLowerCase()) || String(lesson.lesson_no ?? '').includes(search);

            const matchesTerm = termFilter === 'all' || termName === termFilter;

            const lessonType = isVideoLesson(lesson, file) ? 'video' : isPdf(file) ? 'pdf' : 'document';
            const matchesType = typeFilter === 'all' || lessonType === typeFilter;

            return matchesSearch && matchesTerm && matchesType;
        });
    }, [lessonItems, search, termFilter, typeFilter]);

    const groupedLessons = useMemo(() => {
        return filteredLessons.reduce<Record<string, Lesson[]>>((groups, lesson) => {
            const termName = lesson.term ?? 'Preliminaries';
            groups[termName] = groups[termName] ?? [];
            groups[termName].push(lesson);
            return groups;
        }, {});
    }, [filteredLessons]);

    return (
        <StudentClassroomLayout section={section} title="Lessons" titleHref={href}>
            <div className="relative min-h-[640px] p-5">
                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="flex w-full space-x-2">
                        <Input
                            startIcon={<Search className="size-4.5" />}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search lesson..."
                            className="w-[12rem]"
                        />

                        <Select onValueChange={(e) => setTermFilter(e)}>
                            <SelectTrigger className="w-[10rem]">
                                <SelectValue placeholder="Select term" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All terms</SelectItem>
                                {terms.map((term) => (
                                    <SelectItem key={term} value={term}>
                                        {term}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select onValueChange={(value) => setTypeFilter(value)}>
                            <SelectTrigger className="w-[10rem]">
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All types</SelectItem>
                                <SelectItem value="pdf">PDF</SelectItem>
                                <SelectItem value="video">Video</SelectItem>
                                <SelectItem value="document">Document</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {filteredLessons.length === 0 ? (
                    <EmptyTableState message="No lessons found." />
                ) : (
                    <div className="space-y-8">
                        {Object.entries(groupedLessons).map(([termName, termLessons]) => (
                            <section key={termName}>
                                <div className="relative mb-4 flex h-30 items-center justify-center overflow-hidden rounded-lg bg-slate-100 dark:bg-neutral-800">
                                    <img src="/assets/images/term-bg.png" className="absolute z-1 h-30 w-full object-cover" alt="Term banner" />
                                    <h3 className="z-2 text-lg font-bold tracking-wide text-slate-700 dark:text-neutral-200 uppercase">{termName}</h3>
                                </div>

                                <div className="space-y-3">
                                    {termLessons.map((lesson) => {
                                        const file = firstFile(lesson);

                                        return (
                                            <article
                                                key={lesson.lesson_id}
                                                className="flex cursor-pointer flex-col gap-4 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 transition hover:border-slate-300 dark:hover:border-neutral-700 hover:shadow-sm md:flex-row md:items-center"
                                                onClick={() => setSelectedLesson(lesson)}
                                            >
                                                <LessonPreview lesson={lesson} file={file} />

                                                <div className="min-w-0 flex-1">
                                                    <h3 className="text-base font-medium text-slate-800 dark:text-neutral-200">
                                                        {/* {lesson.lesson_no ? `Lesson ${lesson.lesson_no}: ` : ''} */}
                                                        {lesson.title}
                                                    </h3>

                                                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400">
                                                        <Clock className="size-3" />
                                                        <p>Published on {formatDate(lesson.published_at)}</p>
                                                    </div>
                                                </div>

                                                <div
                                                    className="flex shrink-0 items-center gap-2 self-end md:self-center"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    {file && (
                                                        <Button size="icon" tooltip="Open material" className="bg-slate-700" asChild>
                                                            <a href={file.url} target="_blank" rel="noreferrer">
                                                                <FileText className="size-4" />
                                                            </a>
                                                        </Button>
                                                    )}

                                                    <Button
                                                        size="icon"
                                                        tooltip="View details"
                                                        className="bg-indigo-600 text-white hover:bg-indigo-700"
                                                        onClick={() => setSelectedLesson(lesson)}
                                                    >
                                                        <BookOpen className="size-4" />
                                                    </Button>
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            </section>
                        ))}
                    </div>
                )}

                {pagination && pagination.last_page > 1 && (
                    <div className="mt-6 flex justify-end">
                        <TablePagination data={pagination} />
                    </div>
                )}
            </div>

             {selectedLesson && (
                <Dialog open={!!selectedLesson} onOpenChange={(open) => !open && setSelectedLesson(null)}>
                    <DialogContent className="max-h-[90vh] overflow-y-auto bg-white dark:bg-neutral-900 sm:max-w-3xl">
                        <DialogHeader className="-m-6 mb-0 border-b border-slate-200 dark:border-neutral-800 px-6 py-4 text-left">
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-neutral-300">
                                    {selectedLesson.term ?? 'Preliminaries'}
                                </Badge>
                                {selectedLesson.lesson_no && (
                                    <Badge variant="outline" className="text-slate-500 dark:text-neutral-400">
                                        Lesson #{selectedLesson.lesson_no}
                                    </Badge>
                                )}
                            </div>
                            <DialogTitle className="mt-2 text-xl font-bold text-slate-800 dark:text-white">{selectedLesson.title}</DialogTitle>
                            <DialogDescription className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-450">
                                <Clock className="size-3.5 text-slate-400" />
                                Published on {formatDate(selectedLesson.published_at)}
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-6 py-4">
                            {selectedLesson.description && (
                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-slate-700 dark:text-neutral-300">Lesson Overview</h4>
                                    <div
                                        className="text-sm leading-relaxed whitespace-pre-wrap text-slate-600 dark:text-neutral-400"
                                        dangerouslySetInnerHTML={{ __html: selectedLesson.description }}
                                    />
                                </div>
                            )}

                            {selectedLesson.embed_code && (
                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-slate-700 dark:text-neutral-300">Video Lesson</h4>
                                    <div className="overflow-hidden rounded-lg bg-slate-50 dark:bg-neutral-950 p-2 shadow-inner">
                                        <div
                                            className="flex aspect-video w-full items-center justify-center [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:rounded-md"
                                            dangerouslySetInnerHTML={{ __html: selectedLesson.embed_code }}
                                        />
                                    </div>
                                </div>
                            )}

                            {selectedLesson.files && selectedLesson.files.length > 0 && (
                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-slate-700 dark:text-neutral-300">Reference Materials</h4>
                                    <div className="grid gap-2 sm:grid-cols-2">
                                        {selectedLesson.files.map((file) => (
                                            <a
                                                key={file.lesson_file_id}
                                                href={file.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center gap-3 rounded-lg border border-slate-200 dark:border-neutral-800 p-3 transition hover:border-slate-300 dark:hover:border-neutral-700 hover:bg-slate-50 dark:hover:bg-neutral-800/40"
                                            >
                                                <div
                                                    className={cn(
                                                        'rounded-md p-2',
                                                        isPdf(file) ? 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400' : 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400',
                                                    )}
                                                >
                                                    <FileText className="size-5" />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate text-sm font-medium text-slate-700 dark:text-neutral-300">
                                                        {file.original_name || 'Attached Material'}
                                                    </p>
                                                    <p className="text-xs text-slate-400 dark:text-neutral-500">Click to open/download</p>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </DialogContent>
                </Dialog>
            )}
        </StudentClassroomLayout>
    );
}
