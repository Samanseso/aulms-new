import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../../../wayfinder';
/**
 * @see \App\Http\Controllers\SectionController::update_meeting
 * @see app/Http/Controllers/SectionController.php:324
 * @route '/academic/section/update_meeting/{section}'
 */
export const update_meeting = (
    args: { section: string | number } | [section: string | number] | string | number,
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update_meeting.url(args, options),
    method: 'put',
});

update_meeting.definition = {
    methods: ['put', 'patch'],
    url: '/academic/section/update_meeting/{section}',
} satisfies RouteDefinition<['put', 'patch']>;

/**
 * @see \App\Http\Controllers\SectionController::update_meeting
 * @see app/Http/Controllers/SectionController.php:324
 * @route '/academic/section/update_meeting/{section}'
 */
update_meeting.url = (args: { section: string | number } | [section: string | number] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args };
    }

    if (Array.isArray(args)) {
        args = {
            section: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        section: args.section,
    };

    return update_meeting.definition.url.replace('{section}', parsedArgs.section.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::update_meeting
 * @see app/Http/Controllers/SectionController.php:324
 * @route '/academic/section/update_meeting/{section}'
 */
update_meeting.put = (
    args: { section: string | number } | [section: string | number] | string | number,
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update_meeting.url(args, options),
    method: 'put',
});
/**
 * @see \App\Http\Controllers\SectionController::update_meeting
 * @see app/Http/Controllers/SectionController.php:324
 * @route '/academic/section/update_meeting/{section}'
 */
update_meeting.patch = (
    args: { section: string | number } | [section: string | number] | string | number,
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update_meeting.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\SectionController::index
 * @see app/Http/Controllers/SectionController.php:23
 * @route '/academic/section'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});

index.definition = {
    methods: ['get', 'head'],
    url: '/academic/section',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SectionController::index
 * @see app/Http/Controllers/SectionController.php:23
 * @route '/academic/section'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::index
 * @see app/Http/Controllers/SectionController.php:23
 * @route '/academic/section'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SectionController::index
 * @see app/Http/Controllers/SectionController.php:23
 * @route '/academic/section'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\SectionController::create
 * @see app/Http/Controllers/SectionController.php:138
 * @route '/academic/section/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/academic/section/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SectionController::create
 * @see app/Http/Controllers/SectionController.php:138
 * @route '/academic/section/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::create
 * @see app/Http/Controllers/SectionController.php:138
 * @route '/academic/section/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SectionController::create
 * @see app/Http/Controllers/SectionController.php:138
 * @route '/academic/section/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\SectionController::searchInstructors
 * @see app/Http/Controllers/SectionController.php:181
 * @route '/academic/section/instructors/search'
 */
export const searchInstructors = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: searchInstructors.url(options),
    method: 'get',
});

