import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:18
 * @route '/user/instructor'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/user/instructor',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:18
 * @route '/user/instructor'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:18
 * @route '/user/instructor'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:18
 * @route '/user/instructor'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\InstructorController::store
 * @see app/Http/Controllers/InstructorController.php:45
 * @route '/user/instructor'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/user/instructor',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\InstructorController::store
 * @see app/Http/Controllers/InstructorController.php:45
 * @route '/user/instructor'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\InstructorController::store
 * @see app/Http/Controllers/InstructorController.php:45
 * @route '/user/instructor'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\InstructorController::update
 * @see app/Http/Controllers/InstructorController.php:96
 * @route '/user/instructor/{instructor}'
 */
export const update = (args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number } ] | number | { instructor_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/user/instructor/{instructor}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\InstructorController::update
 * @see app/Http/Controllers/InstructorController.php:96
 * @route '/user/instructor/{instructor}'
 */
update.url = (args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number } ] | number | { instructor_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { instructor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'instructor_id' in args) {
            args = { instructor: args.instructor_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    instructor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        instructor: typeof args.instructor === 'object'
                ? args.instructor.instructor_id
                : args.instructor,
                }

    return update.definition.url
            .replace('{instructor}', parsedArgs.instructor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\InstructorController::update
 * @see app/Http/Controllers/InstructorController.php:96
 * @route '/user/instructor/{instructor}'
 */
update.patch = (args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number } ] | number | { instructor_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})
const InstructorController = { index, store, update }

export default InstructorController