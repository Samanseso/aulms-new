import QuizController from '@/actions/App/Http/Controllers/QuizController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { OPTION_LABELS, QUESTION_TYPES } from '@/lib/utils';
import { Form } from '@inertiajs/react';
import { Upload } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface CreateQuestionModalProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    quizId: number;
    questionNumber: number;
}

function TagButton({ label, onRemove }: { label: string; onRemove: () => void }) {
    return (
        <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center rounded-sm bg-blue hover:bg-blue/70 px-2 py-1 text-xs font-medium text-white"
            title={`Remove ${label}`}
        >
            {label}
        </button>
    );
}

export default function CreateQuestionModal({ open, setOpen, quizId, questionNumber }: CreateQuestionModalProps) {
    const [questionType, setQuestionType] = useState('multiple_choice');
    const [questionText, setQuestionText] = useState('');
    const [points, setPoints] = useState('');
    const [mediaFileName, setMediaFileName] = useState('');
    const [options, setOptions] = useState(['', '', '', '']);
    const [selectedChoice, setSelectedChoice] = useState('');
    const [identificationTags, setIdentificationTags] = useState<string[]>([]);
    const [identificationDraft, setIdentificationDraft] = useState('');
    const [enumerationRows, setEnumerationRows] = useState<string[][]>([[]]);
    const [maxWords, setMaxWords] = useState('');
    const [mediaInputKey, setMediaInputKey] = useState(0);
    const questionRoute = QuizController.storeQuestion(quizId);

    function resetQuestionForm() {
        setQuestionType('multiple_choice');
        setQuestionText('');
        setPoints('');
        setMediaFileName('');
        setOptions(['', '', '', '']);
        setSelectedChoice('');
        setIdentificationTags([]);
        setIdentificationDraft('');
        setEnumerationRows([[]]);
        setMaxWords('');
        setMediaInputKey((key) => key + 1);
    }

    function closeModal() {
        setOpen(false);
        resetQuestionForm();
    }

    function answerKeyForCurrentType() {
        if (questionType === 'multiple_choice') {
            return selectedChoice ? [selectedChoice] : [];
        }

        if (questionType === 'identification') {
            return identificationTags;
        }

        if (questionType === 'enumeration') {
            return enumerationRows.flat();
        }

        return [];
    }

    function changeQuestionType(value: string) {
        setQuestionType(value);
        setSelectedChoice('');
        setIdentificationTags([]);
        setIdentificationDraft('');
        setEnumerationRows([[]]);
        setMaxWords('');
    }

    function commitIdentificationTag() {
        const tag = identificationDraft.trim();

        if (!tag) {
            return;
        }

        setIdentificationTags((current) => [...current, tag]);
        setIdentificationDraft('');
    }

    function onEnter(event: KeyboardEvent<HTMLInputElement>, callback: () => void) {
        if (event.key !== 'Enter') {
            return;
        }

        event.preventDefault();
        callback();
    }

    return (
        <Dialog
            open={open}
            onOpenChange={(nextOpen) => {
                if (nextOpen) {
                    setOpen(true);
                    return;
                }

                closeModal();
            }}

        >
            <DialogContent className="max-h-[90vh] overflow-x-hidden overflow-y-auto bg-white p-0 lg:max-w-3xl">
                <div className="border-b border-slate-200 px-5 py-4">
                    <DialogTitle>Add Question</DialogTitle>
                    <DialogDescription className="mt-1">Question #{questionNumber}</DialogDescription>
                </div>

                <Form
                    action={questionRoute.url}
                    method={questionRoute.method}
                    options={{ preserveScroll: true }}
                    onSuccess={() => {
                        resetQuestionForm();
                        setOpen(false);
                    }}
                >
                    {({ processing, errors, resetAndClearErrors }) => (
                        <>
                            <input type="hidden" name="min_words" value="" />
                            <input type="hidden" name="max_words" value={questionType === 'essay' ? maxWords : ''} />

                            {questionType === 'multiple_choice' &&
                                options.map((option, index) => <input key={`option-${index}`} type="hidden" name="options[]" value={option} />)}

                            {answerKeyForCurrentType().map((answer, index) => (
                                <input key={`answer-${index}`} type="hidden" name="answer_key[]" value={answer} />
                            ))}

                            <div className="space-y-5 px-5 h-[60vh]">
                                <div>
                                    <Label className="text-xs font-medium text-slate-500">
                                        Question <span className="text-red">*</span>
                                    </Label>
                                    <textarea
                                        name="question_text"
                                        rows={3}
                                        value={questionText}
                                        onChange={(event) => setQuestionText(event.target.value)}
                                        className="mt-1 w-full rounded-sm border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue focus:ring-1 focus:ring-blue/15"
                                    />
                                    <InputError message={errors.question_text} />
                                </div>

                                <div className="grid gap-4 lg:grid-cols-3">
                                    <div>
                                        <Label className="text-xs text-slate-500">Media</Label>
                                        <Label className="mt-1 flex h-10 cursor-pointer items-center overflow-hidden rounded-sm border border-slate-200 bg-slate-100 text-sm">
                                            <span className="flex h-full w-10 items-center justify-center border-r bg-white">
                                                <Upload className="size-4" />
                                            </span>
                                            <span className="truncate px-3 font-thin">{mediaFileName || 'No file chosen'}</span>
                                            <Input
                                                key={mediaInputKey}
                                                name="media_file"
                                                type="file"
                                                className="sr-only"
                                                onChange={(event) => setMediaFileName(event.target.files?.[0]?.name ?? '')}
                                            />
                                        </Label>
                                        <InputError message={errors.media_file} />
                                    </div>

                                    <div>
                                        <Label className="text-xs text-slate-500">Points</Label>
                                        <Input
                                            name="points"
                                            type="number"
                                            value={points}
                                            onChange={(event) => setPoints(event.target.value)}
                                            className='mt-1 h-10'
                                        />
                                        <InputError message={errors.points} />
                                    </div>

                                    <div>
                                        <Label className="text-xs text-slate-500">Type</Label>
                                        <Select
                                            name="question_type"
                                            value={questionType}
                                            onValueChange={(event) => changeQuestionType(event)}
                                        >
                                            <SelectTrigger className='mt-1 h-10'>
                                                <SelectValue placeholder="Select question type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {QUESTION_TYPES.map((type) => (
                                                    <SelectItem key={type.value} value={type.value}>
                                                        {type.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.question_type} />
                                    </div>
                                </div>

                                {questionType === 'multiple_choice' && (
                                    <>
                                        <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                                            {options.map((option, index) => (
                                                <div key={index} className="flex items-center gap-2">
                                                    <span className="w-5 text-xs text-slate-400">{OPTION_LABELS[index]}</span>
                                                    <Input
                                                        value={option}
                                                        onChange={(event) =>
                                                            setOptions((current) =>
                                                                current.map((value, optionIndex) => (optionIndex === index ? event.target.value : value)),
                                                            )
                                                        }
                                                        className="h-9 flex-1 rounded border px-2 text-sm"
                                                    />
                                                </div>
                                            ))}
                                        </div>

                                        <Select
                                            value={selectedChoice}
                                            onValueChange={(event) => setSelectedChoice(event)}
                                        >
                                            <SelectTrigger className='mt-1 h-10'>
                                                <SelectValue placeholder="Select Answer" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {OPTION_LABELS.map((label) => (
                                                    <SelectItem key={label} value={label}>
                                                        {label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </>
                                )}

                                {questionType === 'identification' && (
                                    <div className='space-y-1'>
                                        <div className="flex flex-wrap gap-2 h-10 rounded-md border p-2">
                                            {identificationTags.map((tag, index) => (
                                                <TagButton
                                                    key={index}
                                                    label={tag}
                                                    onRemove={() => setIdentificationTags((current) => current.filter((_, tagIndex) => tagIndex !== index))}
                                                />
                                            ))}

                                            <input
                                                value={identificationDraft}
                                                onChange={(event) => setIdentificationDraft(event.target.value)}
                                                onKeyDown={(event) => onEnter(event, commitIdentificationTag)}
                                                className="flex-1 text-sm outline-none"
                                                placeholder="Press Enter to add more"
                                            />
                                        </div>
                                        <p className="text-xs text-slate-500">
                                            Click the answer to remove it from the list
                                        </p>
                                    </div>
                                )}
                            </div>

                            <DialogFooter className="border-t border-slate-200 px-5 py-4">
                                <Button type="button" variant="secondary" onClick={closeModal}>
                                    Cancel
                                </Button>

                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => {
                                        resetQuestionForm();
                                        resetAndClearErrors();
                                    }}
                                >
                                    Reset
                                </Button>

                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    Save
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
