import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ClassResourceController::create
 * @see app/Http/Controllers/ClassResourceController.php:39
 * @route '/instructor/classes/{section}/resources/create'
 */
export const create = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/resources/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClassResourceController::create
 * @see app/Http/Controllers/ClassResourceController.php:39
 * @route '/instructor/classes/{section}/resources/create'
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
* @see \App\Http\Controllers\ClassResourceController::create
 * @see app/Http/Controllers/ClassResourceController.php:39
 * @route '/instructor/classes/{section}/resources/create'
 */
create.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ClassResourceController::create
 * @see app/Http/Controllers/ClassResourceController.php:39
 * @route '/instructor/classes/{section}/resources/create'
 */
create.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClassResourceController::edit
 * @see app/Http/Controllers/ClassResourceController.php:53
 * @route '/instructor/classes/{section}/resources/{resource}/edit'
 */
export const edit = (args: { section: number | { section_id: number }, resource: number | { class_resource_id: number } } | [section: number | { section_id: number }, resource: number | { class_resource_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/resources/{resource}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClassResourceController::edit
 * @see app/Http/Controllers/ClassResourceController.php:53
 * @route '/instructor/classes/{section}/resources/{resource}/edit'
 */
edit.url = (args: { section: number | { section_id: number }, resource: number | { class_resource_id: number } } | [section: number | { section_id: number }, resource: number | { class_resource_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    resource: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                resource: typeof args.resource === 'object'
                ? args.resource.class_resource_id
                : args.resource,
                }

    return edit.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{resource}', parsedArgs.resource.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClassResourceController::edit
 * @see app/Http/Controllers/ClassResourceController.php:53
 * @route '/instructor/classes/{section}/resources/{resource}/edit'
 */
edit.get = (args: { section: number | { section_id: number }, resource: number | { class_resource_id: number } } | [section: number | { section_id: number }, resource: number | { class_resource_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ClassResourceController::edit
 * @see app/Http/Controllers/ClassResourceController.php:53
 * @route '/instructor/classes/{section}/resources/{resource}/edit'
 */
edit.head = (args: { section: number | { section_id: number }, resource: number | { class_resource_id: number } } | [section: number | { section_id: number }, resource: number | { class_resource_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})
const resources = {
    create: Object.assign(create, create),
edit: Object.assign(edit, edit),
}

export default resources