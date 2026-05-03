import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { ForumTopic, Section, User } from '@/types';
import { Form, usePage } from '@inertiajs/react';
import { MessageSquareText, Send } from 'lucide-react';
import { useMemo, useState } from 'react';

interface StudentForumPageProps {
    section: Section;
    forumTopics: ForumTopic[];
}

function formatDate(value?: string | null) {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function StudentForumPage({ section, forumTopics }: StudentForumPageProps) {
    const href = `/lms/classes/${section.section_id}/forum`;
    const { auth } = usePage<{ auth: { user: User } }>().props;
    const [activeTopicId, setActiveTopicId] = useState<number | null>(forumTopics[0]?.forum_topic_id ?? null);
    const activeTopic = useMemo(
        () => forumTopics.find((topic) => topic.forum_topic_id === activeTopicId) ?? forumTopics[0],
        [activeTopicId, forumTopics],
    );

    return (
        <StudentClassroomLayout section={section} title="Forum" titleHref={href}>
            <div className="grid min-h-[640px] gap-4 p-5 lg:grid-cols-[18rem_1fr]">
                <div className="rounded-lg bg-slate-100 p-3 shadow-sm">
                    <h2 className="px-2 py-2 text-sm font-semibold uppercase text-slate-800">Topics</h2>
                    <div className="space-y-2">
                        {forumTopics.length === 0 ? (
                            <p className="px-2 py-8 text-center text-sm text-slate-400">No forum topics yet.</p>
                        ) : (
                            forumTopics.map((topic) => (
                                <button
                                    key={topic.forum_topic_id}
                                    type="button"
                                    onClick={() => setActiveTopicId(topic.forum_topic_id)}
                                    className={[
                                        'w-full rounded-md px-3 py-2 text-left text-sm transition',
                                        topic.forum_topic_id === activeTopic?.forum_topic_id
                                            ? 'bg-white text-slate-900 shadow-sm'
                                            : 'text-slate-600 hover:bg-white/70',
                                    ].join(' ')}
                                >
                                    <span className="block truncate font-medium">{topic.title}</span>
                                    <span className="text-xs text-slate-400">{topic.term} · Topic #{topic.topic_no}</span>
                                </button>
                            ))
                        )}
                    </div>
                </div>

                <div className="flex min-h-[32rem] flex-col rounded-lg bg-slate-100 shadow-sm">
                    {activeTopic ? (
                        <>
                            <div className="border-b border-slate-200 px-5 py-4">
                                <p className="text-xs text-slate-400">{activeTopic.term} · {formatDate(activeTopic.posted_at)}</p>
                                <h1 className="mt-1 font-semibold text-slate-800">{activeTopic.title}</h1>
                                {activeTopic.description && <p className="mt-2 text-sm text-slate-600">{activeTopic.description}</p>}
                            </div>

                            <div className="flex-1 space-y-3 overflow-auto p-5">
                                {(activeTopic.posts ?? []).length === 0 ? (
                                    <div className="flex h-full flex-col items-center justify-center text-slate-400">
                                        <MessageSquareText className="size-8" />
                                        <p className="mt-2 text-sm">Start the conversation.</p>
                                    </div>
                                ) : (
                                    activeTopic.posts?.map((post) => {
                                        const mine = post.user_id === auth.user.user_id;

                                        return (
                                            <div key={post.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`max-w-[75%] rounded-lg px-4 py-3 text-sm shadow-sm ${mine ? 'bg-blue text-white' : 'bg-white text-slate-700'}`}>
                                                    <p>{post.message}</p>
                                                    <p className={`mt-2 text-[11px] ${mine ? 'text-white/75' : 'text-slate-400'}`}>
                                                        {post.user?.name ?? 'Class member'} · {formatDate(post.created_at)}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>

                            <Form
                                action={`/lms/classes/${section.section_id}/forum/${activeTopic.forum_topic_id}/posts`}
                                method="post"
                                options={{ preserveScroll: true }}
                                className="border-t border-slate-200 p-4"
                            >
                                {({ processing, errors }) => (
                                    <div>
                                        <div className="flex gap-2">
                                            <input
                                                name="message"
                                                placeholder="Your message here..."
                                                className="h-10 flex-1 rounded-full border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue focus:ring-2 focus:ring-blue/15"
                                            />
                                            <Button type="submit" disabled={processing}>
                                                {processing ? <Spinner /> : <Send className="size-4" />}
                                                Send
                                            </Button>
                                        </div>
                                        <InputError message={errors.message} />
                                    </div>
                                )}
                            </Form>
                        </>
                    ) : (
                        <div className="flex flex-1 items-center justify-center text-sm text-slate-400">No forum topic selected.</div>
                    )}
                </div>
            </div>
        </StudentClassroomLayout>
    );
}
