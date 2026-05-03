import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\StudentLmsController::index
 * @see app/Http/Controllers/StudentLmsController.php:209
 * @route '/lms/classes/{section}/{assessmentType}'
 */
export const index = (args: { section: number | { section_id: number }, assessmentType: string | number } | [section: number | { section_id: number }, assessmentType: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/{assessmentType}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::index
 * @see app/Http/Controllers/StudentLmsController.php:209
 * @route '/lms/classes/{section}/{assessmentType}'
 */
index.url = (args: { section: number | { section_id: number }, assessmentType: string | number } | [section: number | { section_id: number }, assessmentType: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    assessmentType: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                assessmentType: args.assessmentType,
                }

    return index.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{assessmentType}', parsedArgs.assessmentType.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::index
 * @see app/Http/Controllers/StudentLmsController.php:209
 * @route '/lms/classes/{section}/{assessmentType}'
 */
index.get = (args: { section: number | { section_id: number }, assessmentType: string | number } | [section: number | { section_id: number }, assessmentType: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::index
 * @see app/Http/Controllers/StudentLmsController.php:209
 * @route '/lms/classes/{section}/{assessmentType}'
 */
index.head = (args: { section: number | { section_id: number }, assessmentType: string | number } | [section: number | { section_id: number }, assessmentType: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::show
 * @see app/Http/Controllers/StudentLmsController.php:233
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
export const show = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/{assessmentType}/{quiz}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::show
 * @see app/Http/Controllers/StudentLmsController.php:233
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
show.url = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    assessmentType: args[1],
                    quiz: args[2],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                assessmentType: args.assessmentType,
                                quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return show.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{assessmentType}', parsedArgs.assessmentType.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::show
 * @see app/Http/Controllers/StudentLmsController.php:233
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
show.get = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::show
 * @see app/Http/Controllers/StudentLmsController.php:233
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
show.head = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::submit
 * @see app/Http/Controllers/StudentLmsController.php:263
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
export const submit = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submit.url(args, options),
    method: 'post',
})

submit.definition = {
    methods: ["post"],
    url: '/lms/classes/{section}/{assessmentType}/{quiz}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StudentLmsController::submit
 * @see app/Http/Controllers/StudentLmsController.php:263
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
submit.url = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    assessmentType: args[1],
                    quiz: args[2],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                assessmentType: args.assessmentType,
                                quiz: typeof args.quiz === 'object'
                ? args.quiz.quiz_id
                : args.quiz,
                }

    return submit.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{assessmentType}', parsedArgs.assessmentType.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::submit
 * @see app/Http/Controllers/StudentLmsController.php:263
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
submit.post = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submit.url(args, options),
    method: 'post',
})
const assessments = {
    index: Object.assign(index, index),
show: Object.assign(show, show),
submit: Object.assign(submit, submit),
}

export default assessments