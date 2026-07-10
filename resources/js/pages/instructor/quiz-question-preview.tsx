import { useConfirmAction } from '@/components/context/confirm-action-context';
import { EmptyTableState } from '@/components/empty-table-state';
import { Button } from '@/components/ui/button';
import { OPTION_LABELS, QUESTION_TYPES } from '@/lib/utils';
import { destroy } from '@/routes/quiz-questions';
import { QuizQuestion } from '@/types';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';

export function QuestionPreview({
    questions,
    onDelete,
    onMove,
}: {
    questions: QuizQuestion[];
    onDelete: (question: QuizQuestion) => void;
    onMove?: (question: QuizQuestion, direction: 'up' | 'down') => void;
}) {
    const { setConfirmActionContent } = useConfirmAction();

    if (questions.length === 0) {
        return <EmptyTableState message="No questions added yet." />;
    }

    return (
        <div className="space-y-2">
            {questions.map((question, index) => {
                const type = QUESTION_TYPES.find((item) => item.value === question.question_type);

                return (
                    <article key={question.quiz_question_id} className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3">
                        <div className="flex min-w-0 gap-3">
                            <span className="mt-0.5 w-5 shrink-0 text-xs text-slate-400 dark:text-neutral-500">{index + 1}</span>

                            <div className="min-w-0 text-sm">
                                <div className="mb-1 flex flex-wrap items-center gap-2">
                                    <span className="rounded bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 text-[11px] font-semibold text-slate-500 dark:text-neutral-400 uppercase">
                                        {type?.label ?? question.question_type}
                                    </span>
                                    <span className="text-xs text-slate-400 dark:text-neutral-550">{Number(question.points).toLocaleString()} pts</span>
                                </div>
                                <p className="font-medium text-slate-800 dark:text-neutral-200">{question.question_text}</p>

                                <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-400 dark:text-neutral-550">
                                    {question.media_original_name && <span>Attachment: {question.media_original_name}</span>}

                                    {question.max_words && <span>Word limit: {question.max_words}</span>}
                                </div>

                                {question.options?.length ? (
                                    <div className="mt-3 grid gap-1 text-xs text-slate-600 dark:text-neutral-350 sm:grid-cols-2">
                                        {question.options.map((option, optionIndex) => (
                                            <p key={`${question.quiz_question_id}-${optionIndex}`} className="min-w-[10rem]">
                                                <span className="font-semibold">{OPTION_LABELS[optionIndex] ?? optionIndex + 1}.</span> {option}
                                            </p>
                                        ))}
                                    </div>
                                ) : null}

                                {question.answer_key?.length ? (
                                    <p className="mt-2 text-xs font-medium text-[#00443f] dark:text-emerald-400 font-semibold">Answer: {question.answer_key.join(', ')}</p>
                                ) : null}
                            </div>
                        </div>

                        <div className="flex shrink-0 gap-2">
                            <Button type="button" variant="outline" tooltip="Move up" disabled={index === 0} onClick={() => onMove?.(question, 'up')}>
                                <ArrowUp className="size-4" />
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                tooltip="Move down"
                                disabled={index === questions.length - 1}
                                onClick={() => onMove?.(question, 'down')}
                            >
                                <ArrowDown className="size-4" />
                            </Button>
                            <Button
                                onClick={() => {
                                    setConfirmActionContent({
                                        url: destroy(question.quiz_question_id),
                                        message: 'Are you sure you want to delete this question?',
                                        action: 'Delete',
                                    });
                                }}
                                variant="destructive"
                                tooltip="Delete question"
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
