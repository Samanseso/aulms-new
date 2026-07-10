import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../../../wayfinder';
/**
 * @see \App\Http\Controllers\AttendanceController::index
 * @see app/Http/Controllers/AttendanceController.php:24
 * @route '/instructor/classes/{section}/attendance'
 */
export const index = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
});

index.definition = {
    methods: ['get', 'head'],
    url: '/instructor/classes/{section}/attendance',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\AttendanceController::index
 * @see app/Http/Controllers/AttendanceController.php:24
 * @route '/instructor/classes/{section}/attendance'
 */
index.url = (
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

    return index.definition.url.replace('{section}', parsedArgs.section.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\AttendanceController::index
 * @see app/Http/Controllers/AttendanceController.php:24
 * @route '/instructor/classes/{section}/attendance'
 */
index.get = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\AttendanceController::index
 * @see app/Http/Controllers/AttendanceController.php:24
 * @route '/instructor/classes/{section}/attendance'
 */
index.head = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\AttendanceController::create
 * @see app/Http/Controllers/AttendanceController.php:42
 * @route '/instructor/classes/{section}/attendance/create'
 */
export const create = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/instructor/classes/{section}/attendance/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\AttendanceController::create
 * @see app/Http/Controllers/AttendanceController.php:42
 * @route '/instructor/classes/{section}/attendance/create'
 */
create.url = (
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

    return create.definition.url.replace('{section}', parsedArgs.section.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\AttendanceController::create
 * @see app/Http/Controllers/AttendanceController.php:42
 * @route '/instructor/classes/{section}/attendance/create'
 */
create.get = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\AttendanceController::create
 * @see app/Http/Controllers/AttendanceController.php:42
 * @route '/instructor/classes/{section}/attendance/create'
 */
create.head = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\AttendanceController::store
 * @see app/Http/Controllers/AttendanceController.php:58
 * @route '/instructor/classes/{section}/attendance'
 */
export const store = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/instructor/classes/{section}/attendance',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\AttendanceController::store
 * @see app/Http/Controllers/AttendanceController.php:58
 * @route '/instructor/classes/{section}/attendance'
 */
store.url = (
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

    return store.definition.url.replace('{section}', parsedArgs.section.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\AttendanceController::store
 * @see app/Http/Controllers/AttendanceController.php:58
 * @route '/instructor/classes/{section}/attendance'
 */
store.post = (
    args: { section: number | { section_id: number } } | [section: number | { section_id: number }] | number | { section_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});
const AttendanceController = { index, create, store };

export default AttendanceController;
