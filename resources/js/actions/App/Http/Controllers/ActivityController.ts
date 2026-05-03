import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ActivityController::index
 * @see app/Http/Controllers/ActivityController.php:19
 * @route '/instructor/classes/{section}/written-works'
 */
export const index = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/written-works',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ActivityController::index
 * @see app/Http/Controllers/ActivityController.php:19
 * @route '/instructor/classes/{section}/written-works'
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
* @see \App\Http\Controllers\ActivityController::index
 * @see app/Http/Controllers/ActivityController.php:19
 * @route '/instructor/classes/{section}/written-works'
 */
index.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ActivityController::index
 * @see app/Http/Controllers/ActivityController.php:19
 * @route '/instructor/classes/{section}/written-works'
 */
index.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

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

/**
* @see \App\Http\Controllers\ActivityController::store
 * @see app/Http/Controllers/ActivityController.php:93
 * @route '/activities'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/activities',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ActivityController::store
 * @see app/Http/Controllers/ActivityController.php:93
 * @route '/activities'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ActivityController::store
 * @see app/Http/Controllers/ActivityController.php:93
 * @route '/activities'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ActivityController::update
 * @see app/Http/Controllers/ActivityController.php:109
 * @route '/activities/{activity}'
 */
export const update = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/activities/{activity}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\ActivityController::update
 * @see app/Http/Controllers/ActivityController.php:109
 * @route '/activities/{activity}'
 */
update.url = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { activity: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'activity_id' in args) {
            args = { activity: args.activity_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    activity: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        activity: typeof args.activity === 'object'
                ? args.activity.activity_id
                : args.activity,
                }

    return update.definition.url
            .replace('{activity}', parsedArgs.activity.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ActivityController::update
 * @see app/Http/Controllers/ActivityController.php:109
 * @route '/activities/{activity}'
 */
update.patch = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\ActivityController::destroy
 * @see app/Http/Controllers/ActivityController.php:119
 * @route '/activities/{activity}'
 */
export const destroy = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/activities/{activity}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ActivityController::destroy
 * @see app/Http/Controllers/ActivityController.php:119
 * @route '/activities/{activity}'
 */
destroy.url = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { activity: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'activity_id' in args) {
            args = { activity: args.activity_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    activity: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        activity: typeof args.activity === 'object'
                ? args.activity.activity_id
                : args.activity,
                }

    return destroy.definition.url
            .replace('{activity}', parsedArgs.activity.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ActivityController::destroy
 * @see app/Http/Controllers/ActivityController.php:119
 * @route '/activities/{activity}'
 */
destroy.delete = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\ActivityController::copy
 * @see app/Http/Controllers/ActivityController.php:130
 * @route '/activities/{activity}/copy'
 */
export const copy = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

copy.definition = {
    methods: ["post"],
    url: '/activities/{activity}/copy',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ActivityController::copy
 * @see app/Http/Controllers/ActivityController.php:130
 * @route '/activities/{activity}/copy'
 */
copy.url = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { activity: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'activity_id' in args) {
            args = { activity: args.activity_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    activity: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        activity: typeof args.activity === 'object'
                ? args.activity.activity_id
                : args.activity,
                }

    return copy.definition.url
            .replace('{activity}', parsedArgs.activity.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ActivityController::copy
 * @see app/Http/Controllers/ActivityController.php:130
 * @route '/activities/{activity}/copy'
 */
copy.post = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ActivityController::postGrades
 * @see app/Http/Controllers/ActivityController.php:156
 * @route '/activities/{activity}/grades'
 */
export const postGrades = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: postGrades.url(args, options),
    method: 'post',
})

postGrades.definition = {
    methods: ["post"],
    url: '/activities/{activity}/grades',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ActivityController::postGrades
 * @see app/Http/Controllers/ActivityController.php:156
 * @route '/activities/{activity}/grades'
 */
postGrades.url = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { activity: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'activity_id' in args) {
            args = { activity: args.activity_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    activity: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        activity: typeof args.activity === 'object'
                ? args.activity.activity_id
                : args.activity,
                }

    return postGrades.definition.url
            .replace('{activity}', parsedArgs.activity.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ActivityController::postGrades
 * @see app/Http/Controllers/ActivityController.php:156
 * @route '/activities/{activity}/grades'
 */
postGrades.post = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: postGrades.url(args, options),
    method: 'post',
})
const ActivityController = { index, create, show, edit, store, update, destroy, copy, postGrades }

export default ActivityController