import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\RubricController::index
 * @see app/Http/Controllers/RubricController.php:20
 * @route '/api/rubrics'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/api/rubrics',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RubricController::index
 * @see app/Http/Controllers/RubricController.php:20
 * @route '/api/rubrics'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RubricController::index
 * @see app/Http/Controllers/RubricController.php:20
 * @route '/api/rubrics'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\RubricController::index
 * @see app/Http/Controllers/RubricController.php:20
 * @route '/api/rubrics'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RubricController::store
 * @see app/Http/Controllers/RubricController.php:34
 * @route '/api/rubrics'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/api/rubrics',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\RubricController::store
 * @see app/Http/Controllers/RubricController.php:34
 * @route '/api/rubrics'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RubricController::store
 * @see app/Http/Controllers/RubricController.php:34
 * @route '/api/rubrics'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\RubricController::update
 * @see app/Http/Controllers/RubricController.php:89
 * @route '/api/rubrics/{rubric}'
 */
export const update = (args: { rubric: number | { rubric_id: number } } | [rubric: number | { rubric_id: number } ] | number | { rubric_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/api/rubrics/{rubric}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\RubricController::update
 * @see app/Http/Controllers/RubricController.php:89
 * @route '/api/rubrics/{rubric}'
 */
update.url = (args: { rubric: number | { rubric_id: number } } | [rubric: number | { rubric_id: number } ] | number | { rubric_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { rubric: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'rubric_id' in args) {
            args = { rubric: args.rubric_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    rubric: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        rubric: typeof args.rubric === 'object'
                ? args.rubric.rubric_id
                : args.rubric,
                }

    return update.definition.url
            .replace('{rubric}', parsedArgs.rubric.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\RubricController::update
 * @see app/Http/Controllers/RubricController.php:89
 * @route '/api/rubrics/{rubric}'
 */
update.patch = (args: { rubric: number | { rubric_id: number } } | [rubric: number | { rubric_id: number } ] | number | { rubric_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})
const rubrics = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
}

export default rubrics