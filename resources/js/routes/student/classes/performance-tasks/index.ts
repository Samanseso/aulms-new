import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\StudentLmsController::show
 * @see app/Http/Controllers/StudentLmsController.php:149
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}'
 */
export const show = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/performance-tasks/{performanceTask}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::show
 * @see app/Http/Controllers/StudentLmsController.php:149
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}'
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
* @see \App\Http\Controllers\StudentLmsController::show
 * @see app/Http/Controllers/StudentLmsController.php:149
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}'
 */
show.get = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::show
 * @see app/Http/Controllers/StudentLmsController.php:149
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}'
 */
show.head = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::submit
 * @see app/Http/Controllers/StudentLmsController.php:171
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}/submissions'
 */
export const submit = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submit.url(args, options),
    method: 'post',
})

submit.definition = {
    methods: ["post"],
    url: '/lms/classes/{section}/performance-tasks/{performanceTask}/submissions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StudentLmsController::submit
 * @see app/Http/Controllers/StudentLmsController.php:171
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}/submissions'
 */
submit.url = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions) => {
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

    return submit.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{performanceTask}', parsedArgs.performanceTask.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::submit
 * @see app/Http/Controllers/StudentLmsController.php:171
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}/submissions'
 */
submit.post = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submit.url(args, options),
    method: 'post',
})
const performanceTasks = {
    show: Object.assign(show, show),
submit: Object.assign(submit, submit),
}

export default performanceTasks