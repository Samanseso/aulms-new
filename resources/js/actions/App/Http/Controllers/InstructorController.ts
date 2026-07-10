import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../../../wayfinder';
/**
 * @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:20
 * @route '/user/instructor'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});

index.definition = {
    methods: ['get', 'head'],
    url: '/user/instructor',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:20
 * @route '/user/instructor'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:20
 * @route '/user/instructor'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:20
 * @route '/user/instructor'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\InstructorController::create
 * @see app/Http/Controllers/InstructorController.php:51
 * @route '/user/instructor/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/user/instructor/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\InstructorController::create
 * @see app/Http/Controllers/InstructorController.php:51
 * @route '/user/instructor/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::create
 * @see app/Http/Controllers/InstructorController.php:51
 * @route '/user/instructor/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\InstructorController::create
 * @see app/Http/Controllers/InstructorController.php:51
 * @route '/user/instructor/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\InstructorController::store
 * @see app/Http/Controllers/InstructorController.php:71
 * @route '/user/instructor'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/user/instructor',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\InstructorController::store
 * @see app/Http/Controllers/InstructorController.php:71
 * @route '/user/instructor'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::store
 * @see app/Http/Controllers/InstructorController.php:71
 * @route '/user/instructor'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\InstructorController::edit
 * @see app/Http/Controllers/InstructorController.php:60
 * @route '/user/instructor/{instructor}/edit'
 */
export const edit = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/user/instructor/{instructor}/edit',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\InstructorController::edit
 * @see app/Http/Controllers/InstructorController.php:60
 * @route '/user/instructor/{instructor}/edit'
 */
edit.url = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { instructor: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'instructor_id' in args) {
        args = { instructor: args.instructor_id };
    }

    if (Array.isArray(args)) {
        args = {
            instructor: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        instructor: typeof args.instructor === 'object' ? args.instructor.instructor_id : args.instructor,
    };

    return edit.definition.url.replace('{instructor}', parsedArgs.instructor.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::edit
 * @see app/Http/Controllers/InstructorController.php:60
 * @route '/user/instructor/{instructor}/edit'
 */
edit.get = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\InstructorController::edit
 * @see app/Http/Controllers/InstructorController.php:60
 * @route '/user/instructor/{instructor}/edit'
 */
edit.head = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\InstructorController::update
 * @see app/Http/Controllers/InstructorController.php:128
 * @route '/user/instructor/{instructor}'
 */
export const update = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

update.definition = {
    methods: ['patch'],
    url: '/user/instructor/{instructor}',
} satisfies RouteDefinition<['patch']>;

/**
 * @see \App\Http\Controllers\InstructorController::update
 * @see app/Http/Controllers/InstructorController.php:128
 * @route '/user/instructor/{instructor}'
 */
update.url = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { instructor: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'instructor_id' in args) {
        args = { instructor: args.instructor_id };
    }

    if (Array.isArray(args)) {
        args = {
            instructor: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        instructor: typeof args.instructor === 'object' ? args.instructor.instructor_id : args.instructor,
    };

    return update.definition.url.replace('{instructor}', parsedArgs.instructor.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::update
 * @see app/Http/Controllers/InstructorController.php:128
 * @route '/user/instructor/{instructor}'
 */
update.patch = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});
const InstructorController = { index, create, store, edit, update };

export default InstructorController;
