import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PerformanceTaskController::index
 * @see app/Http/Controllers/PerformanceTaskController.php:22
 * @route '/instructor/classes/{section}/performance-tasks'
 */
export const index = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/performance-tasks',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::index
 * @see app/Http/Controllers/PerformanceTaskController.php:22
 * @route '/instructor/classes/{section}/performance-tasks'
 */
index.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'section_id' in args) {
            args = { section: args.section_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                }

    return index.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PerformanceTaskController::index
 * @see app/Http/Controllers/PerformanceTaskController.php:22
 * @route '/instructor/classes/{section}/performance-tasks'
 */
index.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PerformanceTaskController::index
 * @see app/Http/Controllers/PerformanceTaskController.php:22
 * @route '/instructor/classes/{section}/performance-tasks'
 */
index.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PerformanceTaskController::create
 * @see app/Http/Controllers/PerformanceTaskController.php:46
 * @route '/instructor/classes/{section}/performance-tasks/create'
 */
export const create = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/performance-tasks/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::create
 * @see app/Http/Controllers/PerformanceTaskController.php:46
 * @route '/instructor/classes/{section}/performance-tasks/create'
 */
create.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'section_id' in args) {
            args = { section: args.section_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                }

    return create.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PerformanceTaskController::create
 * @see app/Http/Controllers/PerformanceTaskController.php:46
 * @route '/instructor/classes/{section}/performance-tasks/create'
 */
create.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PerformanceTaskController::create
 * @see app/Http/Controllers/PerformanceTaskController.php:46
 * @route '/instructor/classes/{section}/performance-tasks/create'
 */
create.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PerformanceTaskController::show
 * @see app/Http/Controllers/PerformanceTaskController.php:79
 * @route '/instructor/classes/{section}/performance-tasks/{performanceTask}'
 */
export const show = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/performance-tasks/{performanceTask}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::show
 * @see app/Http/Controllers/PerformanceTaskController.php:79
 * @route '/instructor/classes/{section}/performance-tasks/{performanceTask}'
 */
show.url = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    performanceTask: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                performanceTask: typeof args.performanceTask === 'object'
                ? args.performanceTask.performance_task_id
                : args.performanceTask,
                }

    return show.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{performanceTask}', parsedArgs.performanceTask.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PerformanceTaskController::show
 * @see app/Http/Controllers/PerformanceTaskController.php:79
 * @route '/instructor/classes/{section}/performance-tasks/{performanceTask}'
 */
show.get = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PerformanceTaskController::show
 * @see app/Http/Controllers/PerformanceTaskController.php:79
 * @route '/instructor/classes/{section}/performance-tasks/{performanceTask}'
 */
show.head = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PerformanceTaskController::edit
 * @see app/Http/Controllers/PerformanceTaskController.php:61
 * @route '/instructor/classes/{section}/performance-tasks/{performanceTask}/edit'
 */
export const edit = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/performance-tasks/{performanceTask}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::edit
 * @see app/Http/Controllers/PerformanceTaskController.php:61
 * @route '/instructor/classes/{section}/performance-tasks/{performanceTask}/edit'
 */
edit.url = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    performanceTask: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                performanceTask: typeof args.performanceTask === 'object'
                ? args.performanceTask.performance_task_id
                : args.performanceTask,
                }

    return edit.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{performanceTask}', parsedArgs.performanceTask.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PerformanceTaskController::edit
 * @see app/Http/Controllers/PerformanceTaskController.php:61
 * @route '/instructor/classes/{section}/performance-tasks/{performanceTask}/edit'
 */
edit.get = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PerformanceTaskController::edit
 * @see app/Http/Controllers/PerformanceTaskController.php:61
 * @route '/instructor/classes/{section}/performance-tasks/{performanceTask}/edit'
 */
edit.head = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PerformanceTaskController::store
 * @see app/Http/Controllers/PerformanceTaskController.php:98
 * @route '/performance-tasks'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/performance-tasks',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::store
 * @see app/Http/Controllers/PerformanceTaskController.php:98
 * @route '/performance-tasks'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PerformanceTaskController::store
 * @see app/Http/Controllers/PerformanceTaskController.php:98
 * @route '/performance-tasks'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PerformanceTaskController::update
 * @see app/Http/Controllers/PerformanceTaskController.php:133
 * @route '/performance-tasks/{performanceTask}'
 */
