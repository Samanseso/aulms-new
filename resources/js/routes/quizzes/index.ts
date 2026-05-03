import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\QuizController::store
 * @see app/Http/Controllers/QuizController.php:62
 * @route '/quizzes'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/quizzes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\QuizController::store
 * @see app/Http/Controllers/QuizController.php:62
 * @route '/quizzes'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::store
 * @see app/Http/Controllers/QuizController.php:62
 * @route '/quizzes'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\QuizController::update
 * @see app/Http/Controllers/QuizController.php:81
 * @route '/quizzes/{quiz}'
 */
export const update = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/quizzes/{quiz}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\QuizController::update
 * @see app/Http/Controllers/QuizController.php:81
 * @route '/quizzes/{quiz}'
 */
update.url = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { quiz: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'quiz_id' in args) {
            args = { quiz: args.quiz_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    quiz: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return update.definition.url
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::update
 * @see app/Http/Controllers/QuizController.php:81
 * @route '/quizzes/{quiz}'
 */
update.patch = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\QuizController::destroy
 * @see app/Http/Controllers/QuizController.php:94
 * @route '/quizzes/{quiz}'
 */
export const destroy = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/quizzes/{quiz}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\QuizController::destroy
 * @see app/Http/Controllers/QuizController.php:94
 * @route '/quizzes/{quiz}'
 */
destroy.url = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { quiz: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'quiz_id' in args) {
            args = { quiz: args.quiz_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    quiz: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return destroy.definition.url
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::destroy
 * @see app/Http/Controllers/QuizController.php:94
 * @route '/quizzes/{quiz}'
 */
destroy.delete = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\QuizController::copy
 * @see app/Http/Controllers/QuizController.php:106
 * @route '/quizzes/{quiz}/copy'
 */
export const copy = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

copy.definition = {
    methods: ["post"],
    url: '/quizzes/{quiz}/copy',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\QuizController::copy
 * @see app/Http/Controllers/QuizController.php:106
 * @route '/quizzes/{quiz}/copy'
 */
copy.url = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { quiz: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'quiz_id' in args) {
            args = { quiz: args.quiz_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    quiz: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return copy.definition.url
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::copy
 * @see app/Http/Controllers/QuizController.php:106
 * @route '/quizzes/{quiz}/copy'
 */
copy.post = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\QuizController::finalize
 * @see app/Http/Controllers/QuizController.php:232
 * @route '/quizzes/{quiz}/finalize'
 */
export const finalize = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: finalize.url(args, options),
    method: 'patch',
})

finalize.definition = {
    methods: ["patch"],
    url: '/quizzes/{quiz}/finalize',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\QuizController::finalize
 * @see app/Http/Controllers/QuizController.php:232
 * @route '/quizzes/{quiz}/finalize'
 */
finalize.url = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { quiz: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'quiz_id' in args) {
            args = { quiz: args.quiz_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    quiz: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return finalize.definition.url
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::finalize
 * @see app/Http/Controllers/QuizController.php:232
 * @route '/quizzes/{quiz}/finalize'
 */
finalize.patch = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: finalize.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\QuizController::postToStudents
 * @see app/Http/Controllers/QuizController.php:222
 * @route '/quizzes/{quiz}/post-to-students'
 */
export const postToStudents = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: postToStudents.url(args, options),
    method: 'post',
})

postToStudents.definition = {
    methods: ["post"],
    url: '/quizzes/{quiz}/post-to-students',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\QuizController::postToStudents
 * @see app/Http/Controllers/QuizController.php:222
 * @route '/quizzes/{quiz}/post-to-students'
 */
postToStudents.url = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { quiz: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'quiz_id' in args) {
            args = { quiz: args.quiz_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    quiz: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return postToStudents.definition.url
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::postToStudents
 * @see app/Http/Controllers/QuizController.php:222
 * @route '/quizzes/{quiz}/post-to-students'
 */
postToStudents.post = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: postToStudents.url(args, options),
    method: 'post',
})
const quizzes = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
copy: Object.assign(copy, copy),
finalize: Object.assign(finalize, finalize),
postToStudents: Object.assign(postToStudents, postToStudents),
}

export default quizzes