searchInstructors.definition = {
    methods: ['get', 'head'],
    url: '/academic/section/instructors/search',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SectionController::searchInstructors
 * @see app/Http/Controllers/SectionController.php:181
 * @route '/academic/section/instructors/search'
 */
searchInstructors.url = (options?: RouteQueryOptions) => {
    return searchInstructors.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::searchInstructors
 * @see app/Http/Controllers/SectionController.php:181
 * @route '/academic/section/instructors/search'
 */
searchInstructors.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: searchInstructors.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SectionController::searchInstructors
 * @see app/Http/Controllers/SectionController.php:181
 * @route '/academic/section/instructors/search'
 */
searchInstructors.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: searchInstructors.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\SectionController::store
 * @see app/Http/Controllers/SectionController.php:228
 * @route '/academic/section'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/academic/section',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\SectionController::store
 * @see app/Http/Controllers/SectionController.php:228
 * @route '/academic/section'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::store
 * @see app/Http/Controllers/SectionController.php:228
 * @route '/academic/section'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\SectionController::edit
 * @see app/Http/Controllers/SectionController.php:163
 * @route '/academic/section/{section}/edit'
 */
export const edit = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/academic/section/{section}/edit',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SectionController::edit
 * @see app/Http/Controllers/SectionController.php:163
 * @route '/academic/section/{section}/edit'
 */
edit.url = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'section_id' in args) {
        args = { section: args.section_id };
    }

    if (Array.isArray(args)) {
        args = {
            section: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        section: typeof args.section === 'object' ? args.section.section_id : args.section,
    };

    return edit.definition.url.replace('{section}', parsedArgs.section.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::edit
 * @see app/Http/Controllers/SectionController.php:163
 * @route '/academic/section/{section}/edit'
 */
edit.get = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SectionController::edit
 * @see app/Http/Controllers/SectionController.php:163
 * @route '/academic/section/{section}/edit'
 */
edit.head = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\SectionController::show
 * @see app/Http/Controllers/SectionController.php:264
 * @route '/academic/section/{code}'
 */
export const show = (
    args: { code: string | number } | [code: string | number] | string | number,
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
});

show.definition = {
    methods: ['get', 'head'],
    url: '/academic/section/{code}',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SectionController::show
 * @see app/Http/Controllers/SectionController.php:264
 * @route '/academic/section/{code}'
 */
show.url = (args: { code: string | number } | [code: string | number] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { code: args };
    }

    if (Array.isArray(args)) {
        args = {
            code: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        code: args.code,
    };

    return show.definition.url.replace('{code}', parsedArgs.code.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::show
 * @see app/Http/Controllers/SectionController.php:264
 * @route '/academic/section/{code}'
 */
show.get = (args: { code: string | number } | [code: string | number] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SectionController::show
 * @see app/Http/Controllers/SectionController.php:264
 * @route '/academic/section/{code}'
 */
show.head = (args: { code: string | number } | [code: string | number] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\SectionController::update
 * @see app/Http/Controllers/SectionController.php:278
 * @route '/academic/section/{section}'
 */
export const update = (
    args: { section: string | number } | [section: string | number] | string | number,
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});

update.definition = {
    methods: ['put', 'patch'],
    url: '/academic/section/{section}',
} satisfies RouteDefinition<['put', 'patch']>;

/**
 * @see \App\Http\Controllers\SectionController::update
 * @see app/Http/Controllers/SectionController.php:278
 * @route '/academic/section/{section}'
 */
update.url = (args: { section: string | number } | [section: string | number] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args };
    }

    if (Array.isArray(args)) {
        args = {
            section: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        section: args.section,
    };

    return update.definition.url.replace('{section}', parsedArgs.section.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::update
 * @see app/Http/Controllers/SectionController.php:278
 * @route '/academic/section/{section}'
 */
update.put = (
    args: { section: string | number } | [section: string | number] | string | number,
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});
/**
 * @see \App\Http\Controllers\SectionController::update
 * @see app/Http/Controllers/SectionController.php:278
 * @route '/academic/section/{section}'
 */
update.patch = (
    args: { section: string | number } | [section: string | number] | string | number,
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\SectionController::destroy
 * @see app/Http/Controllers/SectionController.php:368
 * @route '/academic/section/{section}'
 */
export const destroy = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

destroy.definition = {
    methods: ['delete'],
    url: '/academic/section/{section}',
} satisfies RouteDefinition<['delete']>;

/**
 * @see \App\Http\Controllers\SectionController::destroy
 * @see app/Http/Controllers/SectionController.php:368
 * @route '/academic/section/{section}'
 */
destroy.url = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'section_id' in args) {
        args = { section: args.section_id };
    }

    if (Array.isArray(args)) {
        args = {
            section: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        section: typeof args.section === 'object' ? args.section.section_id : args.section,
    };

    return destroy.definition.url.replace('{section}', parsedArgs.section.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::destroy
 * @see app/Http/Controllers/SectionController.php:368
 * @route '/academic/section/{section}'
 */
destroy.delete = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

/**
 * @see \App\Http\Controllers\SectionController::roster
 * @see app/Http/Controllers/SectionController.php:353
 * @route '/academic/section/{course_id}/{subject_id}/{section_id}/roster'
 */
export const roster = (
    args:
        | { course_id: string | number; subject_id: string | number; section_id: string | number }
        | [course_id: string | number, subject_id: string | number, section_id: string | number],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: roster.url(args, options),
    method: 'get',
});

roster.definition = {
    methods: ['get', 'head'],
    url: '/academic/section/{course_id}/{subject_id}/{section_id}/roster',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SectionController::roster
 * @see app/Http/Controllers/SectionController.php:353
 * @route '/academic/section/{course_id}/{subject_id}/{section_id}/roster'
 */
roster.url = (
    args:
        | { course_id: string | number; subject_id: string | number; section_id: string | number }
        | [course_id: string | number, subject_id: string | number, section_id: string | number],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            course_id: args[0],
            subject_id: args[1],
            section_id: args[2],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        course_id: args.course_id,
        subject_id: args.subject_id,
        section_id: args.section_id,
    };

    return (
        roster.definition.url
            .replace('{course_id}', parsedArgs.course_id.toString())
            .replace('{subject_id}', parsedArgs.subject_id.toString())
            .replace('{section_id}', parsedArgs.section_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\SectionController::roster
 * @see app/Http/Controllers/SectionController.php:353
 * @route '/academic/section/{course_id}/{subject_id}/{section_id}/roster'
 */
roster.get = (
    args:
        | { course_id: string | number; subject_id: string | number; section_id: string | number }
        | [course_id: string | number, subject_id: string | number, section_id: string | number],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: roster.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SectionController::roster
 * @see app/Http/Controllers/SectionController.php:353
 * @route '/academic/section/{course_id}/{subject_id}/{section_id}/roster'
 */
roster.head = (
    args:
        | { course_id: string | number; subject_id: string | number; section_id: string | number }
        | [course_id: string | number, subject_id: string | number, section_id: string | number],
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: roster.url(args, options),
    method: 'head',
});
const SectionController = { update_meeting, index, create, searchInstructors, store, edit, show, update, destroy, roster };

export default SectionController;
