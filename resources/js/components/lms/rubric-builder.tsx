import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { lmsApi } from '@/lib/lms-api';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

type DraftRating = {
    label: string;
    score: string;
};

type DraftCriterion = {
    title: string;
    weight: string;
    ratings: DraftRating[];
};

interface RubricBuilderProps {
    onSaved: () => void | Promise<void>;
    onError: (message: string | null) => void;
}

const emptyCriterion = (): DraftCriterion => ({
    title: '',
    weight: '100',
    ratings: [
        { label: 'Excellent', score: '100' },
        { label: 'Needs Improvement', score: '75' },
    ],
});

export default function RubricBuilder({ onSaved, onError }: RubricBuilderProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isPublic, setIsPublic] = useState(false);
    const [criteria, setCriteria] = useState<DraftCriterion[]>([emptyCriterion()]);
    const [processing, setProcessing] = useState(false);
    const [titleError, setTitleError] = useState<string | undefined>();

    function updateCriterion(index: number, value: Partial<DraftCriterion>) {
        setCriteria((current) => current.map((criterion, currentIndex) => (currentIndex === index ? { ...criterion, ...value } : criterion)));
    }

    function updateRating(criterionIndex: number, ratingIndex: number, value: Partial<DraftRating>) {
        setCriteria((current) =>
            current.map((criterion, currentIndex) => {
                if (currentIndex !== criterionIndex) {
                    return criterion;
                }

                return {
                    ...criterion,
                    ratings: criterion.ratings.map((rating, currentRatingIndex) =>
                        currentRatingIndex === ratingIndex ? { ...rating, ...value } : rating,
                    ),
                };
            }),
        );
    }

    async function submit() {
        if (!title.trim()) {
            setTitleError('The title field is required.');
            return;
        }

        setProcessing(true);
        setTitleError(undefined);
        onError(null);

        try {
            await lmsApi('/api/rubrics', {
                method: 'POST',
                body: JSON.stringify({
                    title,
                    description,
                    is_public: isPublic,
                    criteria: criteria.map((criterion, criterionIndex) => ({
                        title: criterion.title || `Criterion ${criterionIndex + 1}`,
                        weight: Number(criterion.weight || 0),
                        sort_order: criterionIndex + 1,
                        ratings: criterion.ratings.map((rating, ratingIndex) => ({
                            label: rating.label || `Rating ${ratingIndex + 1}`,
                            score: Number(rating.score || 0),
                            sort_order: ratingIndex + 1,
                        })),
                    })),
                }),
            });

            setTitle('');
            setDescription('');
            setIsPublic(false);
            setCriteria([emptyCriterion()]);
            await onSaved();
        } catch (error) {
            onError(error instanceof Error ? error.message : 'Unable to save rubric.');
        } finally {
            setProcessing(false);
        }
    }

    return (
        <Card className="border-slate-200 shadow-sm">
            <CardHeader>
                <CardTitle className="text-xl">Create Rubric</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <label className="text-xs font-medium text-slate-500">Title</label>
                    <input
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        className="focus:border-blue focus:ring-blue/15 mt-1 h-10 w-full rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                    />
                    <InputError message={titleError} />
                </div>

                <div>
                    <label className="text-xs font-medium text-slate-500">Description</label>
                    <textarea
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        rows={3}
                        className="focus:border-blue focus:ring-blue/15 mt-1 w-full rounded-sm border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2"
                    />
                </div>

                <label className="flex items-center gap-2 text-sm text-slate-600">
                    <input
                        type="checkbox"
                        checked={isPublic}
                        onChange={(event) => setIsPublic(event.target.checked)}
                        className="size-4 rounded border-slate-300"
                    />
                    Public rubric
                </label>

                <div className="space-y-3">
                    {criteria.map((criterion, criterionIndex) => (
                        <div key={criterionIndex} className="rounded-sm border border-slate-200 p-3">
                            <div className="grid gap-3 md:grid-cols-[1fr_8rem_auto]">
                                <input
                                    value={criterion.title}
                                    onChange={(event) => updateCriterion(criterionIndex, { title: event.target.value })}
                                    placeholder="Criterion"
                                    className="focus:border-blue focus:ring-blue/15 h-9 rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <input
                                    type="number"
                                    min={0}
                                    value={criterion.weight}
                                    onChange={(event) => updateCriterion(criterionIndex, { weight: event.target.value })}
                                    placeholder="Weight"
                                    className="focus:border-blue focus:ring-blue/15 h-9 rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                />
                                <button
                                    type="button"
                                    onClick={() => setCriteria((current) => current.filter((_, index) => index !== criterionIndex))}
                                    className="hover:text-red flex size-9 items-center justify-center rounded-sm text-slate-400 hover:bg-slate-100"
                                    aria-label="Remove criterion"
                                >
                                    <Trash2 className="size-4" />
                                </button>
                            </div>

                            <div className="mt-3 grid gap-2 md:grid-cols-2">
                                {criterion.ratings.map((rating, ratingIndex) => (
                                    <div key={ratingIndex} className="grid grid-cols-[1fr_5rem] gap-2">
                                        <input
                                            value={rating.label}
                                            onChange={(event) => updateRating(criterionIndex, ratingIndex, { label: event.target.value })}
                                            placeholder="Rating"
                                            className="focus:border-blue focus:ring-blue/15 h-9 rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                        />
                                        <input
                                            type="number"
                                            min={0}
                                            value={rating.score}
                                            onChange={(event) => updateRating(criterionIndex, ratingIndex, { score: event.target.value })}
                                            placeholder="Score"
                                            className="focus:border-blue focus:ring-blue/15 h-9 rounded-sm border border-slate-200 px-3 text-sm outline-none focus:ring-2"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <Button type="button" variant="secondary" onClick={() => setCriteria((current) => [...current, emptyCriterion()])}>
                        <Plus className="size-4" />
                        Criterion
                    </Button>
                    <Button type="button" disabled={processing} onClick={submit}>
                        {processing && <Spinner />}
                        Save Rubric
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
