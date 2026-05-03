import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ActivityController::create
 * @see app/Http/Controllers/ActivityController.php:38
 * @route '/instructor/classes/{section}/written-works/create'
 */
export const create = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/written-works/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ActivityController::create
 * @see app/Http/Controllers/ActivityController.php:38
 * @route '/instructor/classes/{section}/written-works/create'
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
* @see \App\Http\Controllers\ActivityController::create
 * @see app/Http/Controllers/ActivityController.php:38
 * @route '/instructor/classes/{section}/written-works/create'
 */
create.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ActivityController::create
 * @see app/Http/Controllers/ActivityController.php:38
 * @route '/instructor/classes/{section}/written-works/create'
 */
create.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ActivityController::show
 * @see app/Http/Controllers/ActivityController.php:68
 * @route '/instructor/classes/{section}/written-works/{activity}'
 */
export const show = (args: { section: number | { section_id: number }, activity: number | { activity_id: number } } | [section: number | { section_id: number }, activity: number | { activity_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/written-works/{activity}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ActivityController::show
 * @see app/Http/Controllers/ActivityController.php:68
 * @route '/instructor/classes/{section}/written-works/{activity}'
 */
show.url = (args: { section: number | { section_id: number }, activity: number | { activity_id: number } } | [section: number | { section_id: number }, activity: number | { activity_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    activity: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                activity: typeof args.activity === 'object'
                ? args.activity.activity_id
                : args.activity,
                }

    return show.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{activity}', parsedArgs.activity.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ActivityController::show
 * @see app/Http/Controllers/ActivityController.php:68
 * @route '/instructor/classes/{section}/written-works/{activity}'
 */
show.get = (args: { section: number | { section_id: number }, activity: number | { activity_id: number } } | [section: number | { section_id: number }, activity: number | { activity_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ActivityController::show
 * @see app/Http/Controllers/ActivityController.php:68
 * @route '/instructor/classes/{section}/written-works/{activity}'
 */
show.head = (args: { section: number | { section_id: number }, activity: number | { activity_id: number } } | [section: number | { section_id: number }, activity: number | { activity_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ActivityController::edit
 * @see app/Http/Controllers/ActivityController.php:52
 * @route '/instructor/classes/{section}/written-works/{activity}/edit'
 */
export const edit = (args: { section: number | { section_id: number }, activity: number | { activity_id: number } } | [section: number | { section_id: number }, activity: number | { activity_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/written-works/{activity}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ActivityController::edit
 * @see app/Http/Controllers/ActivityController.php:52
 * @route '/instructor/classes/{section}/written-works/{activity}/edit'
 */
edit.url = (args: { section: number | { section_id: number }, activity: number | { activity_id: number } } | [section: number | { section_id: number }, activity: number | { activity_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    activity: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                activity: typeof args.activity === 'object'
                ? args.activity.activity_id
                : args.activity,
                }

    return edit.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{activity}', parsedArgs.activity.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ActivityController::edit
 * @see app/Http/Controllers/ActivityController.php:52
 * @route '/instructor/classes/{section}/written-works/{activity}/edit'
 */
edit.get = (args: { section: number | { section_id: number }, activity: number | { activity_id: number } } | [section: number | { section_id: number }, activity: number | { activity_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ActivityController::edit
 * @see app/Http/Controllers/ActivityController.php:52
 * @route '/instructor/classes/{section}/written-works/{activity}/edit'
 */
edit.head = (args: { section: number | { section_id: number }, activity: number | { activity_id: number } } | [section: number | { section_id: number }, activity: number | { activity_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})
const writtenWorks = {
    create: Object.assign(create, create),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
}

export default writtenWorks