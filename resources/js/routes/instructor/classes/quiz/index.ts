import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\QuizController::create
 * @see app/Http/Controllers/QuizController.php:32
 * @route '/instructor/classes/{section}/quiz/create'
 */
export const create = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/quiz/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::create
 * @see app/Http/Controllers/QuizController.php:32
 * @route '/instructor/classes/{section}/quiz/create'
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
* @see \App\Http\Controllers\QuizController::create
 * @see app/Http/Controllers/QuizController.php:32
 * @route '/instructor/classes/{section}/quiz/create'
 */
create.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::create
 * @see app/Http/Controllers/QuizController.php:32
 * @route '/instructor/classes/{section}/quiz/create'
 */
create.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::show
 * @see app/Http/Controllers/QuizController.php:52
 * @route '/instructor/classes/{section}/quiz/{quiz}'
 */
export const show = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/quiz/{quiz}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::show
 * @see app/Http/Controllers/QuizController.php:52
 * @route '/instructor/classes/{section}/quiz/{quiz}'
 */
show.url = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    quiz: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return show.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::show
 * @see app/Http/Controllers/QuizController.php:52
 * @route '/instructor/classes/{section}/quiz/{quiz}'
 */
show.get = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::show
 * @see app/Http/Controllers/QuizController.php:52
 * @route '/instructor/classes/{section}/quiz/{quiz}'
 */
show.head = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/quiz/{quiz}/questions'
 */
export const questions = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: questions.url(args, options),
    method: 'get',
})

questions.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/quiz/{quiz}/questions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/quiz/{quiz}/questions'
 */
questions.url = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    quiz: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return questions.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/quiz/{quiz}/questions'
 */
questions.get = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: questions.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/quiz/{quiz}/questions'
 */
questions.head = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: questions.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::edit
 * @see app/Http/Controllers/QuizController.php:42
 * @route '/instructor/classes/{section}/quiz/{quiz}/edit'
 */
export const edit = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/quiz/{quiz}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::edit
 * @see app/Http/Controllers/QuizController.php:42
 * @route '/instructor/classes/{section}/quiz/{quiz}/edit'
 */
edit.url = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    quiz: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return edit.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::edit
 * @see app/Http/Controllers/QuizController.php:42
 * @route '/instructor/classes/{section}/quiz/{quiz}/edit'
 */
edit.get = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::edit
 * @see app/Http/Controllers/QuizController.php:42
 * @route '/instructor/classes/{section}/quiz/{quiz}/edit'
 */
edit.head = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})
const quiz = {
    create: Object.assign(create, create),
show: Object.assign(show, show),
questions: Object.assign(questions, questions),
edit: Object.assign(edit, edit),
}

export default quiz