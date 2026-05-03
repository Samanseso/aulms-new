import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../wayfinder'
import forumCe9233 from './forum'
import performanceTasks0f163b from './performance-tasks'
import assessments from './assessments'
/**
* @see \App\Http\Controllers\StudentLmsController::index
 * @see app/Http/Controllers/StudentLmsController.php:28
 * @route '/lms/my-classes'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/lms/my-classes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::index
 * @see app/Http/Controllers/StudentLmsController.php:28
 * @route '/lms/my-classes'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::index
 * @see app/Http/Controllers/StudentLmsController.php:28
 * @route '/lms/my-classes'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::index
 * @see app/Http/Controllers/StudentLmsController.php:28
 * @route '/lms/my-classes'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::lessons
 * @see app/Http/Controllers/StudentLmsController.php:55
 * @route '/lms/classes/{section}/lessons'
 */
export const lessons = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lessons.url(args, options),
    method: 'get',
})

lessons.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/lessons',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::lessons
 * @see app/Http/Controllers/StudentLmsController.php:55
 * @route '/lms/classes/{section}/lessons'
 */
lessons.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return lessons.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::lessons
 * @see app/Http/Controllers/StudentLmsController.php:55
 * @route '/lms/classes/{section}/lessons'
 */
lessons.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lessons.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::lessons
 * @see app/Http/Controllers/StudentLmsController.php:55
 * @route '/lms/classes/{section}/lessons'
 */
lessons.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: lessons.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::resources
 * @see app/Http/Controllers/StudentLmsController.php:73
 * @route '/lms/classes/{section}/resources'
 */
export const resources = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resources.url(args, options),
    method: 'get',
})

resources.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/resources',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::resources
 * @see app/Http/Controllers/StudentLmsController.php:73
 * @route '/lms/classes/{section}/resources'
 */
resources.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return resources.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::resources
 * @see app/Http/Controllers/StudentLmsController.php:73
 * @route '/lms/classes/{section}/resources'
 */
resources.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resources.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::resources
 * @see app/Http/Controllers/StudentLmsController.php:73
 * @route '/lms/classes/{section}/resources'
 */
resources.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: resources.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::forum
 * @see app/Http/Controllers/StudentLmsController.php:91
 * @route '/lms/classes/{section}/forum'
 */
export const forum = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forum.url(args, options),
    method: 'get',
})

forum.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/forum',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::forum
 * @see app/Http/Controllers/StudentLmsController.php:91
 * @route '/lms/classes/{section}/forum'
 */
forum.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return forum.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::forum
 * @see app/Http/Controllers/StudentLmsController.php:91
 * @route '/lms/classes/{section}/forum'
 */
forum.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forum.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::forum
 * @see app/Http/Controllers/StudentLmsController.php:91
 * @route '/lms/classes/{section}/forum'
 */
forum.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: forum.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::performanceTasks
 * @see app/Http/Controllers/StudentLmsController.php:130
 * @route '/lms/classes/{section}/performance-tasks'
 */
export const performanceTasks = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: performanceTasks.url(args, options),
    method: 'get',
})

performanceTasks.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/performance-tasks',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::performanceTasks
 * @see app/Http/Controllers/StudentLmsController.php:130
 * @route '/lms/classes/{section}/performance-tasks'
 */
performanceTasks.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return performanceTasks.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::performanceTasks
 * @see app/Http/Controllers/StudentLmsController.php:130
 * @route '/lms/classes/{section}/performance-tasks'
 */
performanceTasks.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: performanceTasks.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::performanceTasks
 * @see app/Http/Controllers/StudentLmsController.php:130
 * @route '/lms/classes/{section}/performance-tasks'
 */
performanceTasks.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: performanceTasks.url(args, options),
    method: 'head',
})
const classes = {
    index: Object.assign(index, index),
lessons: Object.assign(lessons, lessons),
resources: Object.assign(resources, resources),
forum: Object.assign(forum, forumCe9233),
performanceTasks: Object.assign(performanceTasks, performanceTasks0f163b),
assessments: Object.assign(assessments, assessments),
}

export default classes