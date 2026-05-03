
import { OPTION_LABELS, QUESTION_TYPES } from '@/lib/utils';
import { QuizQuestion } from '@/types';
import { Trash2 } from 'lucide-react';
import React from 'react'



export function QuestionPreview({
    questions,
    onDelete,
}: {
    questions: QuizQuestion[];
    onDelete: (question: QuizQuestion) => void;
}) {
    if (questions.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-16 text-slate-400">
                <p className="text-sm">No questions added yet.</p>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            {QUESTION_TYPES.map((type) => {
                const typeQuestions = questions.filter(
                    (question) => question.question_type === type.value,
                );

                if (typeQuestions.length === 0) return null;

                return (
                    <section key={type.value} className="space-y-2">
                        <div className="flex items-center justify-between rounded-lg bg-slate-100 px-4 py-3">
                            <h3 className="text-xs font-semibold uppercase text-slate-700">
                                {type.label}
                            </h3>

                            <div className="h-6 w-6 flex justify-center items-center rounded-full bg-blue/70 text-xs font-semibold text-white">
                                <span>
                                    {typeQuestions.length}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            {typeQuestions.map((question, index) => (
                                <article
                                    key={question.quiz_question_id}
                                    className="flex items-start justify-between gap-3 rounded-lg bg-white px-4 py-3 shadow-sm"
                                >
                                    <div className="flex min-w-0 gap-3">
                                        <span className="mt-0.5 w-5 shrink-0 text-xs text-slate-400">
                                            {index + 1}
                                        </span>

                                        <div className="min-w-0 text-sm">
                                            <p className="font-medium text-slate-800">
                                                {question.question_text}
                                            </p>

                                            <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-400">
                                                <span>{Number(question.points).toLocaleString()} pts</span>

                                                {question.media_original_name && (
                                                    <span>Attachment: {question.media_original_name}</span>
                                                )}

                                                {question.max_words && (
                                                    <span>Word limit: {question.max_words}</span>
                                                )}
                                            </div>

                                            {question.options?.length ? (
                                                <div className="mt-3 grid gap-1 text-xs text-slate-600 sm:grid-cols-2">
                                                    {question.options.map((option, optionIndex) => (
                                                        <p key={`${question.quiz_question_id}-${optionIndex}`} className='min-w-[10rem]'>
                                                            <span className="font-semibold">
                                                                {OPTION_LABELS[optionIndex] ?? optionIndex + 1}.
                                                            </span>{' '}
                                                            {option}
                                                        </p>
                                                    ))}
                                                </div>
                                            ) : null}

                                            {question.answer_key?.length ? (
                                                <p className="mt-2 text-xs font-medium text-[#00443f]">
                                                    Answer: {question.answer_key.join(', ')}
                                                </p>
                                            ) : null}
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => onDelete(question)}
                                        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-rose-500 text-white shadow-sm hover:bg-rose-600"
                                        title="Delete question"
                                    >
                                        <Trash2 className="size-4" />
                                    </button>
                                </article>
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}