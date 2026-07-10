import RubricBuilder from '@/components/lms/rubric-builder';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { lmsApi } from '@/lib/lms-api';
import type { BreadcrumbItem } from '@/types';
import type { LmsRubric } from '@/types/lms';
import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Rubrics',
        href: '/instructor/rubrics',
    },
];

export default function InstructorRubricsPage() {
    const [rubrics, setRubrics] = useState<LmsRubric[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    async function loadRubrics() {
        setLoading(true);
        setError(null);

        try {
            const payload = await lmsApi<{ data: LmsRubric[] }>('/api/rubrics');
            setRubrics(payload.data);
        } catch (loadError) {
            setError(loadError instanceof Error ? loadError.message : 'Unable to load rubrics.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        void loadRubrics();
    }, []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Rubrics" />

            <div className="space-y-6 p-4">
                {error && <div className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/20 p-4 text-sm text-rose-700 dark:text-rose-400">{error}</div>}

                <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
                    <RubricBuilder onSaved={loadRubrics} onError={setError} />

                    <Card className="border-slate-200 dark:border-neutral-800 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-xl">Saved Rubrics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {loading ? (
                                <p className="text-sm text-slate-500 dark:text-neutral-400">Loading rubrics...</p>
                            ) : (
                                rubrics.map((rubric) => (
                                    <div key={rubric.rubric_id} className="rounded-2xl border border-slate-200 dark:border-neutral-800 p-4">
                                        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                                            <div>
                                                <p className="text-lg font-semibold text-slate-900 dark:text-neutral-100">{rubric.title}</p>
                                                <p className="mt-1 text-sm text-slate-600 dark:text-neutral-400">{rubric.description || 'No description'}</p>
                                            </div>
                                            <Badge variant={rubric.is_public ? 'secondary' : 'outline'}>
                                                {rubric.is_public ? 'Public' : 'Private'}
                                            </Badge>
                                        </div>
                                        <div className="mt-4 space-y-3">
                                            {rubric.criteria.map((criterion) => (
                                                <div
                                                    key={criterion.rubric_criterion_id}
                                                    className="rounded-xl border border-slate-100 dark:border-neutral-800/60 bg-slate-50 dark:bg-neutral-800/40 p-3"
                                                >
                                                    <p className="text-sm font-medium text-slate-900 dark:text-neutral-200">
                                                        {criterion.title} • {criterion.weight}%
                                                    </p>
                                                    <div className="mt-2 flex flex-wrap gap-2">
                                                        {criterion.ratings.map((rating) => (
                                                            <Badge key={rating.rubric_rating_id} variant="outline">
                                                                {rating.label} ({rating.score})
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
