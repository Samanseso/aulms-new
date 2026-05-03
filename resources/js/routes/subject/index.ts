import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\SubjectController::index
 * @see app/Http/Controllers/SubjectController.php:18
 * @route '/academic/subject'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/academic/subject',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SubjectController::index
 * @see app/Http/Controllers/SubjectController.php:18
 * @route '/academic/subject'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SubjectController::index
 * @see app/Http/Controllers/SubjectController.php:18
 * @route '/academic/subject'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SubjectController::index
 * @see app/Http/Controllers/SubjectController.php:18
 * @route '/academic/subject'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\SubjectController::store
 * @see app/Http/Controllers/SubjectController.php:75
 * @route '/academic/subject'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/academic/subject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SubjectController::store
 * @see app/Http/Controllers/SubjectController.php:75
 * @route '/academic/subject'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SubjectController::store
 * @see app/Http/Controllers/SubjectController.php:75
 * @route '/academic/subject'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SubjectController::update
 * @see app/Http/Controllers/SubjectController.php:100
 * @route '/academic/subject/{subject}'
 */
export const update = (args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number } ] | number | { subject_id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/academic/subject/{subject}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\SubjectController::update
 * @see app/Http/Controllers/SubjectController.php:100
 * @route '/academic/subject/{subject}'
 */
update.url = (args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number } ] | number | { subject_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subject: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'subject_id' in args) {
            args = { subject: args.subject_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    subject: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        subject: typeof args.subject === 'object'
                ? args.subject.subject_id
                : args.subject,
                }

    return update.definition.url
            .replace('{subject}', parsedArgs.subject.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SubjectController::update
 * @see app/Http/Controllers/SubjectController.php:100
 * @route '/academic/subject/{subject}'
 */
update.put = (args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number } ] | number | { subject_id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\SubjectController::update
 * @see app/Http/Controllers/SubjectController.php:100
 * @route '/academic/subject/{subject}'
 */
update.patch = (args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number } ] | number | { subject_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\SubjectController::destroy
 * @see app/Http/Controllers/SubjectController.php:121
 * @route '/academic/subject/{subject}'
 */
export const destroy = (args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number } ] | number | { subject_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/academic/subject/{subject}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\SubjectController::destroy
 * @see app/Http/Controllers/SubjectController.php:121
 * @route '/academic/subject/{subject}'
 */
destroy.url = (args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number } ] | number | { subject_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subject: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'subject_id' in args) {
            args = { subject: args.subject_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    subject: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        subject: typeof args.subject === 'object'
                ? args.subject.subject_id
                : args.subject,
                }

    return destroy.definition.url
            .replace('{subject}', parsedArgs.subject.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SubjectController::destroy
 * @see app/Http/Controllers/SubjectController.php:121
 * @route '/academic/subject/{subject}'
 */
destroy.delete = (args: { subject: number | { subject_id: number } } | [subject: number | { subject_id: number } ] | number | { subject_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})
const subject = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default subject