import { EmptyTableState } from '@/components/empty-table-state';
import { destroy } from '@/routes/lessons';
import type { Lesson, LessonFile, Section } from '@/types';
import { Link } from '@inertiajs/react';
import { Clock, Copy, FileText, MonitorPlay, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useConfirmAction } from '../context/confirm-action-context';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { CopyLessonDialog } from './copy-lesson-dialog';

interface LessonListProps {
    lessons: Lesson[];
    sections: Section[];
    section: Section;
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
                <MonitorPlay className="size-14 text-slate-600 dark:text-neutral-300" />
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

export function LessonList({ lessons, sections, section }: LessonListProps) {
    const [copyLesson, setCopyLesson] = useState<Lesson | null>(null);
    const [search, setSearch] = useState('');
    const [termFilter, setTermFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');

    const baseHref = `/instructor/classes/${section.section_id}/lessons`;

    const { setConfirmActionContent } = useConfirmAction();

    const terms = useMemo(() => {
        return Array.from(new Set(lessons.map((lesson) => lesson.term ?? 'Preliminaries')));
    }, [lessons]);

    const filteredLessons = useMemo(() => {
        return lessons.filter((lesson) => {
            const file = firstFile(lesson);
            const termName = lesson.term ?? 'Preliminaries';

            const matchesSearch =
                lesson.title.toLowerCase().includes(search.toLowerCase()) ||
                // lessonSummary(lesson).toLowerCase().includes(search.toLowerCase()) ||
                String(lesson.lesson_no ?? '').includes(search);

            const matchesTerm = termFilter === 'all' || termName === termFilter;

            const lessonType = isVideoLesson(lesson, file) ? 'video' : isPdf(file) ? 'pdf' : 'document';
            const matchesType = typeFilter === 'all' || lessonType === typeFilter;

            return matchesSearch && matchesTerm && matchesType;
        });
    }, [lessons, search, termFilter, typeFilter]);

    const groupedLessons = useMemo(() => {
        return filteredLessons.reduce<Record<string, Lesson[]>>((groups, lesson) => {
            const termName = lesson.term ?? 'Preliminaries';
            groups[termName] = groups[termName] ?? [];
            groups[termName].push(lesson);
            return groups;
        }, {});
    }, [filteredLessons]);

    return (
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
                            <SelectContent>
                                <SelectItem value="all">All terms</SelectItem>
                                {terms.map((term) => (
                                    <SelectItem key={term} value={term}>
                                        {term}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </SelectTrigger>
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

                <div className="flex flex-col gap-2 sm:flex-row">
                    <Button asChild>
                        <Link href={`${baseHref}/create`} aria-label="Add lesson">
                            <Plus />
                            Add Lesson
                        </Link>
                    </Button>
                </div>
            </div>

            {filteredLessons.length === 0 ? (
                <EmptyTableState message="No lessons found." />
            ) : (
                <div className="space-y-8">
                    {Object.entries(groupedLessons).map(([termName, termLessons]) => (
                        <section key={termName}>
                            <div className="relative mb-4 flex h-30 items-center justify-center overflow-hidden rounded-lg bg-slate-100 dark:bg-neutral-800">
                                <img src="/assets/images/term-bg.png" className="absolute z-1 h-30 w-full object-cover opacity-60 dark:opacity-30" />
                                <h3 className="z-2 text-lg font-bold tracking-wide text-slate-700 dark:text-neutral-100 uppercase">{termName}</h3>
                            </div>

                            <div className="space-y-3">
                                {termLessons.map((lesson) => {
                                    const file = firstFile(lesson);

                                    return (
                                        <article
                                            key={lesson.lesson_id}
                                            className="flex flex-col gap-4 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 transition hover:border-slate-300 dark:hover:border-neutral-700 hover:shadow-sm md:flex-row md:items-center"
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

                                            <div className="flex shrink-0 items-center gap-2 self-end md:self-center">
                                                {file && (
                                                    <Button size="icon" tooltip="Open material" className="bg-slate-700" asChild>
                                                        <a href={file.url}>
                                                            <FileText className="size-4" />
                                                        </a>
                                                    </Button>
                                                )}

                                                <Button size="icon" tooltip="Copy lesson" className="" onClick={() => setCopyLesson(lesson)}>
                                                    <Copy className="size-4" />
                                                </Button>

                                                <Button size="icon" tooltip="Edit lesson" className="bg-amber-400" asChild>
                                                    <Link href={`${baseHref}/${lesson.lesson_id}/edit`}>
                                                        <Pencil className="size-4" />
                                                    </Link>
                                                </Button>

                                                <Button
                                                    data-stop-click
                                                    size="icon"
                                                    className="bg-rose-500"
                                                    onClick={() => {
                                                        setConfirmActionContent({
                                                            url: destroy(lesson.lesson_id),
                                                            message: 'Are you sure you want to delete ' + lesson.title,
                                                            action: 'Delete',
                                                        });
                                                    }}
                                                >
                                                    <Trash2 className="size-4" />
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

            {copyLesson && (
                <CopyLessonDialog
                    lesson={copyLesson}
                    sections={sections}
                    currentSectionId={section.section_id}
                    onOpenChange={(open) => !open && setCopyLesson(null)}
                />
            )}
        </div>
    );
}
