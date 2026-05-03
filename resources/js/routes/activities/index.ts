import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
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
* @see \App\Http\Controllers\ActivityController::grades
 * @see app/Http/Controllers/ActivityController.php:156
 * @route '/activities/{activity}/grades'
 */
export const grades = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: grades.url(args, options),
    method: 'post',
})

grades.definition = {
    methods: ["post"],
    url: '/activities/{activity}/grades',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ActivityController::grades
 * @see app/Http/Controllers/ActivityController.php:156
 * @route '/activities/{activity}/grades'
 */
grades.url = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions) => {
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

    return grades.definition.url
            .replace('{activity}', parsedArgs.activity.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ActivityController::grades
 * @see app/Http/Controllers/ActivityController.php:156
 * @route '/activities/{activity}/grades'
 */
grades.post = (args: { activity: number | { activity_id: number } } | [activity: number | { activity_id: number } ] | number | { activity_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: grades.url(args, options),
    method: 'post',
})
const activities = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
copy: Object.assign(copy, copy),
grades: Object.assign(grades, grades),
}

export default activities