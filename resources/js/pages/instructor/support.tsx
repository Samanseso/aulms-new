import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { Section } from '@/types';
import { MessageCircle, UserRound } from 'lucide-react';

interface SupportPageProps {
    section: Section;
}

const channels = [
    { title: 'General Help', preview: 'Hello there! Need help? Reach out here.' },
    { title: 'I am a Student', preview: 'Welcome to CHAT SUPPORT! Thanks for messaging us.' },
    { title: 'I am an Instructor', preview: 'Welcome to CHAT SUPPORT! Thanks for messaging us.' },
    { title: 'I am a Parent', preview: 'Welcome to CHAT SUPPORT! Thanks for messaging us.' },
];

export default function SupportPage({ section }: SupportPageProps) {
    const href = `/instructor/classes/${section.section_id}/support`;

    return (
        <InstructorClassroomLayout section={section} title="Support" titleHref={href}>
            <div className="relative min-h-[640px] rounded-sm bg-[#eaf5f2] dark:bg-emerald-950/20 p-6 shadow-sm">
                <div className="rounded-sm bg-white dark:bg-neutral-900 p-5 shadow-sm">
                    <div className="border-blue border-l-4 px-5 py-4">
                        <p className="text-sm font-semibold text-slate-700 dark:text-neutral-300">LMS</p>
                        <div className="mt-4 border border-slate-200 dark:border-neutral-800 px-8 py-8 text-center text-2xl font-bold text-slate-900 dark:text-neutral-100">
                            SIIT - LMS is now Online!!
                        </div>
                    </div>
                </div>

                <aside className="absolute top-6 right-6 w-[340px] overflow-hidden rounded-sm bg-white dark:bg-neutral-900 shadow-xl">
                    <div className="bg-[#071944] px-5 py-5 text-white">
                        <h2 className="text-sm font-bold uppercase">LMS Chat Support</h2>
                    </div>
                    <div className="bg-[#071944] px-4 pb-4">
                        <div className="rounded-t-sm bg-white dark:bg-neutral-950 px-4 py-3 text-sm font-semibold text-slate-700 dark:text-neutral-200">Message Us</div>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-neutral-800 px-4 pb-4">
                        {channels.map((channel) => (
                            <button
                                key={channel.title}
                                type="button"
                                className={`flex w-full items-start gap-3 px-2 py-3 text-left hover:bg-slate-50 dark:hover:bg-neutral-800 ${
                                    channel.title === 'I am an Instructor' ? 'bg-slate-50 dark:bg-neutral-800/60' : ''
                                }`}
                            >
                                <div className="text-blue dark:text-blue-400 flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-100 dark:bg-sky-950/40">
                                    <UserRound className="size-5" />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-semibold text-slate-800 dark:text-neutral-200">{channel.title}</div>
                                    <p className="truncate text-xs text-slate-400 dark:text-neutral-500">{channel.preview}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                    <div className="border-t border-slate-100 dark:border-neutral-800 py-4 text-center text-[11px] text-slate-400 dark:text-neutral-500">
                        Powered by <span className="font-semibold text-emerald-500">Freshchat</span>
                    </div>
                </aside>

                <button
                    type="button"
                    className="absolute right-8 bottom-8 flex size-14 items-center justify-center rounded-xl bg-[#071944] text-white shadow-lg"
                    aria-label="Open support chat"
                >
                    <MessageCircle className="size-6" />
                </button>
            </div>
        </InstructorClassroomLayout>
    );
}
