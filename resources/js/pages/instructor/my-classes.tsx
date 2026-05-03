import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, Section } from '@/types';
import { Form, Head, Link } from '@inertiajs/react';
import { Clock3, Pencil, Save, Video, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import SectionController from '@/actions/App/Http/Controllers/SectionController';
import InputError from '@/components/input-error';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'My Classes', href: '/my-classes' }];

function sectionTitle(section: Section) {
    return `${section.code}`;
}

function subjectDescription(section: Section) {
    return section.subject?.name ?? 'Subject details';
}

function ClassThumbnailModal({ section, onClose }: { section: Section; onClose: () => void }) {
    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="overflow-hidden bg-white p-0 sm:max-w-lg">
                <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
                    <div>
                        <DialogTitle className="text-sm font-semibold uppercase text-slate-900">
                            Update Thumbnail
                        </DialogTitle>
                        <DialogDescription className="mt-1 text-xs text-slate-400">
                            {section.code}
                        </DialogDescription>
                    </div>
                </div>

                <div className="space-y-5 p-5">
                    <div className="overflow-hidden rounded-lg bg-slate-100 p-3 shadow-sm">
                        <div className="aspect-[4/3] overflow-hidden rounded-md bg-white">
                            <img
                                src="/assets/images/module-bg.jpg"
                                alt=""
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-medium text-slate-500">Zoom</label>
                        <input
                            type="range"
                            min={1}
                            max={100}
                            defaultValue={42}
                            className="mt-2 w-full"
                        />
                    </div>
                </div>

                <DialogFooter className="border-t border-slate-100 px-5 py-4">
                    <Button type="button" variant="secondary" onClick={onClose}>
                        Close
                    </Button>

                    <Button type="button" onClick={onClose} className="gap-2">
                        <Save className="size-4" />
                        Save
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

function ConferenceModal({ section, onClose }: { section: Section; onClose: () => void }) {
    const routeDef = SectionController.update_meeting(section.section_id);

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="overflow-hidden bg-white p-0 sm:max-w-lg">
                <Form
                    action={routeDef.url}
                    method={routeDef.method}
                    options={{ preserveScroll: true }}
                    onSuccess={onClose}
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="border-b border-slate-200 px-5 py-4">
                                <DialogTitle className="text-sm font-semibold uppercase text-slate-900">
                                    Video Conference
                                </DialogTitle>
                                <DialogDescription className="mt-1 text-xs text-slate-400">
                                    {section.code}
                                </DialogDescription>
                            </div>

                            <div className="p-5">
                                <label className="block text-xs font-medium text-slate-500 mb-1">
                                    Conference Link <span className="text-red">*</span>
                                </label>
                                <Input
                                    name="meeting_url"
                                    defaultValue={section.meeting_url ?? ''}
                                    placeholder="Google Meet / Zoom link"
                                />
                                <InputError message={errors.meeting_url} />
                            </div>

                            <DialogFooter className="border-t border-slate-100 px-5 py-4">
                                <Button type="button" variant="secondary" onClick={onClose}>
                                    Cancel
                                </Button>

                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Saving...' : 'Save'}
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}

export default function InstructorMyClassesPage({ sections, }: { sections: Section[] }) {
    const [thumbnailSection, setThumbnailSection] = useState<Section | null>(null);
    const [conferenceSection, setConferenceSection] = useState<Section | null>(null);
    const [year, setYear] = useState('2025-2026');
    const [semester, setSemester] = useState('First');


    const filteredSections = useMemo(() => sections, [sections, year, semester]);


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Classes" />

            <div className="min-h-[calc(100vh-112px)] p-5 pb-24">
                {/* <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="text-xs text-slate-400">Instructor Dashboard</p>
                        <h1 className="mt-1 flex items-center gap-2 text-2xl font-semibold text-slate-900">
                            <BookOpen className="size-6 text-[#00443f]" />
                            My Classes
                        </h1>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <select
                            value={year}
                            onChange={(event) => setYear(event.target.value)}
                            className="h-10 rounded-sm border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue"
                        >
                            <option>2025-2026</option>
                            <option>2026-2027</option>
                        </select>

                        <select
                            value={semester}
                            onChange={(event) => setSemester(event.target.value)}
                            className="h-10 rounded-sm border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue"
                        >
                            <option>First</option>
                            <option>Second</option>
                        </select>

                        <Button type="button" className="gap-2">
                            <Filter className="size-4" />
                            Filter
                        </Button>
                    </div>
                </div> */}
    
                {/* <div className="mb-5 rounded-lg bg-white px-5 py-4 shadow-sm">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-sm font-semibold uppercase text-slate-900">Subject Load</h2>
                            <p className="mt-1 text-xs text-slate-400">
                                Manage your assigned classes and classroom materials.
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700">
                                Total Load: {totalLoad(sections)}
                            </span>

                            <Button type="button">
                                Update Subject Load
                            </Button>
                        </div>
                    </div>
                </div> */}

                {filteredSections.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-20 text-slate-400">
                        <p className="text-sm">No classes assigned yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {filteredSections.map((section) => (
                            <article
                                key={section.section_id}
                                className="group relative flex flex-col overflow-hidden rounded-lg bg-white bg-slate-100 shadow-sm"
                            >
                                <button
                                    type="button"
                                    onClick={() => setThumbnailSection(section)}
                                    className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-yellow-500 text-white shadow-sm hover:bg-yellow-600"
                                    aria-label="Change thumbnail"
                                >
                                    <Pencil className="size-4" />
                                </button>

                                <Link href={`/instructor/classes/${section.section_id}/lessons`} className="block">
                                    <div className="relative h-40 overflow-hidden bg-slate-200">
                                        <img
                                            src="/assets/images/module-bg.jpg"
                                            alt=""
                                            className="h-full w-full object-cover transition duration-300 group-hover:scale-103"
                                        />
                                    </div>

                                    <div className="px-5 pt-5 pb-4">
                                        <h3 className="truncate font-semibold text-slate-800">
                                            {sectionTitle(section)}
                                        </h3>

                                        <p className="mt-1 truncate text-sm text-slate-500">
                                            {subjectDescription(section)}
                                        </p>

                                        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                                            <Clock3 className="size-3.5 text-slate-400" />
                                            <span className="truncate">
                                                {section.schedule} {section.meeting_starts_at}-{section.meeting_ends_at}
                                            </span>
                                        </div>
                                    </div>
                                </Link>

                                <div className="mt-auto flex items-center justify-end gap-2 border-t border-slate-300 px-5 py-3">
                                    <Button
                                        type="button"
                                        size="icon"
                                        tooltip="Create meeting"
                                        className="rounded-full bg-[#46bfd3] hover:bg-[#2faabe]"
                                        onClick={() => setConferenceSection(section)}
                                        aria-label="Create video conference"
                                    >
                                        <Video className="size-4" />
                                    </Button>

                                    <Button asChild>
                                        <Link href={`/instructor/classes/${section.section_id}/lessons`}>
                                            Open Class
                                        </Link>
                                    </Button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* <button
                    type="button"
                    className="fixed bottom-8 right-8 flex size-14 items-center justify-center rounded-full bg-[#00443f] text-white shadow-lg hover:bg-[#003630]"
                    aria-label="Open class help"
                >
                    <Camera className="size-6" />
                </button> */}
            </div>

            {thumbnailSection && (
                <ClassThumbnailModal section={thumbnailSection} onClose={() => setThumbnailSection(null)} />
            )}

            {conferenceSection && (
                <ConferenceModal section={conferenceSection} onClose={() => setConferenceSection(null)} />
            )}
        </AppLayout>
    );
}
