import { useConfirmAction } from '@/components/context/confirm-action-context';
import { EmptyTableState } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { ForumPost, ForumTopic, Section } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { useEchoPresence } from '@laravel/echo-react';
import axios from 'axios';
import { Edit, MessageSquareText, Pin, Plus, Send, Trash2, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface InstructorForumPageProps {
    section: Section;
    sections: Section[];
    forumTopics: ForumTopic[];
}

type ForumPostEvent = {
    post: ForumPost;
};

function formatDate(value?: string | null) {
    if (!value) return '';
    const date = new Date(value);

    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function sortPosts(posts: ForumPost[]) {
    return [...posts].sort((a, b) => {
        const first = new Date(a.created_at ?? '').getTime() || 0;
        const second = new Date(b.created_at ?? '').getTime() || 0;

        return first === second ? a.id - b.id : first - second;
    });
}

function mergePost(posts: ForumPost[], post: ForumPost) {
    return sortPosts([...posts.filter((item) => item.id !== post.id), post]);
}

function ForumPostRealtimeListener({
    topicId,
    currentUserId,
    onPost,
}: {
    topicId: number;
    currentUserId: number;
    onPost: (post: ForumPost) => void;
}) {
    useEchoPresence<ForumPostEvent>(
        `forum-topic.${topicId}`,
        '.post.created',
        (event) => {
            if (event.post && event.post.user_id !== currentUserId) {
                onPost(event.post);
            }
        },
        [topicId, currentUserId, onPost],
    );

    return null;
}

export default function InstructorForumPage({ section, forumTopics }: InstructorForumPageProps) {
    const forumHref = `/instructor/classes/${section.section_id}/forum`;
    const { auth } = usePage<{ auth: { user: { user_id: number; name: string } } }>().props;
    const [activeTopicId, setActiveTopicId] = useState<number | null>(forumTopics[0]?.forum_topic_id ?? null);
    const [message, setMessage] = useState('');
    const [sendingCount, setSendingCount] = useState(0);
    const sending = sendingCount > 0;
    const [editingPostId, setEditingPostId] = useState<number | null>(null);
    const [editingMessage, setEditingMessage] = useState('');
    const [posts, setPosts] = useState<ForumPost[]>([]);
    const messageInputRef = useRef<HTMLInputElement>(null);
    const postsEndRef = useRef<HTMLDivElement>(null);
    const inFlightMessages = useRef<Set<string>>(new Set());

    const activeTopic = useMemo(
        () => forumTopics.find((topic) => topic.forum_topic_id === activeTopicId) ?? forumTopics[0],
        [activeTopicId, forumTopics],
    );

    const postsUrl = activeTopic ? `/instructor/classes/${section.section_id}/forum/${activeTopic.forum_topic_id}/posts` : null;

    const appendPost = useCallback((post: ForumPost) => {
        setPosts((current) => mergePost(current, post));
    }, []);

    const refreshPosts = useCallback(async () => {
        if (!postsUrl) return;

        const response = await axios.get<{ posts: ForumPost[] }>(postsUrl);
        setPosts(sortPosts(response.data.posts ?? []));
    }, [postsUrl]);

    useEffect(() => {
        setPosts(sortPosts(activeTopic?.posts ?? []));
        setEditingPostId(null);
        setEditingMessage('');
    }, [activeTopic]);

    useEffect(() => {
        if (!postsUrl) return;

        refreshPosts().catch(() => undefined);

        const interval = window.setInterval(() => {
            refreshPosts().catch(() => undefined);
        }, 3000);

        return () => window.clearInterval(interval);
    }, [postsUrl, refreshPosts]);

    useEffect(() => {
        postsEndRef.current?.scrollIntoView({ block: 'end' });
    }, [posts.length]);

    async function sendMessage() {
        const body = message.trim();

        if (!activeTopic || !postsUrl || !body) {
            return;
        }

        if (inFlightMessages.current.has(body)) {
            return;
        }

        inFlightMessages.current.add(body);

        const tempId = -Date.now();
        const optimisticPost: ForumPost = {
            id: tempId,
            forum_topic_id: activeTopic.forum_topic_id,
            user_id: auth.user.user_id,
            message: body,
            created_at: new Date().toISOString(),
            user: auth.user as ForumPost['user'],
        };

        setPosts((current) => [...current, optimisticPost]);
        setMessage('');
        setSendingCount((c) => c + 1);

        try {
            const response = await axios.post<ForumPost>(postsUrl, { message: body });

            setPosts((current) =>
                mergePost(
                    current.filter((post) => post.id !== tempId),
                    response.data,
                ),
            );
        } catch (error) {
            setPosts((current) => current.filter((post) => post.id !== tempId));
            console.error('Failed to send forum message:', error);
        } finally {
            setSendingCount((c) => Math.max(0, c - 1));
            inFlightMessages.current.delete(body);
            messageInputRef.current?.focus();
        }
    }

    async function saveEdit(postId: number) {
        if (!activeTopic) {
            return;
        }

        const body = editingMessage.trim();

        if (!body) {
            return;
        }

        const response = await axios.patch<ForumPost>(
            `/instructor/classes/${section.section_id}/forum/${activeTopic.forum_topic_id}/posts/${postId}`,
            {
                message: body,
            },
        );

        setPosts((current) => mergePost(current, response.data));
        setEditingPostId(null);
        setEditingMessage('');
    }

    const { setConfirmActionContent } = useConfirmAction();

    async function deletePost(postId: number) {
        if (!activeTopic) {
            return;
        }

        setConfirmActionContent({
            url: { url: `/instructor/classes/${section.section_id}/forum/${activeTopic.forum_topic_id}/posts/${postId}`, method: 'delete' },
            action: 'Delete',
            message: 'Delete this forum message?',
        });
    }

    return (
        <InstructorClassroomLayout section={section} title="Forum" titleHref={forumHref}>
            <div className="mt-5 grid gap-4 lg:grid-cols-[20rem_1fr]">
                <aside className="rounded-lg bg-slate-100 dark:bg-neutral-800 p-3 shadow-sm">
                    <div className="mb-3 flex items-center justify-between gap-2 px-2">
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-neutral-200 uppercase">Topics</h2>
                        <Button asChild size="sm">
                            <Link href={`${forumHref}/create`}>
                                <Plus className="size-4" />
                                Topic
                            </Link>
                        </Button>
                    </div>

                    <div className="space-y-2">
                        {forumTopics.length === 0 ? (
                            <EmptyTableState message="No forum topics yet." className="min-h-56 border-0 bg-transparent" />
                        ) : (
                            forumTopics.map((topic) => (
                                <button
                                    key={topic.forum_topic_id}
                                    type="button"
                                    onClick={() => setActiveTopicId(topic.forum_topic_id)}
                                    className={[
                                        'w-full rounded-md px-3 py-2 text-left text-sm transition',
                                        topic.forum_topic_id === activeTopic?.forum_topic_id
                                            ? 'bg-white dark:bg-neutral-900 text-slate-900 dark:text-neutral-100 shadow-sm'
                                            : 'text-slate-600 dark:text-neutral-400 hover:bg-white/70 dark:hover:bg-neutral-900/50',
                                    ].join(' ')}
                                >
                                    <span className="flex items-center gap-1.5 font-medium">
                                        {topic.is_pinned && <Pin className="size-3.5 shrink-0 rotate-45 fill-blue-600 text-blue-600" />}
                                        <span className="truncate">{topic.title}</span>
                                    </span>
                                    <span className="text-xs text-slate-400 dark:text-neutral-500">
                                        {topic.term} - {topic.posts?.length ?? 0} post(s)
                                    </span>
                                </button>
                            ))
                        )}
                    </div>
                </aside>

                <section className="me-5 flex min-h-[32rem] flex-col rounded-lg bg-slate-100 dark:bg-neutral-800 shadow-sm">
                    {activeTopic ? (
                        <>
                            <ForumPostRealtimeListener topicId={activeTopic.forum_topic_id} currentUserId={auth.user.user_id} onPost={appendPost} />

                            <header className="flex flex-col gap-3 border-b border-slate-200 dark:border-neutral-700 px-5 py-4 md:flex-row md:items-start md:justify-between">
                                <div>
                                    <p className="text-xs text-slate-400 dark:text-neutral-500">
                                        {activeTopic.term} - {formatDate(activeTopic.posted_at)}
                                    </p>
                                    <h1 className="mt-1 flex items-center gap-2 font-semibold text-slate-800 dark:text-neutral-105 text-slate-800 dark:text-neutral-100">
                                        {activeTopic.is_pinned && <Pin className="size-4 rotate-45 fill-blue-600 text-blue-600" />}
                                        {activeTopic.title}
                                    </h1>
                                    {activeTopic.description && <p className="mt-2 text-sm text-slate-600 dark:text-neutral-300">{activeTopic.description}</p>}
                                </div>
                                <div className="flex shrink-0 gap-2">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => {
                                            router.post(
                                                `/instructor/classes/${section.section_id}/forum/${activeTopic.forum_topic_id}/pin`,
                                                {},
                                                { preserveScroll: true },
                                            );
                                        }}
                                    >
                                        <Pin className={`size-4 ${activeTopic.is_pinned ? 'fill-blue-600 text-blue-600' : ''}`} />
                                        {activeTopic.is_pinned ? 'Unpin' : 'Pin'}
                                    </Button>
                                    <Button asChild size="sm" variant="outline">
                                        <Link href={`${forumHref}/${activeTopic.forum_topic_id}/edit`}>
                                            <Edit className="size-4" />
                                            Edit Topic
                                        </Link>
                                    </Button>
                                </div>
                            </header>

                            <div className="max-h-[calc(100vh-340px)] space-y-3 overflow-auto p-5">
                                {posts.length === 0 ? (
                                    <div className="flex h-full flex-col items-center justify-center text-slate-400 dark:text-neutral-500">
                                        <MessageSquareText className="size-8" />
                                        <p className="mt-2 text-sm">No posts yet.</p>
                                    </div>
                                ) : (
                                    posts.map((post) => {
                                        const mine = post.user_id === auth.user.user_id;

                                        return (
                                            <div key={post.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                                                <div
                                                    className={`max-w-[75%] rounded-lg px-4 py-3 text-sm shadow-sm ${mine ? 'bg-blue dark:bg-blue-900 text-white' : 'bg-white dark:bg-neutral-900 text-slate-700 dark:text-neutral-200'}`}
                                                >
                                                    <p className={`text-[11px] font-semibold uppercase ${mine ? 'text-white/80 dark:text-neutral-300/80' : 'text-slate-400 dark:text-neutral-500'}`}>
                                                        {post.user?.name ?? 'Class member'}
                                                    </p>

                                                    {editingPostId === post.id ? (
                                                        <div className="mt-2 space-y-2">
                                                            <textarea
                                                                value={editingMessage}
                                                                onChange={(event) => setEditingMessage(event.target.value)}
                                                                className="min-h-20 w-full rounded border border-slate-200 dark:border-neutral-800 px-3 py-2 text-sm text-slate-800 dark:text-neutral-200 bg-white dark:bg-neutral-950"
                                                            />
                                                            <div className="flex justify-end gap-2">
                                                                <Button
                                                                    size="sm"
                                                                    type="button"
                                                                    variant="outline"
                                                                    onClick={() => setEditingPostId(null)}
                                                                >
                                                                    <X className="size-3" />
                                                                    Cancel
                                                                </Button>
                                                                <Button size="sm" type="button" onClick={() => saveEdit(post.id)}>
                                                                    Save
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <p className="mt-1 whitespace-pre-wrap">{post.message}</p>
                                                    )}

                                                    <p className={`mt-2 text-[11px] ${mine ? 'text-white/75 dark:text-neutral-300/75' : 'text-slate-400 dark:text-neutral-500'}`}>
                                                        {formatDate(post.created_at)}
                                                    </p>

                                                    {editingPostId !== post.id && (
                                                        <div className="mt-2 flex justify-end gap-1">
                                                            <Button
                                                                size="sm"
                                                                type="button"
                                                                variant="ghost"
                                                                className={mine ? 'text-white hover:text-neutral-200' : ''}
                                                                onClick={() => {
                                                                    setEditingPostId(post.id);
                                                                    setEditingMessage(post.message);
                                                                }}
                                                            >
                                                                <Edit className="size-3" />
                                                                Edit
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                type="button"
                                                                variant="ghost"
                                                                className={mine ? 'text-white hover:text-rose-200 dark:hover:text-rose-400' : 'text-rose-600 dark:text-rose-450'}
                                                                onClick={() => deletePost(post.id)}
                                                            >
                                                                <Trash2 className="size-3" />
                                                                Delete
                                                            </Button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                                <div ref={postsEndRef} />
                            </div>

                            {activeTopic.status === 'closed' ? (
                                <div className="border-t border-slate-200 dark:border-neutral-700 p-4 text-sm text-slate-500 dark:text-neutral-400">This topic is closed.</div>
                            ) : (
                                <div className="border-t border-slate-200 dark:border-neutral-700 p-4">
                                    <div className="flex gap-2">
                                        <Input
                                            ref={messageInputRef}
                                            value={message}
                                            onChange={(event) => setMessage(event.target.value)}
                                            onKeyDown={(event) => {
                                                if (event.key === 'Enter' && !event.shiftKey) {
                                                    event.preventDefault();
                                                    sendMessage();
                                                }
                                            }}
                                            placeholder="Type your message here..."
                                            className="focus-within:ring-blue/15 h-10 flex-1 rounded-full border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 text-sm shadow-none"
                                        />
                                        <Button type="button" onClick={sendMessage}>
                                            <Send className="size-4" /> Send
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <EmptyTableState message="No forum topic selected." className="flex-1 border-0 bg-transparent" />
                    )}
                </section>
            </div>
        </InstructorClassroomLayout>
    );
}
