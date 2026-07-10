import { useConfirmAction } from '@/components/context/confirm-action-context';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import StudentClassroomLayout from '@/layouts/student-classroom-layout';
import type { Quiz, QuizQuestion, QuizResponse, Section } from '@/types';
import type { FormComponentRef } from '@inertiajs/core';
import { Form, router } from '@inertiajs/react';
import { AlertCircle, CalendarClock, CalendarDays, Check, CheckCircle2, Clock, FileText, Flag, Trophy, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface StudentQuizDetailPageProps {
    section: Section;
    quiz: Quiz;
    questions: QuizQuestion[];
    response?: QuizResponse | null;
    attemptsCount: number;
    assessmentType: string;
    title: string;
    timeLimitSeconds?: number | null;
    startedAt?: string | null;
    quizWindow?: {
        state: 'open' | 'not_open' | 'closed' | string;
        is_open: boolean;
        message?: string | null;
        opens_at?: string | null;
        closes_at?: string | null;
    };
    draftAnswers?: Record<string, any> | null;
    draftUpdatedAt?: string | null;
}

function formatDate(value?: string | null) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
          });
}

function cleanText(value?: string | null) {
    return value?.replace(/<[^>]+>/g, '').trim() || 'No instructions provided.';
}

function totalPoints(questions: QuizQuestion[]) {
    return questions.reduce((sum, q) => sum + Number(q.points ?? 0), 0);
}

