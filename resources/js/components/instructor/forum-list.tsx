import { EmptyTableState } from '@/components/empty-table-state';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { ForumTopic, Section } from '@/types';
import { Link } from '@inertiajs/react';
import { Copy, MessageSquareText, Pencil, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useConfirmAction } from '../context/confirm-action-context';
import { CopyClassworkDialog } from './copy-classwork-dialog';

interface ForumListProps {
    forumTopics: ForumTopic[];
    sections: Section[];
    section: Section;
}

function formatDate(value?: string | null) {
    if (!value) {
        return 'No date set';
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

function forumSummary(forumTopic: ForumTopic) {
    return (forumTopic.description ?? '').replace(/<[^>]*>/g, '').trim() || 'No description added yet.';
}

function statusLabel(value?: string | null) {
    return value ? value.charAt(0).toUpperCase() + value.slice(1) : 'Draft';
}

export function ForumList({ forumTopics, sections, section }: ForumListProps) {
    const [copyTopic, setCopyTopic] = useState<ForumTopic | null>(null);
    const baseHref = `/instructor/classes/${section.section_id}/forum`;

    const { setConfirmActionContent } = useConfirmAction();

    const groupedTopics = useMemo(() => {
        return forumTopics.reduce<Record<string, ForumTopic[]>>((groups, forumTopic) => {
            const termName = forumTopic.term ?? 'Preliminaries';
            groups[termName] = groups[termName] ?? [];
            groups[termName].push(forumTopic);
            return groups;
        }, {});
    }, [forumTopics]);

    function deleteTopic(forumTopic: ForumTopic) {
        setConfirmActionContent({
            url: { url: route('forum-topics.destroy', forumTopic.forum_topic_id), method: 'delete' },
            action: 'Delete',
            message: `Delete "${forumTopic.title}"?`,
        });
    }

    return (
        <div className="relative min-h-[640px] rounded-sm bg-white/70 dark:bg-neutral-900/70 pb-24 shadow-sm">
            {forumTopics.length === 0 ? (
                <EmptyTableState message="No forum topics found." />
            ) : (
                <div className="space-y-8 px-4 py-6 md:px-10">
                    {Object.entries(groupedTopics).map(([termName, termTopics]) => (
                        <section key={termName}>
                            <div className="mb-3 bg-slate-100 dark:bg-neutral-800 px-4 py-3 text-center text-lg font-semibold text-slate-900 dark:text-neutral-100">{termName}</div>
                            <div className="space-y-4">
                                {termTopics.map((forumTopic) => (
                                    <article
                                        key={forumTopic.forum_topic_id}
                                        className="flex flex-col gap-4 bg-white dark:bg-neutral-950 p-4 shadow-sm md:flex-row md:items-center"
                                    >
                                        <div className="flex h-28 w-36 shrink-0 items-center justify-center rounded-sm bg-slate-100 dark:bg-neutral-900">
                                            <div className="rounded-sm bg-white dark:bg-neutral-950 px-5 py-4 text-center shadow-sm dark:shadow-neutral-900">
                                                <MessageSquareText className="mx-auto size-8 text-slate-400 dark:text-neutral-500" />
                                                <div className="mt-1 text-[11px] font-bold text-slate-500 dark:text-neutral-400 uppercase">Forum</div>
                                            </div>
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-bold text-slate-900 dark:text-neutral-300">Topic {forumTopic.topic_no}</p>
                                            <h3 className="mt-1 text-base font-medium text-slate-800 dark:text-neutral-200">{forumTopic.title}</h3>
                                            <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-neutral-400">{forumSummary(forumTopic)}</p>
                                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                                <span className="text-sm text-slate-500 dark:text-neutral-400">Closes: {formatDate(forumTopic.closes_at)}</span>
                                                <Badge className="border-transparent bg-[#00443f] text-white hover:bg-[#00443f]">
                                                    {statusLabel(forumTopic.status)}
                                                </Badge>
                                            </div>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2 self-end md:self-center">
                                            <button
                                                type="button"
                                                title="Copy forum topic"
                                                onClick={() => setCopyTopic(forumTopic)}
                                                className={cn(
                                                    'bg-blue hover:bg-blue/90 flex size-8 items-center justify-center rounded-full text-white shadow-sm',
                                                )}
                                            >
                                                <Copy className="size-4" />
                                            </button>
                                            <Link
                                                href={`${baseHref}/${forumTopic.forum_topic_id}/edit`}
                                                title="Edit forum topic"
                                                className="flex size-8 items-center justify-center rounded-full bg-amber-400 text-white shadow-sm hover:bg-amber-500"
                                            >
                                                <Pencil className="size-4" />
                                            </Link>
                                            <button
                                                type="button"
                                                title="Delete forum topic"
                                                onClick={() => deleteTopic(forumTopic)}
                                                className="bg-red hover:bg-red/90 flex size-8 items-center justify-center rounded-full text-white shadow-sm"
                                            >
                                                <Trash2 className="size-4" />
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            )}

            <Link
                href={`${baseHref}/create`}
                className="bg-blue hover:bg-red absolute bottom-8 left-5 flex size-12 items-center justify-center rounded-full text-white shadow-lg"
                aria-label="Add forum topic"
            >
                <Plus className="size-6" />
            </Link>

            {copyTopic && (
                <CopyClassworkDialog
                    dialogTitle="COPY FORUM TOPIC"
                    itemTitle={copyTopic.title}
                    copyLabel="Forum Topic"
                    routeName="forum-topics.copy"
                    routeId={copyTopic.forum_topic_id}
                    sections={sections}
                    currentSectionId={section.section_id}
                    onOpenChange={(open) => !open && setCopyTopic(null)}
                />
            )}
        </div>
    );
}
