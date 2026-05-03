import { Badge } from '@/components/ui/badge';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Section } from '@/types';
import { ClipboardList } from 'lucide-react';

type ClassTabItem = {
    id?: number | string | null;
    title: string;
    description?: string | null;
    meta?: string | null;
    badge?: string | null;
};

interface InstructorClassTabPageProps {
    section: Section;
    title: string;
    tab: string;
    items: ClassTabItem[];
}

function summary(value?: string | null) {
    return (value ?? '').replace(/<[^>]*>/g, '').trim() || 'No details added yet.';
}

export default function InstructorClassTabPage({ section, title, tab, items }: InstructorClassTabPageProps) {
    const tabHref = `/instructor/classes/${section.section_id}/${tab}`;

    return (
        <InstructorClassroomLayout section={section} title={title} titleHref={tabHref}>
            <div className="relative min-h-[640px] rounded-sm bg-white/70 pb-8 shadow-sm">
                {items.length === 0 ? (
                    <div className="border-b border-slate-100 bg-white px-10 py-14 text-sm text-slate-500">Empty Record...</div>
                ) : (
                    <div className="space-y-4 px-4 py-6 md:px-10">
                        {items.map((item, index) => (
                            <article key={item.id ?? index} className="flex flex-col gap-4 bg-white p-4 shadow-sm md:flex-row md:items-center">
                                <div className="flex h-24 w-28 shrink-0 items-center justify-center rounded-sm bg-slate-100">
                                    <ClipboardList className="size-10 text-slate-400" />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className="text-base font-medium text-slate-800">{item.title}</h3>
                                    <p className="mt-1 line-clamp-2 text-sm text-slate-500">{summary(item.description)}</p>
                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                        {item.meta && <span className="text-sm text-slate-500">{item.meta}</span>}
                                        {item.badge && <Badge className="border-transparent bg-[#00443f] text-white hover:bg-[#00443f]">{item.badge}</Badge>}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </InstructorClassroomLayout>
    );
}