function formatSeconds(secs: number): string {
    const s = Math.max(0, Math.floor(secs));
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    const mm = m % 60;
    const ss = s % 60;
    if (h > 0) return `${h}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
    return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

function formatDuration(secs: number): string {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    if (m > 0 && s > 0) return `${m}m ${s}s`;
    if (m > 0) return `${m}m`;
    return `${s}s`;
}

// ─── Question Type Label ──────────────────────────────────────────────────────

function questionTypeLabel(type: string) {
    return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

// ─── Question Input ───────────────────────────────────────────────────────────

function QuestionInput({ question, disabled, value }: { question: QuizQuestion; disabled?: boolean; value?: any }) {
    const fieldName = `answers[${question.quiz_question_id}]`;

    if (question.question_type === 'multiple_choice') {
        return (
            <div className="space-y-2">
                {(question.options ?? []).map((option, index) => {
                    const isChecked = value === option;
                    return (
                        <label
                            key={`${question.quiz_question_id}-${index}`}
                            className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                        >
                            <input
                                name={fieldName}
                                type="radio"
                                value={option}
                                disabled={disabled}
                                defaultChecked={isChecked}
                                className="size-4 accent-blue-600"
                            />
                            {option}
                        </label>
                    );
                })}
            </div>
        );
    }

    if (question.question_type === 'enumeration') {
        const count = Math.max(1, question.answer_key?.length ?? 3);
        return (
            <div className="space-y-2">
                {Array.from({ length: count }).map((_, index) => {
                    const itemVal = Array.isArray(value) ? value[index] : '';
                    return (
                        <Input
                            key={`${question.quiz_question_id}-${index}`}
                            name={`${fieldName}[]`}
                            placeholder={`Answer ${index + 1}`}
                            disabled={disabled}
                            defaultValue={itemVal ?? ''}
                            className="h-10 w-full border-slate-200 bg-white shadow-none focus-within:ring-blue-500/15 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
                        />
                    );
                })}
            </div>
        );
    }

    if (question.question_type === 'essay') {
        return (
            <textarea
                name={fieldName}
                rows={6}
                disabled={disabled}
                placeholder="Type your answer here..."
                defaultValue={value ?? ''}
                className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:focus:border-blue-500"
            />
        );
    }

    return (
        <Input
            name={fieldName}
            disabled={disabled}
            placeholder="Type your answer here..."
            defaultValue={value ?? ''}
            className="h-10 w-full border-slate-200 bg-white shadow-none focus-within:ring-blue-500/15 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
        />
    );
}

// ─── Timer Banner ─────────────────────────────────────────────────────────────

function TimerBanner({ remainingSeconds, timedOut }: { remainingSeconds: number; timedOut: boolean }) {
    const isWarning = remainingSeconds <= 300 && remainingSeconds > 60;
    const isCritical = remainingSeconds <= 60;

    if (timedOut) {
        return (
            <div className="sticky top-0 z-50 flex items-center justify-center gap-2 bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md">
                <AlertCircle className="size-4 shrink-0" />
                Time's up! Submitting your answers…
            </div>
        );
    }

    return (
        <div
            className={[
                'sticky top-0 z-50 flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold shadow-sm transition-colors',
                isCritical ? 'animate-pulse bg-red-600 text-white' : isWarning ? 'bg-amber-400 text-amber-900' : 'bg-slate-800 text-white',
            ].join(' ')}
        >
            <Clock className="size-4 shrink-0" />
            Time remaining: <span className="tabular-nums">{formatSeconds(remainingSeconds)}</span>
        </div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function StudentQuizDetailPage({
    section,
    quiz,
    questions,
    response,
    attemptsCount,
    assessmentType,
    title,
    timeLimitSeconds,
    startedAt: initialStartedAt,
    quizWindow,
    draftAnswers,
    draftUpdatedAt,
}: StudentQuizDetailPageProps) {
    const href = `/lms/classes/${section.section_id}/${assessmentType}`;
    const allowedAttempts = Math.max(1, Number(quiz.attempts_allowed ?? 1));
    const windowOpen = quizWindow?.is_open ?? true;
    const canAnswer = windowOpen && attemptsCount < allowedAttempts && questions.length > 0;

    const points = Number(quiz.total_points ?? totalPoints(questions));
    const isTimed = canAnswer && !!timeLimitSeconds;
    const formRef = useRef<FormComponentRef>(null);
    const timedOutRef = useRef<HTMLInputElement>(null);
    const questionRefs = useRef<(HTMLElement | null)[]>([]);

    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [initialAnswers, setInitialAnswers] = useState<Record<string, any>>(() => draftAnswers ?? {});
    const [answersState, setAnswersState] = useState<Record<string, any>>(() => draftAnswers ?? {});
    const [formKey, setFormKey] = useState(0);

    const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(() => {
        const set = new Set<number>();
        if (draftAnswers) {
            questions.forEach((q, index) => {
                const ans = draftAnswers[q.quiz_question_id];
                if (ans !== undefined && ans !== null) {
                    if (Array.isArray(ans)) {
                        const hasVal = ans.some((val) => String(val).trim().length > 0);
                        if (hasVal) set.add(index);
                    } else if (String(ans).trim().length > 0) {
                        set.add(index);
                    }
                }
            });
        }
        return set;
    });

    const [remainingSeconds, setRemainingSeconds] = useState<number | null>(() => {
        if (!isTimed || !timeLimitSeconds) return null;
        if (initialStartedAt) {
            const elapsed = (Date.now() - new Date(initialStartedAt).getTime()) / 1000;
            return Math.max(0, timeLimitSeconds - elapsed);
        }
        return null;
    });

    const [startedAt, setStartedAt] = useState<string | null>(initialStartedAt ?? null);
    const [timedOut, setTimedOut] = useState(false);
    const [starting, setStarting] = useState(false);

    const { setConfirmActionContent } = useConfirmAction();

    // Time used if submitted

    console.log(response as any);
    const timeUsed = (response as any)?.time_used_seconds != null ? formatDuration(Number((response as any).time_used_seconds)) : null;

    const scorePercentage = response?.score != null && points > 0 ? Math.round((Number(response.score) / points) * 100) : null;

    const startAttempt = useCallback(async () => {
        if (!isTimed || startedAt || starting) return;
        setStarting(true);
        try {
            const res = await fetch(`/lms/classes/${section.section_id}/${assessmentType}/${quiz.quiz_id}/start`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-XSRF-TOKEN': decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? ''),
                },
            });
            if (res.ok) {
                const data: { started_at: string } = await res.json();
                setStartedAt(data.started_at);
                const elapsed = (Date.now() - new Date(data.started_at).getTime()) / 1000;
                setRemainingSeconds(Math.max(0, timeLimitSeconds! - elapsed));
            }
        } catch {
            // Silently fail
        } finally {
            setStarting(false);
        }
    }, [isTimed, startedAt, starting, section.section_id, assessmentType, quiz.quiz_id, timeLimitSeconds]);

    useEffect(() => {
        if (isTimed && !startedAt) startAttempt();
    }, [isTimed, startedAt, startAttempt]);

    useEffect(() => {
        if (!isTimed || remainingSeconds === null) return;
        if (remainingSeconds <= 0) {
            if (!timedOut) {
                setTimedOut(true);
                if (timedOutRef.current) timedOutRef.current.value = '1';
                setTimeout(() => formRef.current?.submit(), 300);
            }
            return;
        }
        const id = setInterval(() => {
            setRemainingSeconds((prev) => {
                if (prev === null) return null;
                const next = prev - 1;
                if (next <= 0) {
                    clearInterval(id);
                    return 0;
                }
                return next;
            });
        }, 1000);
        return () => clearInterval(id);
    }, [isTimed, remainingSeconds, timedOut]);

    // Periodically sync stored local answers to the server every 30 seconds
    useEffect(() => {
        if (!canAnswer) return;

        const intervalId = setInterval(async () => {
            const localAnswersStr = localStorage.getItem(`quiz_draft_answers_${quiz.quiz_id}`);
            if (!localAnswersStr) return;

            try {
                const localAnswers = JSON.parse(localAnswersStr);
                if (Object.keys(localAnswers).length === 0) return;

                await fetch(`/lms/classes/${section.section_id}/${assessmentType}/${quiz.quiz_id}/draft`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-XSRF-TOKEN': decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? ''),
                    },
                    body: JSON.stringify({ answers: localAnswers }),
                });
            } catch (err) {
                console.error('Failed to sync draft to server:', err);
            }
        }, 30000); // 30 seconds

        return () => clearInterval(intervalId);
    }, [quiz.quiz_id, section.section_id, assessmentType, canAnswer]);

    // Auto-restore the newest draft (local vs server) on mount — no user prompt
    useEffect(() => {
        if (!canAnswer) return;

        const localAnswersStr = localStorage.getItem(`quiz_draft_answers_${quiz.quiz_id}`);
        const localTimeStr = localStorage.getItem(`quiz_draft_timestamp_${quiz.quiz_id}`);

        if (localAnswersStr && localTimeStr) {
            try {
                const localAnswers = JSON.parse(localAnswersStr);
                const localTime = Number(localTimeStr);
                const serverTime = draftUpdatedAt ? new Date(draftUpdatedAt).getTime() : 0;

                // Use local draft if it's newer and has content
                if (localTime > serverTime + 2000 && Object.keys(localAnswers).length > 0) {
                    setInitialAnswers(localAnswers);
                    setAnswersState(localAnswers);

                    // Recompute answered questions set
                    const set = new Set<number>();
                    questions.forEach((q, index) => {
                        const ans = localAnswers[q.quiz_question_id];
                        if (ans !== undefined && ans !== null) {
                            if (Array.isArray(ans)) {
                                if (ans.some((val) => String(val).trim().length > 0)) set.add(index);
                            } else if (String(ans).trim().length > 0) {
                                set.add(index);
                            }
                        }
                    });
                    setAnsweredQuestions(set);
                    setFormKey((prev) => prev + 1);

                    // Sync restored local answers to server
                    fetch(`/lms/classes/${section.section_id}/${assessmentType}/${quiz.quiz_id}/draft`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-XSRF-TOKEN': decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? ''),
                        },
                        body: JSON.stringify({ answers: localAnswers }),
                    }).catch((err) => console.error('Failed to sync restored answers to server:', err));
                } else {
                    // Server draft is newer or local is stale — clean up
                    localStorage.removeItem(`quiz_draft_answers_${quiz.quiz_id}`);
                    localStorage.removeItem(`quiz_draft_timestamp_${quiz.quiz_id}`);
                }
            } catch (e) {
                console.error('Error checking local draft answers:', e);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Clear localStorage drafts when the quiz is submitted or completed
    useEffect(() => {
        if (response) {
            localStorage.removeItem(`quiz_draft_answers_${quiz.quiz_id}`);
            localStorage.removeItem(`quiz_draft_timestamp_${quiz.quiz_id}`);
        }
    }, [response, quiz.quiz_id]);

    // Scroll to question
    function scrollToQuestion(index: number) {
        setCurrentQuestion(index);
        questionRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Track answered state via change events on the form
    function handleFormChange(e: React.FormEvent<HTMLFormElement>) {
        const target = e.target as HTMLInputElement | HTMLTextAreaElement;
        const name = target.name ?? '';
        // answers[id] or answers[id][]
        const match = name.match(/^answers\[(\d+)\]/);
        if (!match) return;
        const qId = Number(match[1]);
        const qIndex = questions.findIndex((q) => q.quiz_question_id === qId);
        if (qIndex === -1) return;
        const hasValue = 'value' in target && String(target.value).trim().length > 0;
        setAnsweredQuestions((prev) => {
            const next = new Set(prev);
            if (hasValue) next.add(qIndex);
            else next.delete(qIndex);
            return next;
        });

        // Get updated answers
        const currentAnswers = getFormAnswers();

        // Save to localStorage instantly
        localStorage.setItem(`quiz_draft_answers_${quiz.quiz_id}`, JSON.stringify(currentAnswers));
        localStorage.setItem(`quiz_draft_timestamp_${quiz.quiz_id}`, String(Date.now()));

        // Update answersState
        setAnswersState(currentAnswers);
    }

    const answeredCount = answeredQuestions.size;

    const getFormAnswers = () => {
        const formEl = document.getElementById('quiz-form') as HTMLFormElement | null;
        if (!formEl) return {};
        const formData = new FormData(formEl);
        const answers: Record<string, any> = {};

        for (const [key, value] of formData.entries()) {
            const match = key.match(/^answers\[(\d+)\](.*)/);
            if (match) {
                const qId = match[1];
                const suffix = match[2];

                if (suffix === '[]') {
                    if (!answers[qId]) {
                        answers[qId] = [];
                    }
                    answers[qId].push(value);
                } else {
                    answers[qId] = value;
                }
            }
        }
        return answers;
    };

    const triggerCustomConfirmation = () => {
        const unanswered = questions.length - answeredCount;
        let msg = 'Are you sure you want to submit your answers?';
        if (unanswered > 0) {
            msg += ` You have ${unanswered} unanswered ${unanswered === 1 ? 'question' : 'questions'}.`;
        }

        setConfirmActionContent({
            url: {
                url: `/lms/classes/${section.section_id}/${assessmentType}/${quiz.quiz_id}`,
                method: 'post',
            },
            action: 'Submit',
            message: msg,
            data: {
                answers: getFormAnswers(),
                timed_out: timedOutRef.current?.value ?? '0',
            },
        });
    };

    const handleFormSubmit = (e?: React.SyntheticEvent) => {
        if (e) e.preventDefault();
        if (timedOut) {
            formRef.current?.submit();
            return;
        }
        triggerCustomConfirmation();
    };

    // If submitted, all questions are "answered" for the nav display
    const isAnswered = (index: number) => (response ? true : answeredQuestions.has(index));

    return (
        <StudentClassroomLayout section={section} title={title} titleHref={href} actionTitle="Details">
            {/* ── Timer Banner ── */}
            {isTimed && remainingSeconds !== null && <TimerBanner remainingSeconds={remainingSeconds} timedOut={timedOut} />}

            <div className="flex flex-col p-5 pb-6">
                {/* Top bar */}
                <div className="mb-6 flex justify-between gap-5">
                    {/* Title block */}
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{quiz.title}</h1>
                    </div>

                    <Button
                        variant="outline"
                        onClick={() => router.visit(route('student.classes.assessments.index', [section.section_id, assessmentType]))}
                    >
                        <X className="size-4" />
                    </Button>
                </div>

                {/* ── 2-Column Layout ── */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_350px]">
                    {/* ── LEFT COLUMN ── */}
                    <div className="min-w-0 space-y-5">
                        {/* Meta cards */}
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-2">
                            {/* Release */}
                            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                                <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/30">
                                    <CalendarDays className="size-4 text-blue-500" />
                                </div>
                                <div className="min-w-0">
                                    <p className="mb-1 text-xs text-slate-400">Release</p>
                                    <p className="text-xs font-semibold text-slate-800 dark:text-neutral-200">{formatDate(quiz.opens_at)}</p>
                                </div>
                            </div>

                            {/* Deadline */}
                            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                                <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-green-50 dark:bg-green-950/30">
                                    <CalendarClock className="size-4 text-green-500" />
                                </div>
                                <div className="min-w-0">
                                    <p className="mb-1 text-xs text-slate-400">Deadline</p>
                                    <p className="text-xs font-semibold text-slate-800 dark:text-neutral-200">{formatDate(quiz.closes_at)}</p>
                                </div>
                            </div>

                            {/* Time Limit */}
                            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                                <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-yellow-50 dark:bg-yellow-950/30">
                                    <Clock className="size-4 text-yellow-500" />
                                </div>
                                <div>
                                    <p className="mb-1 text-xs text-slate-400">Time Limit</p>
                                    <p className="text-xs font-semibold text-slate-800 dark:text-neutral-200">
                                        {quiz.time_limit_minutes ? `${quiz.time_limit_minutes} mins` : 'No limit'}
                                    </p>
                                </div>
                            </div>

                            {/* Total Points */}
                            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                                <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-amber-50 dark:bg-amber-950/30">
                                    <Trophy className="size-4 text-amber-500" />
                                </div>
                                <div>
                                    <p className="mb-1 text-xs text-slate-400">Total Points</p>
                                    <p className="text-xs font-semibold text-slate-800 dark:text-neutral-200">{points} pts</p>
                                </div>
                            </div>
                        </div>

                        {/* Instructions card */}
                        <div className="flex-1 pt-3">
                            <div className="mb-4 flex items-center gap-2">
                                <div className="bg-blue/10 flex size-8 items-center justify-center rounded-lg dark:bg-blue-950/40">
                                    <FileText className="text-blue size-4" />
                                </div>
                                <h2 className="text-sm font-semibold tracking-wide text-slate-700 dark:text-neutral-300">Instructions</h2>
                            </div>
                            <p className="text-sm leading-relaxed whitespace-pre-line text-slate-700 dark:text-neutral-300">
                                {cleanText(quiz.instructions || quiz.description)}
                            </p>
                        </div>

                        {/* Submission status card (shown when submitted) */}
                        {response ? (
                            <div className="border-border overflow-hidden rounded-xl border bg-green-100 dark:bg-emerald-950/20">
                                {/* Header */}
                                <div className="border-border flex items-center justify-between px-3.5 py-2.5">
                                    <div className="flex items-center gap-2">
                                        <div className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-900/30">
                                            <Check className="size-3 text-emerald-600 dark:text-emerald-400" />
                                        </div>
                                        <span className="text-[13px] font-medium dark:text-emerald-400">{title} Submitted</span>
                                    </div>
                                    <span className="text-muted-foreground text-xs">{formatDate(response.created_at)}</span>
                                </div>

                                {/* Results Grid */}
                                <div className="grid grid-cols-3 gap-4 border-t border-slate-200 bg-white/50 px-3.5 py-3 dark:border-neutral-800 dark:bg-neutral-900/50">
                                    <div>
                                        <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">Score</p>
                                        <p className="mt-0.5 text-sm font-semibold text-slate-800 dark:text-neutral-200">
                                            {response.score ?? '-'} / {points}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">Percentage</p>
                                        <p className="mt-0.5 text-sm font-semibold text-slate-800 dark:text-neutral-200">
                                            {scorePercentage != null ? `${scorePercentage}%` : '-'}
                                        </p>
                                    </div>
                                    {timeUsed && (
                                        <div>
                                            <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">Time Used</p>
                                            <p className="mt-0.5 text-sm font-semibold text-slate-800 dark:text-neutral-200">{timeUsed}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : null}

                        {/* Timed attempt initializing */}
                        {isTimed && remainingSeconds === null && (
                            <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-400">
                                <Spinner />
                                Starting your timed attempt…
                            </div>
                        )}

                        {/* ── Questions ── */}
                        {!windowOpen && (
                            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-400">
                                {quizWindow?.message ?? 'This assessment is not currently open.'}
                            </div>
                        )}

                        <Form
                            key={formKey}
                            id="quiz-form"
                            action={`/lms/classes/${section.section_id}/${assessmentType}/${quiz.quiz_id}`}
                            method="post"
                            options={{ preserveScroll: true }}
                            ref={formRef}
                            onChange={handleFormChange}
                            onSubmit={handleFormSubmit}
                        >
                            {({ processing, errors }) => (
                                <>
                                    <InputError message={errors.answers} />
                                    <input ref={timedOutRef} type="hidden" name="timed_out" value="0" />

                                    <div className="space-y-4">
                                        {questions.map((question, index) => (
                                            <article
                                                key={question.quiz_question_id}
                                                ref={(el) => {
                                                    questionRefs.current[index] = el;
                                                }}
                                                className="scroll-mt-4 rounded-xl border border-slate-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
                                            >
                                                {/* Question header */}
                                                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5 dark:border-neutral-800">
                                                    <span className="text-sm font-medium text-slate-700 dark:text-neutral-300">
                                                        Question {index + 1} of {questions.length}
                                                    </span>
                                                    <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-600 dark:bg-neutral-800 dark:text-neutral-400">
                                                        {question.points} pts
                                                    </span>
                                                </div>

                                                <div className="p-5">
                                                    {/* Question type badge */}
                                                    <span className="mb-3 inline-block rounded bg-blue-50 px-2 py-0.5 text-xs font-bold tracking-wide text-blue-600 uppercase dark:bg-blue-950/40 dark:text-blue-400">
                                                        {questionTypeLabel(question.question_type)}
                                                    </span>

                                                    {/* Question text */}
                                                    <p className="mb-4 text-sm leading-relaxed font-medium text-slate-800 dark:text-neutral-200">
                                                        {index + 1}. {question.question_text}
                                                    </p>

                                                    {question.media_url && (
                                                        <a
                                                            href={question.media_url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="mb-4 block text-sm text-blue-600 hover:underline"
                                                        >
                                                            Open attached media
                                                        </a>
                                                    )}

                                                    <QuestionInput
                                                        question={question}
                                                        disabled={!canAnswer}
                                                        value={initialAnswers[question.quiz_question_id]}
                                                    />
                                                </div>
                                            </article>
                                        ))}
                                    </div>

                                    {questions.length > 0 && (
                                        <div className="mt-5 flex justify-end">
                                            <Button
                                                type="button"
                                                disabled={processing || !canAnswer || (isTimed && remainingSeconds === null) || timedOut}
                                                onClick={handleFormSubmit}
                                            >
                                                {(processing || timedOut) && <Spinner />}
                                                {timedOut ? 'Submitting…' : canAnswer ? 'Submit Your Answers' : 'No Attempts Available'}
                                            </Button>
                                        </div>
                                    )}
                                </>
                            )}
                        </Form>
                    </div>

                    {/* ── RIGHT COLUMN — Sticky Sidebar ── */}
                    <div className="space-y-4">
                        <div className="sticky top-5 space-y-4">
                            {/* Quiz Navigation */}
                            <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                                <div className="border-b border-slate-100 px-4 py-3.5 dark:border-neutral-800">
                                    <h2 className="text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-neutral-300">
                                        {title} Navigation
                                    </h2>
                                </div>
                                <div className="space-y-4 p-4">
                                    {/* Progress */}
                                    <div>
                                        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500 dark:text-neutral-400">
                                            <span>
                                                Progress: {response ? questions.length : answeredCount} of {questions.length}
                                            </span>
                                            <span className="font-medium text-slate-700 dark:text-neutral-300">
                                                {questions.length > 0
                                                    ? Math.round(((response ? questions.length : answeredCount) / questions.length) * 100)
                                                    : 0}
                                                %
                                            </span>
                                        </div>
                                        <div className="dark:bg-neutral-850 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                                            <div
                                                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                                                style={{
                                                    width: `${
                                                        questions.length > 0
                                                            ? Math.round(((response ? questions.length : answeredCount) / questions.length) * 100)
                                                            : 0
                                                    }%`,
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Question number buttons */}
                                    <div className="flex flex-wrap gap-2">
                                        {questions.map((_, index) => {
                                            const answered = isAnswered(index);
                                            const isCurrent = currentQuestion === index;
                                            return (
                                                <button
                                                    key={index}
                                                    type="button"
                                                    onClick={() => scrollToQuestion(index)}
                                                    className={[
                                                        'flex size-9 items-center justify-center rounded-lg text-sm font-semibold transition-colors',
                                                        isCurrent
                                                            ? 'bg-blue-600 text-white ring-2 ring-blue-600 ring-offset-1'
                                                            : answered
                                                              ? 'bg-emerald-500 text-white'
                                                              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800',
                                                    ].join(' ')}
                                                >
                                                    {index + 1}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Legend */}
                                    <div>
                                        <p className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase dark:text-neutral-500">
                                            Legend
                                        </p>
                                        <div className="space-y-1.5">
                                            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-neutral-400">
                                                <span className="flex size-5 items-center justify-center rounded bg-emerald-500">
                                                    <CheckCircle2 className="size-3 text-white" />
                                                </span>
                                                Answered
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-neutral-400">
                                                <span className="flex size-5 items-center justify-center rounded border border-slate-300 bg-white dark:border-neutral-700 dark:bg-neutral-800" />
                                                Unanswered
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-neutral-400">
                                                <span className="flex size-5 items-center justify-center rounded bg-blue-600">
                                                    <span className="size-2 rounded-full bg-white" />
                                                </span>
                                                Current
                                            </div>
                                        </div>
                                    </div>

                                    {/* Finish Attempt Button */}
                                    {canAnswer && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (timedOut) {
                                                    formRef.current?.submit();
                                                } else {
                                                    triggerCustomConfirmation();
                                                }
                                            }}
                                            className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-blue-600 bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50 dark:border-blue-500 dark:bg-neutral-900 dark:text-blue-400 dark:hover:bg-neutral-800"
                                        >
                                            <Flag className="size-4" />
                                            Finish Attempt
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Quiz Summary (shown when submitted) */}
                            {response && (
                                <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                                    <div className="border-b border-slate-100 px-4 py-3 pt-4 dark:border-neutral-800">
                                        <h2 className="text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-neutral-300">
                                            {title} Summary
                                        </h2>
                                    </div>
                                    <div className="pt-2">
                                        <div className="flex items-center justify-between px-4 pb-3">
                                            <span className="text-xs text-slate-500 dark:text-neutral-400">Total Points</span>
                                            <span className="text-xs font-semibold text-slate-800 dark:text-neutral-200">{points} pts</span>
                                        </div>
                                        <div className="flex items-center justify-between px-4 pb-3">
                                            <span className="text-xs text-slate-500 dark:text-neutral-400">Your Score</span>
                                            <span className="text-xs font-semibold text-slate-800 dark:text-neutral-200">
                                                {response.score ?? '-'} / {points}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between px-4 pb-3">
                                            <span className="text-xs text-slate-500 dark:text-neutral-400">Percentage</span>
                                            <span className="text-xs font-semibold text-slate-800 dark:text-neutral-200">
                                                {scorePercentage != null ? `${scorePercentage}%` : '-'}
                                            </span>
                                        </div>
                                        {timeUsed && (
                                            <div className="flex items-center justify-between px-4 pb-3">
                                                <span className="dark:text-neutral-450 text-xs text-slate-500">Time Used</span>
                                                <span className="text-xs font-semibold text-slate-800 dark:text-neutral-200">{timeUsed}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </StudentClassroomLayout>
    );
}
