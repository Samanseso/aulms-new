import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\LessonController::store
 * @see app/Http/Controllers/LessonController.php:87
 * @route '/lessons'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/lessons',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\LessonController::store
 * @see app/Http/Controllers/LessonController.php:87
 * @route '/lessons'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LessonController::store
 * @see app/Http/Controllers/LessonController.php:87
 * @route '/lessons'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\LessonController::update
 * @see app/Http/Controllers/LessonController.php:116
 * @route '/lessons/{lesson}'
 */
export const update = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/lessons/{lesson}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\LessonController::update
 * @see app/Http/Controllers/LessonController.php:116
 * @route '/lessons/{lesson}'
 */
update.url = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { lesson: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'lesson_id' in args) {
            args = { lesson: args.lesson_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    lesson: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        lesson: typeof args.lesson === 'object'
                ? args.lesson.lesson_id
                : args.lesson,
                }

    return update.definition.url
            .replace('{lesson}', parsedArgs.lesson.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LessonController::update
 * @see app/Http/Controllers/LessonController.php:116
 * @route '/lessons/{lesson}'
 */
update.patch = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\LessonController::destroy
 * @see app/Http/Controllers/LessonController.php:139
 * @route '/lessons/{lesson}'
 */
export const destroy = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/lessons/{lesson}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\LessonController::destroy
 * @see app/Http/Controllers/LessonController.php:139
 * @route '/lessons/{lesson}'
 */
destroy.url = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { lesson: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'lesson_id' in args) {
            args = { lesson: args.lesson_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    lesson: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        lesson: typeof args.lesson === 'object'
                ? args.lesson.lesson_id
                : args.lesson,
                }

    return destroy.definition.url
            .replace('{lesson}', parsedArgs.lesson.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LessonController::destroy
 * @see app/Http/Controllers/LessonController.php:139
 * @route '/lessons/{lesson}'
 */
destroy.delete = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\LessonController::copy
 * @see app/Http/Controllers/LessonController.php:151
 * @route '/lessons/{lesson}/copy'
 */
export const copy = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

copy.definition = {
    methods: ["post"],
    url: '/lessons/{lesson}/copy',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\LessonController::copy
 * @see app/Http/Controllers/LessonController.php:151
 * @route '/lessons/{lesson}/copy'
 */
copy.url = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { lesson: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'lesson_id' in args) {
            args = { lesson: args.lesson_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    lesson: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        lesson: typeof args.lesson === 'object'
                ? args.lesson.lesson_id
                : args.lesson,
                }

    return copy.definition.url
            .replace('{lesson}', parsedArgs.lesson.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LessonController::copy
 * @see app/Http/Controllers/LessonController.php:151
 * @route '/lessons/{lesson}/copy'
 */
copy.post = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})
const lessons = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
copy: Object.assign(copy, copy),
}

export default lessons