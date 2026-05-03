import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\EnrollmentController::store
 * @see app/Http/Controllers/EnrollmentController.php:13
 * @route '/academic/enrollment'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/academic/enrollment',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\EnrollmentController::store
 * @see app/Http/Controllers/EnrollmentController.php:13
 * @route '/academic/enrollment'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\EnrollmentController::store
 * @see app/Http/Controllers/EnrollmentController.php:13
 * @route '/academic/enrollment'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\EnrollmentController::bulk_delete
 * @see app/Http/Controllers/EnrollmentController.php:50
 * @route '/academic/enrollment/bulk_delete'
 */
export const bulk_delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: bulk_delete.url(options),
    method: 'delete',
})

bulk_delete.definition = {
    methods: ["delete"],
    url: '/academic/enrollment/bulk_delete',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\EnrollmentController::bulk_delete
 * @see app/Http/Controllers/EnrollmentController.php:50
 * @route '/academic/enrollment/bulk_delete'
 */
bulk_delete.url = (options?: RouteQueryOptions) => {
    return bulk_delete.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\EnrollmentController::bulk_delete
 * @see app/Http/Controllers/EnrollmentController.php:50
 * @route '/academic/enrollment/bulk_delete'
 */
bulk_delete.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: bulk_delete.url(options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\EnrollmentController::destroy
 * @see app/Http/Controllers/EnrollmentController.php:43
 * @route '/academic/enrollment/{enrollment}'
 */
export const destroy = (args: { enrollment: number | { enrollment_id: number } } | [enrollment: number | { enrollment_id: number } ] | number | { enrollment_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/academic/enrollment/{enrollment}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\EnrollmentController::destroy
 * @see app/Http/Controllers/EnrollmentController.php:43
 * @route '/academic/enrollment/{enrollment}'
 */
destroy.url = (args: { enrollment: number | { enrollment_id: number } } | [enrollment: number | { enrollment_id: number } ] | number | { enrollment_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { enrollment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'enrollment_id' in args) {
            args = { enrollment: args.enrollment_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    enrollment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        enrollment: typeof args.enrollment === 'object'
                ? args.enrollment.enrollment_id
                : args.enrollment,
                }

    return destroy.definition.url
            .replace('{enrollment}', parsedArgs.enrollment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\EnrollmentController::destroy
 * @see app/Http/Controllers/EnrollmentController.php:43
 * @route '/academic/enrollment/{enrollment}'
 */
destroy.delete = (args: { enrollment: number | { enrollment_id: number } } | [enrollment: number | { enrollment_id: number } ] | number | { enrollment_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})
const enrollment = {
    store: Object.assign(store, store),
bulk_delete: Object.assign(bulk_delete, bulk_delete),
destroy: Object.assign(destroy, destroy),
}

export default enrollment