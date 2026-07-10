import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../wayfinder';
/**
 * @see \App\Http\Controllers\PerformanceTaskController::store
 * @see app/Http/Controllers/PerformanceTaskController.php:98
 * @route '/performance-tasks'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/performance-tasks',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\PerformanceTaskController::store
 * @see app/Http/Controllers/PerformanceTaskController.php:98
 * @route '/performance-tasks'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\PerformanceTaskController::store
 * @see app/Http/Controllers/PerformanceTaskController.php:98
 * @route '/performance-tasks'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\PerformanceTaskController::update
 * @see app/Http/Controllers/PerformanceTaskController.php:133
 * @route '/performance-tasks/{performanceTask}'
 */
export const update = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

update.definition = {
    methods: ['patch'],
    url: '/performance-tasks/{performanceTask}',
} satisfies RouteDefinition<['patch']>;

/**
 * @see \App\Http\Controllers\PerformanceTaskController::update
 * @see app/Http/Controllers/PerformanceTaskController.php:133
 * @route '/performance-tasks/{performanceTask}'
 */
update.url = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { performanceTask: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'performance_task_id' in args) {
        args = { performanceTask: args.performance_task_id };
    }

    if (Array.isArray(args)) {
        args = {
            performanceTask: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        performanceTask: typeof args.performanceTask === 'object' ? args.performanceTask.performance_task_id : args.performanceTask,
    };

    return update.definition.url.replace('{performanceTask}', parsedArgs.performanceTask.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\PerformanceTaskController::update
 * @see app/Http/Controllers/PerformanceTaskController.php:133
 * @route '/performance-tasks/{performanceTask}'
 */
update.patch = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\PerformanceTaskController::destroy
 * @see app/Http/Controllers/PerformanceTaskController.php:161
 * @route '/performance-tasks/{performanceTask}'
 */
export const destroy = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

destroy.definition = {
    methods: ['delete'],
    url: '/performance-tasks/{performanceTask}',
} satisfies RouteDefinition<['delete']>;

/**
 * @see \App\Http\Controllers\PerformanceTaskController::destroy
 * @see app/Http/Controllers/PerformanceTaskController.php:161
 * @route '/performance-tasks/{performanceTask}'
 */
destroy.url = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { performanceTask: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'performance_task_id' in args) {
        args = { performanceTask: args.performance_task_id };
    }

    if (Array.isArray(args)) {
        args = {
            performanceTask: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        performanceTask: typeof args.performanceTask === 'object' ? args.performanceTask.performance_task_id : args.performanceTask,
    };

    return destroy.definition.url.replace('{performanceTask}', parsedArgs.performanceTask.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\PerformanceTaskController::destroy
 * @see app/Http/Controllers/PerformanceTaskController.php:161
 * @route '/performance-tasks/{performanceTask}'
 */
destroy.delete = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

/**
 * @see \App\Http\Controllers\PerformanceTaskController::copy
 * @see app/Http/Controllers/PerformanceTaskController.php:172
 * @route '/performance-tasks/{performanceTask}/copy'
 */
export const copy = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
});

copy.definition = {
    methods: ['post'],
    url: '/performance-tasks/{performanceTask}/copy',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\PerformanceTaskController::copy
 * @see app/Http/Controllers/PerformanceTaskController.php:172
 * @route '/performance-tasks/{performanceTask}/copy'
 */
copy.url = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { performanceTask: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'performance_task_id' in args) {
        args = { performanceTask: args.performance_task_id };
    }

    if (Array.isArray(args)) {
        args = {
            performanceTask: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        performanceTask: typeof args.performanceTask === 'object' ? args.performanceTask.performance_task_id : args.performanceTask,
    };

    return copy.definition.url.replace('{performanceTask}', parsedArgs.performanceTask.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\PerformanceTaskController::copy
 * @see app/Http/Controllers/PerformanceTaskController.php:172
 * @route '/performance-tasks/{performanceTask}/copy'
 */
copy.post = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\PerformanceTaskController::grades
 * @see app/Http/Controllers/PerformanceTaskController.php:207
 * @route '/performance-tasks/{performanceTask}/grades'
 */
export const grades = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: grades.url(args, options),
    method: 'post',
});

grades.definition = {
    methods: ['post'],
    url: '/performance-tasks/{performanceTask}/grades',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\PerformanceTaskController::grades
 * @see app/Http/Controllers/PerformanceTaskController.php:207
 * @route '/performance-tasks/{performanceTask}/grades'
 */
grades.url = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { performanceTask: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'performance_task_id' in args) {
        args = { performanceTask: args.performance_task_id };
    }

    if (Array.isArray(args)) {
        args = {
            performanceTask: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        performanceTask: typeof args.performanceTask === 'object' ? args.performanceTask.performance_task_id : args.performanceTask,
    };

    return grades.definition.url.replace('{performanceTask}', parsedArgs.performanceTask.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\PerformanceTaskController::grades
 * @see app/Http/Controllers/PerformanceTaskController.php:207
 * @route '/performance-tasks/{performanceTask}/grades'
 */
grades.post = (
    args:
        | { performanceTask: number | { performance_task_id: number } }
        | [performanceTask: number | { performance_task_id: number }]
        | number
        | { performance_task_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: grades.url(args, options),
    method: 'post',
});
const performanceTasks = {
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    copy: Object.assign(copy, copy),
    grades: Object.assign(grades, grades),
};

export default performanceTasks;
