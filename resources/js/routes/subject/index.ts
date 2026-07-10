import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../wayfinder';
/**
 * @see \App\Http\Controllers\SubjectController::index
 * @see app/Http/Controllers/SubjectController.php:18
 * @route '/academic/subject'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});

index.definition = {
    methods: ['get', 'head'],
    url: '/academic/subject',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SubjectController::index
 * @see app/Http/Controllers/SubjectController.php:18
 * @route '/academic/subject'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SubjectController::index
 * @see app/Http/Controllers/SubjectController.php:18
 * @route '/academic/subject'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SubjectController::index
 * @see app/Http/Controllers/SubjectController.php:18
 * @route '/academic/subject'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\SubjectController::create
 * @see app/Http/Controllers/SubjectController.php:75
 * @route '/academic/subject/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/academic/subject/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SubjectController::create
 * @see app/Http/Controllers/SubjectController.php:75
 * @route '/academic/subject/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SubjectController::create
 * @see app/Http/Controllers/SubjectController.php:75
 * @route '/academic/subject/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SubjectController::create
 * @see app/Http/Controllers/SubjectController.php:75
 * @route '/academic/subject/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\SubjectController::store
 * @see app/Http/Controllers/SubjectController.php:109
 * @route '/academic/subject'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/academic/subject',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\SubjectController::store
 * @see app/Http/Controllers/SubjectController.php:109
 * @route '/academic/subject'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SubjectController::store
 * @see app/Http/Controllers/SubjectController.php:109
 * @route '/academic/subject'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\SubjectController::edit
 * @see app/Http/Controllers/SubjectController.php:93
 * @route '/academic/subject/{subject}/edit'
 */
export const edit = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/academic/subject/{subject}/edit',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SubjectController::edit
 * @see app/Http/Controllers/SubjectController.php:93
 * @route '/academic/subject/{subject}/edit'
 */
edit.url = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subject: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'subject_id' in args) {
        args = { subject: args.subject_id };
    }

    if (Array.isArray(args)) {
        args = {
            subject: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        subject: typeof args.subject === 'object' ? args.subject.subject_id : args.subject,
    };

    return edit.definition.url.replace('{subject}', parsedArgs.subject.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SubjectController::edit
 * @see app/Http/Controllers/SubjectController.php:93
 * @route '/academic/subject/{subject}/edit'
 */
edit.get = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SubjectController::edit
 * @see app/Http/Controllers/SubjectController.php:93
 * @route '/academic/subject/{subject}/edit'
 */
edit.head = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\SubjectController::update
 * @see app/Http/Controllers/SubjectController.php:135
 * @route '/academic/subject/{subject}'
 */
export const update = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});

update.definition = {
    methods: ['put', 'patch'],
    url: '/academic/subject/{subject}',
} satisfies RouteDefinition<['put', 'patch']>;

/**
 * @see \App\Http\Controllers\SubjectController::update
 * @see app/Http/Controllers/SubjectController.php:135
 * @route '/academic/subject/{subject}'
 */
update.url = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subject: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'subject_id' in args) {
        args = { subject: args.subject_id };
    }

    if (Array.isArray(args)) {
        args = {
            subject: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        subject: typeof args.subject === 'object' ? args.subject.subject_id : args.subject,
    };

    return update.definition.url.replace('{subject}', parsedArgs.subject.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SubjectController::update
 * @see app/Http/Controllers/SubjectController.php:135
 * @route '/academic/subject/{subject}'
 */
update.put = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});
/**
 * @see \App\Http\Controllers\SubjectController::update
 * @see app/Http/Controllers/SubjectController.php:135
 * @route '/academic/subject/{subject}'
 */
update.patch = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\SubjectController::destroy
 * @see app/Http/Controllers/SubjectController.php:157
 * @route '/academic/subject/{subject}'
 */
export const destroy = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

destroy.definition = {
    methods: ['delete'],
    url: '/academic/subject/{subject}',
} satisfies RouteDefinition<['delete']>;

/**
 * @see \App\Http\Controllers\SubjectController::destroy
 * @see app/Http/Controllers/SubjectController.php:157
 * @route '/academic/subject/{subject}'
 */
destroy.url = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subject: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'subject_id' in args) {
        args = { subject: args.subject_id };
    }

    if (Array.isArray(args)) {
        args = {
            subject: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        subject: typeof args.subject === 'object' ? args.subject.subject_id : args.subject,
    };

    return destroy.definition.url.replace('{subject}', parsedArgs.subject.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SubjectController::destroy
 * @see app/Http/Controllers/SubjectController.php:157
 * @route '/academic/subject/{subject}'
 */
destroy.delete = (
    args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number }] | number | { subject_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});
const subject = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
};

export default subject;
