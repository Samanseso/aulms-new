import LessonController from '@/actions/App/Http/Controllers/LessonController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import type { Lesson, Section } from '@/types';
import { Form, Link } from '@inertiajs/react';
import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Bold,
    Code,
    Expand,
    FileText,
    Image,
    Italic,
    Link2,
    List,
    ListOrdered,
    MoreHorizontal,
    Paperclip,
    Save,
    Strikethrough,
    Table,
    Underline,
    Upload,
    Youtube,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface LessonFormProps {
    section: Section;
    lesson?: Lesson | null;
}

const TERM_OPTIONS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];

function toDateTimeLocal(value?: string | null) {
    if (!value) return '';
    return value.replace(' ', 'T').slice(0, 16);
}

function SectionHeader({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
    return (
        <div className="mb-4 flex items-center gap-2.5">
            <Icon className="size-4 text-slate-500" />
            <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        </div>
    );
}

export function LessonForm({ section, lesson }: LessonFormProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [wordCount, setWordCount] = useState(0);

    const routeDef = lesson ? LessonController.update(lesson.lesson_id) : LessonController.store();
    const formMethod = lesson ? 'post' : routeDef.method;

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => setIsDragging(false);

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) setSelectedFile(file);
    };

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const text = e.target.value.trim();
        setWordCount(text ? text.split(/\s+/).length : 0);
    };

    const toolbarGroups = [
        [Bold, Italic, Underline, Strikethrough],
        [List, ListOrdered],
        [AlignLeft, AlignCenter, AlignRight, AlignJustify],
        [Link2, Image, Table, Code],
    ];

    return (
        <Form action={routeDef.url} method={formMethod} options={{ preserveScroll: true }} className="flex h-full flex-col">
            {({ processing, errors }) => (
                <>
                    {lesson && <input type="hidden" name="_method" value="patch" />}
                    <input type="hidden" name="section_id" value={section.section_id} />
                    <input type="hidden" name="subject_id" value={lesson?.subject_id ?? section.subject?.subject_id ?? ''} />

                    {/* Two-column body */}
                    <div className="flex min-h-0 flex-1 gap-4 overflow-hidden p-5">
                        {/* ── Left panel ── */}
                        <div className="[&::-webkit-scrollbar-thumb]:transparent flex w-[400px] shrink-0 flex-col gap-0 overflow-y-auto rounded-lg border border-slate-200 py-3 ps-4 pe-3 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded hover:[&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-transparent">
                            {/* Lesson Details section */}
                            <div className="pb-5">
                                <SectionHeader icon={FileText} title="Lesson Details" />

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Term <span className="text-red-500">*</span>
                                        </Label>
                                        <Select name="term" defaultValue={lesson?.term ?? TERM_OPTIONS[0]}>
                                            <SelectTrigger className="mt-1.5 h-10 text-sm">
                                                <SelectValue placeholder="Select term" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {TERM_OPTIONS.map((term) => (
                                                    <SelectItem key={term} value={term}>
                                                        {term}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.term} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Lesson Number <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="lesson_no"
                                            type="number"
                                            min={1}
                                            defaultValue={lesson?.lesson_no ? String(lesson.lesson_no) : ''}
                                            placeholder="1"
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.lesson_no} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Title <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="title"
                                            defaultValue={lesson?.title ?? ''}
                                            placeholder="Chapter 1"
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.title} />
                                    </div>

                                    <div>
                                        <Label className="text-xs font-medium text-slate-700">
                                            Publish Date <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            name="published_at"
                                            type="datetime-local"
                                            defaultValue={toDateTimeLocal(lesson?.published_at)}
                                            className="mt-1.5 h-10 text-sm"
                                        />
                                        <InputError message={errors.published_at} />
                                    </div>
                                </div>
                            </div>

                            {/* Resources section */}
                            <div className="flex flex-col gap-4">
                                <SectionHeader icon={Paperclip} title="Resources" />

                                {/* Upload Material */}
                                <div>
                                    <div className="mb-1.5 flex items-center justify-between">
                                        <Label className="text-xs font-medium text-slate-700">Upload Material</Label>
                                        <span className="text-[11px] text-slate-400">Optional</span>
                                    </div>

                                    <div
                                        className={`relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-6 text-center transition-colors ${
                                            isDragging
                                                ? 'border-blue-400 bg-blue-50'
                                                : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100'
                                        }`}
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        <div className="flex size-9 items-center justify-center rounded-full bg-blue-100">
                                            <Upload className="size-4 text-blue-500" />
                                        </div>
                                        <div>
                                            {selectedFile ? (
                                                <p className="text-sm font-medium text-slate-700">{selectedFile.name}</p>
                                            ) : (
                                                <p className="text-sm text-slate-500">
                                                    Drag & drop files here <span className="font-medium text-blue-500">or click to browse</span>
                                                </p>
                                            )}
                                        </div>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            name="lesson_material"
                                            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                                            className="sr-only"
                                            onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
                                        />
                                    </div>
                                    <p className="mt-1.5 text-[11px] text-slate-400">PDF, DOCX, XLSX, PPTX &mdash; Maximum file size: 45 MB</p>
                                    <InputError message={errors.lesson_material} />
                                </div>

                                {/* Video Resource */}
                                <div>
                                    <div className="mb-1.5 flex items-center justify-between">
                                        <Label className="text-xs font-medium text-slate-700">Video Resource</Label>
                                        <span className="text-[11px] text-slate-400">Optional</span>
                                    </div>
                                    <div className="relative flex items-center">
                                        <Input
                                            name="embed_code"
                                            defaultValue={lesson?.embed_code ?? ''}
                                            placeholder="Paste YouTube URL"
                                            className="h-10 pr-10 text-sm"
                                        />
                                        <div className="absolute right-2.5 flex items-center">
                                            <Youtube className="size-4 text-red-500" />
                                        </div>
                                    </div>
                                    <p className="mt-1.5 text-[11px] text-slate-400">We'll show a preview after you save</p>
                                    <InputError message={errors.embed_code} />
                                </div>
                            </div>
                        </div>

                        {/* ── Right panel: Description editor ── */}
                        <div className="flex flex-col gap-4">
                            <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-slate-200 bg-white">
                                {/* Editor header */}
                                <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <FileText className="size-4 text-slate-500" />
                                        <span className="text-sm font-semibold text-slate-800">Description</span>
                                        <span className="text-sm text-red-500">*</span>
                                    </div>
                                    <button
                                        type="button"
                                        className="flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-500 hover:bg-slate-50"
                                    >
                                        <Expand className="size-3.5" />
                                        Expand
                                    </button>
                                </div>

                                {/* Toolbar */}
                                <div className="flex flex-wrap items-center gap-0.5 border-b border-slate-200 bg-slate-50 px-3 py-1.5">
                                    {/* Paragraph style dropdown */}
                                    <Select defaultValue="Paragraph">
                                        <SelectTrigger className="mr-1 h-7 w-28 rounded border border-slate-200 bg-white px-2 text-[11px] text-slate-600 shadow-none">
                                            <SelectValue placeholder="Format" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Paragraph">Paragraph</SelectItem>
                                            <SelectItem value="Heading 1">Heading 1</SelectItem>
                                            <SelectItem value="Heading 2">Heading 2</SelectItem>
                                            <SelectItem value="Heading 3">Heading 3</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    {toolbarGroups.map((group, gi) => (
                                        <div key={gi} className="flex items-center">
                                            {gi > 0 && <span className="mx-1 h-4 w-px bg-slate-300" />}
                                            {group.map((Icon, i) => (
                                                <button
                                                    key={i}
                                                    type="button"
                                                    className="flex size-7 items-center justify-center rounded text-slate-500 hover:bg-white hover:text-slate-900"
                                                >
                                                    <Icon className="size-3.5" />
                                                </button>
                                            ))}
                                        </div>
                                    ))}

                                    <span className="mx-1 h-4 w-px bg-slate-300" />
                                    <button
                                        type="button"
                                        className="flex size-7 items-center justify-center rounded text-slate-500 hover:bg-white hover:text-slate-900"
                                    >
                                        <MoreHorizontal className="size-3.5" />
                                    </button>
                                </div>

                                {/* Textarea */}
                                <div className="relative flex flex-1 flex-col">
                                    <textarea
                                        name="description"
                                        defaultValue={lesson?.description ?? ''}
                                        onChange={handleDescriptionChange}
                                        className="w-full flex-1 resize-none border-0 px-5 py-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:ring-0"
                                        placeholder="Write your lesson content here..."
                                    />
                                    <div className="absolute right-4 bottom-3 text-xs text-slate-400">{wordCount} words</div>
                                </div>

                                <InputError message={errors.description} className="px-5 pb-2" />
                            </div>

                            <div className="flex justify-between">
                                <Button type="button" variant="outline" className="h-9 gap-1.5 text-sm" disabled={processing} asChild>
                                    <Link href={route('instructor.classes.lessons', { section: section.section_id })}>Cancel</Link>
                                </Button>

                                <div className="flex gap-2">
                                    <Button type="submit" name="action" value="draft" variant="outline" disabled={processing}>
                                        <Save className="size-3.5" />
                                        Save Draft
                                    </Button>

                                    <Button type="submit" name="action" value="publish" className="h-9" disabled={processing}>
                                        {processing && <Spinner />}
                                        Publish Lesson
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </Form>
    );
}
