import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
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
const performanceTasks = {
    create: Object.assign(create, create),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
}

export default performanceTasks