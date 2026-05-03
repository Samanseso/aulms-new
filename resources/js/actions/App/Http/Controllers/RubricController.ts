import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\RubricController::index
 * @see app/Http/Controllers/RubricController.php:15
 * @route '/instructor/rubrics'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/instructor/rubrics',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RubricController::index
 * @see app/Http/Controllers/RubricController.php:15
 * @route '/instructor/rubrics'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RubricController::index
 * @see app/Http/Controllers/RubricController.php:15
 * @route '/instructor/rubrics'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\RubricController::index
 * @see app/Http/Controllers/RubricController.php:15
 * @route '/instructor/rubrics'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RubricController::apiIndex
 * @see app/Http/Controllers/RubricController.php:20
 * @route '/api/rubrics'
 */
export const apiIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: apiIndex.url(options),
    method: 'get',
})

apiIndex.definition = {
    methods: ["get","head"],
    url: '/api/rubrics',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RubricController::apiIndex
 * @see app/Http/Controllers/RubricController.php:20
 * @route '/api/rubrics'
 */
apiIndex.url = (options?: RouteQueryOptions) => {
    return apiIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RubricController::apiIndex
 * @see app/Http/Controllers/RubricController.php:20
 * @route '/api/rubrics'
 */
apiIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: apiIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\RubricController::apiIndex
 * @see app/Http/Controllers/RubricController.php:20
 * @route '/api/rubrics'
 */
apiIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: apiIndex.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RubricController::apiStore
 * @see app/Http/Controllers/RubricController.php:34
 * @route '/api/rubrics'
 */
export const apiStore = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: apiStore.url(options),
    method: 'post',
})

apiStore.definition = {
    methods: ["post"],
    url: '/api/rubrics',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\RubricController::apiStore
 * @see app/Http/Controllers/RubricController.php:34
 * @route '/api/rubrics'
 */
apiStore.url = (options?: RouteQueryOptions) => {
    return apiStore.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RubricController::apiStore
 * @see app/Http/Controllers/RubricController.php:34
 * @route '/api/rubrics'
 */
apiStore.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: apiStore.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\RubricController::apiUpdate
 * @see app/Http/Controllers/RubricController.php:89
 * @route '/api/rubrics/{rubric}'
 */
export const apiUpdate = (args: { rubric: number | { rubric_id: number } } | [rubric: number | { rubric_id: number } ] | number | { rubric_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: apiUpdate.url(args, options),
    method: 'patch',
})

apiUpdate.definition = {
    methods: ["patch"],
    url: '/api/rubrics/{rubric}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\RubricController::apiUpdate
 * @see app/Http/Controllers/RubricController.php:89
 * @route '/api/rubrics/{rubric}'
 */
apiUpdate.url = (args: { rubric: number | { rubric_id: number } } | [rubric: number | { rubric_id: number } ] | number | { rubric_id: number }, options?: RouteQueryOptions) => {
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

    return apiUpdate.definition.url
            .replace('{rubric}', parsedArgs.rubric.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\RubricController::apiUpdate
 * @see app/Http/Controllers/RubricController.php:89
 * @route '/api/rubrics/{rubric}'
 */
apiUpdate.patch = (args: { rubric: number | { rubric_id: number } } | [rubric: number | { rubric_id: number } ] | number | { rubric_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: apiUpdate.url(args, options),
    method: 'patch',
})
const RubricController = { index, apiIndex, apiStore, apiUpdate }

export default RubricController