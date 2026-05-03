import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ClassResourceController::index
 * @see app/Http/Controllers/ClassResourceController.php:20
 * @route '/instructor/classes/{section}/resources'
 */
export const index = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/resources',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClassResourceController::index
 * @see app/Http/Controllers/ClassResourceController.php:20
 * @route '/instructor/classes/{section}/resources'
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
* @see \App\Http\Controllers\ClassResourceController::index
 * @see app/Http/Controllers/ClassResourceController.php:20
 * @route '/instructor/classes/{section}/resources'
 */
index.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ClassResourceController::index
 * @see app/Http/Controllers/ClassResourceController.php:20
 * @route '/instructor/classes/{section}/resources'
 */
index.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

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

/**
* @see \App\Http\Controllers\ClassResourceController::store
 * @see app/Http/Controllers/ClassResourceController.php:69
 * @route '/class-resources'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/class-resources',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClassResourceController::store
 * @see app/Http/Controllers/ClassResourceController.php:69
 * @route '/class-resources'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClassResourceController::store
 * @see app/Http/Controllers/ClassResourceController.php:69
 * @route '/class-resources'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClassResourceController::update
 * @see app/Http/Controllers/ClassResourceController.php:89
 * @route '/class-resources/{resource}'
 */
export const update = (args: { resource: number | { class_resource_id: number } } | [resource: number | { class_resource_id: number } ] | number | { class_resource_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/class-resources/{resource}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\ClassResourceController::update
 * @see app/Http/Controllers/ClassResourceController.php:89
 * @route '/class-resources/{resource}'
 */
update.url = (args: { resource: number | { class_resource_id: number } } | [resource: number | { class_resource_id: number } ] | number | { class_resource_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { resource: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'class_resource_id' in args) {
            args = { resource: args.class_resource_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    resource: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        resource: typeof args.resource === 'object'
                ? args.resource.class_resource_id
                : args.resource,
                }

    return update.definition.url
            .replace('{resource}', parsedArgs.resource.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClassResourceController::update
 * @see app/Http/Controllers/ClassResourceController.php:89
 * @route '/class-resources/{resource}'
 */
update.patch = (args: { resource: number | { class_resource_id: number } } | [resource: number | { class_resource_id: number } ] | number | { class_resource_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\ClassResourceController::destroy
 * @see app/Http/Controllers/ClassResourceController.php:103
 * @route '/class-resources/{resource}'
 */
export const destroy = (args: { resource: number | { class_resource_id: number } } | [resource: number | { class_resource_id: number } ] | number | { class_resource_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/class-resources/{resource}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ClassResourceController::destroy
 * @see app/Http/Controllers/ClassResourceController.php:103
 * @route '/class-resources/{resource}'
 */
destroy.url = (args: { resource: number | { class_resource_id: number } } | [resource: number | { class_resource_id: number } ] | number | { class_resource_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { resource: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'class_resource_id' in args) {
            args = { resource: args.class_resource_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    resource: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        resource: typeof args.resource === 'object'
                ? args.resource.class_resource_id
                : args.resource,
                }

    return destroy.definition.url
            .replace('{resource}', parsedArgs.resource.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClassResourceController::destroy
 * @see app/Http/Controllers/ClassResourceController.php:103
 * @route '/class-resources/{resource}'
 */
destroy.delete = (args: { resource: number | { class_resource_id: number } } | [resource: number | { class_resource_id: number } ] | number | { class_resource_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\ClassResourceController::copy
 * @see app/Http/Controllers/ClassResourceController.php:114
 * @route '/class-resources/{resource}/copy'
 */
export const copy = (args: { resource: number | { class_resource_id: number } } | [resource: number | { class_resource_id: number } ] | number | { class_resource_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

copy.definition = {
    methods: ["post"],
    url: '/class-resources/{resource}/copy',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClassResourceController::copy
 * @see app/Http/Controllers/ClassResourceController.php:114
 * @route '/class-resources/{resource}/copy'
 */
copy.url = (args: { resource: number | { class_resource_id: number } } | [resource: number | { class_resource_id: number } ] | number | { class_resource_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { resource: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'class_resource_id' in args) {
            args = { resource: args.class_resource_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    resource: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        resource: typeof args.resource === 'object'
                ? args.resource.class_resource_id
                : args.resource,
                }

    return copy.definition.url
            .replace('{resource}', parsedArgs.resource.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClassResourceController::copy
 * @see app/Http/Controllers/ClassResourceController.php:114
 * @route '/class-resources/{resource}/copy'
 */
copy.post = (args: { resource: number | { class_resource_id: number } } | [resource: number | { class_resource_id: number } ] | number | { class_resource_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})
const ClassResourceController = { index, create, edit, store, update, destroy, copy }

export default ClassResourceController