export const update = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/performance-tasks/{performanceTask}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::update
 * @see app/Http/Controllers/PerformanceTaskController.php:133
 * @route '/performance-tasks/{performanceTask}'
 */
update.url = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { performanceTask: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'performance_task_id' in args) {
            args = { performanceTask: args.performance_task_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    performanceTask: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        performanceTask: typeof args.performanceTask === 'object'
                ? args.performanceTask.performance_task_id
                : args.performanceTask,
                }

    return update.definition.url
            .replace('{performanceTask}', parsedArgs.performanceTask.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PerformanceTaskController::update
 * @see app/Http/Controllers/PerformanceTaskController.php:133
 * @route '/performance-tasks/{performanceTask}'
 */
update.patch = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\PerformanceTaskController::destroy
 * @see app/Http/Controllers/PerformanceTaskController.php:161
 * @route '/performance-tasks/{performanceTask}'
 */
export const destroy = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/performance-tasks/{performanceTask}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::destroy
 * @see app/Http/Controllers/PerformanceTaskController.php:161
 * @route '/performance-tasks/{performanceTask}'
 */
destroy.url = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { performanceTask: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'performance_task_id' in args) {
            args = { performanceTask: args.performance_task_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    performanceTask: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        performanceTask: typeof args.performanceTask === 'object'
                ? args.performanceTask.performance_task_id
                : args.performanceTask,
                }

    return destroy.definition.url
            .replace('{performanceTask}', parsedArgs.performanceTask.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PerformanceTaskController::destroy
 * @see app/Http/Controllers/PerformanceTaskController.php:161
 * @route '/performance-tasks/{performanceTask}'
 */
destroy.delete = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\PerformanceTaskController::copy
 * @see app/Http/Controllers/PerformanceTaskController.php:172
 * @route '/performance-tasks/{performanceTask}/copy'
 */
export const copy = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

copy.definition = {
    methods: ["post"],
    url: '/performance-tasks/{performanceTask}/copy',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::copy
 * @see app/Http/Controllers/PerformanceTaskController.php:172
 * @route '/performance-tasks/{performanceTask}/copy'
 */
copy.url = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { performanceTask: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'performance_task_id' in args) {
            args = { performanceTask: args.performance_task_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    performanceTask: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        performanceTask: typeof args.performanceTask === 'object'
                ? args.performanceTask.performance_task_id
                : args.performanceTask,
                }

    return copy.definition.url
            .replace('{performanceTask}', parsedArgs.performanceTask.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PerformanceTaskController::copy
 * @see app/Http/Controllers/PerformanceTaskController.php:172
 * @route '/performance-tasks/{performanceTask}/copy'
 */
copy.post = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PerformanceTaskController::postGrades
 * @see app/Http/Controllers/PerformanceTaskController.php:207
 * @route '/performance-tasks/{performanceTask}/grades'
 */
export const postGrades = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: postGrades.url(args, options),
    method: 'post',
})

postGrades.definition = {
    methods: ["post"],
    url: '/performance-tasks/{performanceTask}/grades',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::postGrades
 * @see app/Http/Controllers/PerformanceTaskController.php:207
 * @route '/performance-tasks/{performanceTask}/grades'
 */
postGrades.url = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { performanceTask: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'performance_task_id' in args) {
            args = { performanceTask: args.performance_task_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    performanceTask: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        performanceTask: typeof args.performanceTask === 'object'
                ? args.performanceTask.performance_task_id
                : args.performanceTask,
                }

    return postGrades.definition.url
            .replace('{performanceTask}', parsedArgs.performanceTask.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PerformanceTaskController::postGrades
 * @see app/Http/Controllers/PerformanceTaskController.php:207
 * @route '/performance-tasks/{performanceTask}/grades'
 */
postGrades.post = (args: { performanceTask: number | { performance_task_id: number } } | [performanceTask: number | { performance_task_id: number } ] | number | { performance_task_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: postGrades.url(args, options),
    method: 'post',
})
const PerformanceTaskController = { index, create, show, edit, store, update, destroy, copy, postGrades }

export default PerformanceTaskController