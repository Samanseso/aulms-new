import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\UserController::activate
 * @see app/Http/Controllers/UserController.php:17
 * @route '/user/activate/{user}'
 */
export const activate = (args: { user: number | { user_id: number } } | [user: number | { user_id: number } ] | number | { user_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: activate.url(args, options),
    method: 'patch',
})

activate.definition = {
    methods: ["patch"],
    url: '/user/activate/{user}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\UserController::activate
 * @see app/Http/Controllers/UserController.php:17
 * @route '/user/activate/{user}'
 */
activate.url = (args: { user: number | { user_id: number } } | [user: number | { user_id: number } ] | number | { user_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'user_id' in args) {
            args = { user: args.user_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.user_id
                : args.user,
                }

    return activate.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\UserController::activate
 * @see app/Http/Controllers/UserController.php:17
 * @route '/user/activate/{user}'
 */
activate.patch = (args: { user: number | { user_id: number } } | [user: number | { user_id: number } ] | number | { user_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: activate.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\UserController::deactivate
 * @see app/Http/Controllers/UserController.php:30
 * @route '/user/deactivate/{user}'
 */
export const deactivate = (args: { user: number | { user_id: number } } | [user: number | { user_id: number } ] | number | { user_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: deactivate.url(args, options),
    method: 'patch',
})

deactivate.definition = {
    methods: ["patch"],
    url: '/user/deactivate/{user}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\UserController::deactivate
 * @see app/Http/Controllers/UserController.php:30
 * @route '/user/deactivate/{user}'
 */
deactivate.url = (args: { user: number | { user_id: number } } | [user: number | { user_id: number } ] | number | { user_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'user_id' in args) {
            args = { user: args.user_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.user_id
                : args.user,
                }

    return deactivate.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\UserController::deactivate
 * @see app/Http/Controllers/UserController.php:30
 * @route '/user/deactivate/{user}'
 */
deactivate.patch = (args: { user: number | { user_id: number } } | [user: number | { user_id: number } ] | number | { user_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: deactivate.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\UserController::destroy
 * @see app/Http/Controllers/UserController.php:83
 * @route '/user/delete/{user}'
 */
export const destroy = (args: { user: number | { user_id: number } } | [user: number | { user_id: number } ] | number | { user_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/user/delete/{user}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\UserController::destroy
 * @see app/Http/Controllers/UserController.php:83
 * @route '/user/delete/{user}'
 */
destroy.url = (args: { user: number | { user_id: number } } | [user: number | { user_id: number } ] | number | { user_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'user_id' in args) {
            args = { user: args.user_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.user_id
                : args.user,
                }

    return destroy.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\UserController::destroy
 * @see app/Http/Controllers/UserController.php:83
 * @route '/user/delete/{user}'
 */
destroy.delete = (args: { user: number | { user_id: number } } | [user: number | { user_id: number } ] | number | { user_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\UserController::bulk_activate
 * @see app/Http/Controllers/UserController.php:43
 * @route '/user/bulk_activate'
 */
export const bulk_activate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulk_activate.url(options),
    method: 'post',
})

bulk_activate.definition = {
    methods: ["post"],
    url: '/user/bulk_activate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\UserController::bulk_activate
 * @see app/Http/Controllers/UserController.php:43
 * @route '/user/bulk_activate'
 */
bulk_activate.url = (options?: RouteQueryOptions) => {
    return bulk_activate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\UserController::bulk_activate
 * @see app/Http/Controllers/UserController.php:43
 * @route '/user/bulk_activate'
 */
bulk_activate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulk_activate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\UserController::bulk_deactivate
 * @see app/Http/Controllers/UserController.php:63
 * @route '/user/bulk_deactivate'
 */
export const bulk_deactivate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulk_deactivate.url(options),
    method: 'post',
})

bulk_deactivate.definition = {
    methods: ["post"],
    url: '/user/bulk_deactivate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\UserController::bulk_deactivate
 * @see app/Http/Controllers/UserController.php:63
 * @route '/user/bulk_deactivate'
 */
bulk_deactivate.url = (options?: RouteQueryOptions) => {
    return bulk_deactivate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\UserController::bulk_deactivate
 * @see app/Http/Controllers/UserController.php:63
 * @route '/user/bulk_deactivate'
 */
bulk_deactivate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulk_deactivate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\UserController::bulk_delete
 * @see app/Http/Controllers/UserController.php:107
 * @route '/user/bulk_delete'
 */
export const bulk_delete = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulk_delete.url(options),
    method: 'post',
})

bulk_delete.definition = {
    methods: ["post"],
    url: '/user/bulk_delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\UserController::bulk_delete
 * @see app/Http/Controllers/UserController.php:107
 * @route '/user/bulk_delete'
 */
bulk_delete.url = (options?: RouteQueryOptions) => {
    return bulk_delete.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\UserController::bulk_delete
 * @see app/Http/Controllers/UserController.php:107
 * @route '/user/bulk_delete'
 */
bulk_delete.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulk_delete.url(options),
    method: 'post',
})
const user = {
    activate: Object.assign(activate, activate),
deactivate: Object.assign(deactivate, deactivate),
destroy: Object.assign(destroy, destroy),
bulk_activate: Object.assign(bulk_activate, bulk_activate),
bulk_deactivate: Object.assign(bulk_deactivate, bulk_deactivate),
bulk_delete: Object.assign(bulk_delete, bulk_delete),
}

export default user