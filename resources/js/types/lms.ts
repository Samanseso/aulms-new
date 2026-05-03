export type LmsRubricRating = {
    rubric_rating_id: number;
    rubric_criterion_id?: number;
    label: string;
    score: number;
    description?: string | null;
    sort_order?: number | null;
};

export type LmsRubricCriterion = {
    rubric_criterion_id: number;
    rubric_id?: number;
    title: string;
    description?: string | null;
    weight: number | string;
    sort_order?: number | null;
    ratings: LmsRubricRating[];
};

export type LmsRubric = {
    rubric_id: number;
    instructor_id?: number | null;
    title: string;
    description?: string | null;
    is_public: boolean;
    criteria: LmsRubricCriterion[];
};

export type LmsDashboardPayload = {
    metrics?: Array<{
        label: string;
        value: number | string;
        description?: string | null;
    }>;
    recent_activity?: Array<{
        id?: number | string;
        title?: string;
        description?: string | null;
        created_at?: string | null;
    }>;
    [key: string]: unknown;
};
