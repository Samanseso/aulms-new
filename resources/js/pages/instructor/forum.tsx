import InstructorClassroomLayout from '@/layouts/instructor-classroom-layout';
import type { ForumTopic, Section } from '@/types';
import { Send, UserRound } from 'lucide-react';
import { useState } from 'react';

interface InstructorForumPageProps {
    section: Section;
    sections: Section[];
    forumTopics: ForumTopic[];
}

function messageDate(value?: string | null) {
    if (!value) {
        return new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function InstructorForumPage({ section, forumTopics }: InstructorForumPageProps) {
    const forumHref = `/instructor/classes/${section.section_id}/forum`;
    const [draft, setDraft] = useState('');
    const [messages, setMessages] = useState(
        forumTopics.length
            ? forumTopics.slice(0, 3).map((topic, index) => ({
                  id: topic.forum_topic_id,
                  author: index % 2 === 0 ? 'ANGIE ALBA' : section.instructor?.first_name ?? 'INSTRUCTOR',
                  body: topic.title,
                  date: messageDate(topic.posted_at ?? topic.created_at),
                  mine: index % 2 === 1,
              }))
            : [
                  {
                      id: 1,
                      author: 'ANGIE ALBA',
                      body: 'Hello!',
                      date: messageDate(),
                      mine: false,
                  },
                  {
                      id: 2,
                      author: section.instructor?.first_name ?? 'INSTRUCTOR',
                      body: 'Hi, how may I help you?',
                      date: messageDate(),
                      mine: true,
                  },
              ],
    );

    function sendMessage() {
        const body = draft.trim();

        if (!body) {
            return;
        }

        setMessages((current) => [
            ...current,
            {
                id: Date.now(),
                author: section.instructor?.first_name ?? 'INSTRUCTOR',
                body,
                date: messageDate(),
                mine: true,
            },
        ]);
        setDraft('');
    }

    return (
        <InstructorClassroomLayout section={section} title="Forum" titleHref={forumHref}>
            <section className="min-h-[640px] bg-[#eaf5f2] px-5 py-6 shadow-sm">
                <div className="flex min-h-[420px] flex-col gap-5">
                    {messages.map((message) => (
                        <div key={message.id} className={message.mine ? 'flex justify-end' : 'flex justify-start'}>
                            <div className={`flex max-w-md items-start gap-3 ${message.mine ? 'flex-row-reverse' : ''}`}>
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm">
                                    <UserRound className="size-5" />
                                </div>
                                <div className={`rounded-sm px-5 py-4 shadow-sm ${message.mine ? 'bg-sky-200 text-slate-900' : 'bg-white text-slate-800'}`}>
                                    <div className="text-xs font-bold uppercase">{message.author}</div>
                                    <p className="mt-1 text-sm">{message.body}</p>
                                    <div className="mt-2 text-[10px] text-slate-500">{message.date}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex gap-2">
                    <input
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                sendMessage();
                            }
                        }}
                        placeholder="Type your message here..."
                        className="focus:border-blue focus:ring-blue/15 h-10 flex-1 rounded-sm border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2"
                    />
                    <button
                        type="button"
                        onClick={sendMessage}
                        className="bg-blue hover:bg-blue/90 flex h-10 w-12 items-center justify-center rounded-sm text-white"
                        aria-label="Send message"
                    >
                        <Send className="size-4" />
                    </button>
                </div>
            </section>
        </InstructorClassroomLayout>
    );
}
