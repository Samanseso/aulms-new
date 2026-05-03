import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\QuizController::quiz
 * @see app/Http/Controllers/QuizController.php:22
 * @route '/instructor/classes/{section}/quiz'
 */
export const quiz = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: quiz.url(args, options),
    method: 'get',
})

quiz.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/quiz',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::quiz
 * @see app/Http/Controllers/QuizController.php:22
 * @route '/instructor/classes/{section}/quiz'
 */
quiz.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return quiz.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::quiz
 * @see app/Http/Controllers/QuizController.php:22
 * @route '/instructor/classes/{section}/quiz'
 */
quiz.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: quiz.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::quiz
 * @see app/Http/Controllers/QuizController.php:22
 * @route '/instructor/classes/{section}/quiz'
 */
quiz.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: quiz.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::createQuiz
 * @see app/Http/Controllers/QuizController.php:32
 * @route '/instructor/classes/{section}/quiz/create'
 */
export const createQuiz = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createQuiz.url(args, options),
    method: 'get',
})

createQuiz.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/quiz/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::createQuiz
 * @see app/Http/Controllers/QuizController.php:32
 * @route '/instructor/classes/{section}/quiz/create'
 */
createQuiz.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return createQuiz.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::createQuiz
 * @see app/Http/Controllers/QuizController.php:32
 * @route '/instructor/classes/{section}/quiz/create'
 */
createQuiz.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createQuiz.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::createQuiz
 * @see app/Http/Controllers/QuizController.php:32
 * @route '/instructor/classes/{section}/quiz/create'
 */
createQuiz.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: createQuiz.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::showQuiz
 * @see app/Http/Controllers/QuizController.php:52
 * @route '/instructor/classes/{section}/quiz/{quiz}'
 */
export const showQuiz = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showQuiz.url(args, options),
    method: 'get',
})

showQuiz.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/quiz/{quiz}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::showQuiz
 * @see app/Http/Controllers/QuizController.php:52
 * @route '/instructor/classes/{section}/quiz/{quiz}'
 */
showQuiz.url = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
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

    return showQuiz.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::showQuiz
 * @see app/Http/Controllers/QuizController.php:52
 * @route '/instructor/classes/{section}/quiz/{quiz}'
 */
showQuiz.get = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showQuiz.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::showQuiz
 * @see app/Http/Controllers/QuizController.php:52
 * @route '/instructor/classes/{section}/quiz/{quiz}'
 */
showQuiz.head = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showQuiz.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/quiz/{quiz}/questions'
 */
const questionsc074fd67bd2db6500c6caa31cd74b80a = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: questionsc074fd67bd2db6500c6caa31cd74b80a.url(args, options),
    method: 'get',
})

questionsc074fd67bd2db6500c6caa31cd74b80a.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/quiz/{quiz}/questions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/quiz/{quiz}/questions'
 */
questionsc074fd67bd2db6500c6caa31cd74b80a.url = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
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

    return questionsc074fd67bd2db6500c6caa31cd74b80a.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/quiz/{quiz}/questions'
 */
questionsc074fd67bd2db6500c6caa31cd74b80a.get = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: questionsc074fd67bd2db6500c6caa31cd74b80a.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/quiz/{quiz}/questions'
 */
questionsc074fd67bd2db6500c6caa31cd74b80a.head = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: questionsc074fd67bd2db6500c6caa31cd74b80a.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/exam/{quiz}/questions'
 */
const questions64f1015b246c4ff3cce5248332377d9d = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: questions64f1015b246c4ff3cce5248332377d9d.url(args, options),
    method: 'get',
})

questions64f1015b246c4ff3cce5248332377d9d.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/exam/{quiz}/questions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/exam/{quiz}/questions'
 */
questions64f1015b246c4ff3cce5248332377d9d.url = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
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

    return questions64f1015b246c4ff3cce5248332377d9d.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/exam/{quiz}/questions'
 */
questions64f1015b246c4ff3cce5248332377d9d.get = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: questions64f1015b246c4ff3cce5248332377d9d.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::questions
 * @see app/Http/Controllers/QuizController.php:138
 * @route '/instructor/classes/{section}/exam/{quiz}/questions'
 */
questions64f1015b246c4ff3cce5248332377d9d.head = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: questions64f1015b246c4ff3cce5248332377d9d.url(args, options),
    method: 'head',
})

export const questions = {
    '/instructor/classes/{section}/quiz/{quiz}/questions': questionsc074fd67bd2db6500c6caa31cd74b80a,
    '/instructor/classes/{section}/exam/{quiz}/questions': questions64f1015b246c4ff3cce5248332377d9d,
}

/**
* @see \App\Http\Controllers\QuizController::editQuiz
 * @see app/Http/Controllers/QuizController.php:42
 * @route '/instructor/classes/{section}/quiz/{quiz}/edit'
 */
export const editQuiz = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: editQuiz.url(args, options),
    method: 'get',
})

editQuiz.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/quiz/{quiz}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::editQuiz
 * @see app/Http/Controllers/QuizController.php:42
 * @route '/instructor/classes/{section}/quiz/{quiz}/edit'
 */
editQuiz.url = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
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

    return editQuiz.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::editQuiz
 * @see app/Http/Controllers/QuizController.php:42
 * @route '/instructor/classes/{section}/quiz/{quiz}/edit'
 */
editQuiz.get = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: editQuiz.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::editQuiz
 * @see app/Http/Controllers/QuizController.php:42
 * @route '/instructor/classes/{section}/quiz/{quiz}/edit'
 */
editQuiz.head = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: editQuiz.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::exam
 * @see app/Http/Controllers/QuizController.php:27
 * @route '/instructor/classes/{section}/exam'
 */
export const exam = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exam.url(args, options),
    method: 'get',
})

exam.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/exam',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::exam
 * @see app/Http/Controllers/QuizController.php:27
 * @route '/instructor/classes/{section}/exam'
 */
exam.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return exam.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::exam
 * @see app/Http/Controllers/QuizController.php:27
 * @route '/instructor/classes/{section}/exam'
 */
exam.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exam.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::exam
 * @see app/Http/Controllers/QuizController.php:27
 * @route '/instructor/classes/{section}/exam'
 */
exam.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exam.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::createExam
 * @see app/Http/Controllers/QuizController.php:37
 * @route '/instructor/classes/{section}/exam/create'
 */
export const createExam = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createExam.url(args, options),
    method: 'get',
})

createExam.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/exam/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::createExam
 * @see app/Http/Controllers/QuizController.php:37
 * @route '/instructor/classes/{section}/exam/create'
 */
createExam.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return createExam.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::createExam
 * @see app/Http/Controllers/QuizController.php:37
 * @route '/instructor/classes/{section}/exam/create'
 */
createExam.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createExam.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::createExam
 * @see app/Http/Controllers/QuizController.php:37
 * @route '/instructor/classes/{section}/exam/create'
 */
createExam.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: createExam.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::showExam
 * @see app/Http/Controllers/QuizController.php:57
 * @route '/instructor/classes/{section}/exam/{quiz}'
 */
export const showExam = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showExam.url(args, options),
    method: 'get',
})

showExam.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/exam/{quiz}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::showExam
 * @see app/Http/Controllers/QuizController.php:57
 * @route '/instructor/classes/{section}/exam/{quiz}'
 */
showExam.url = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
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

    return showExam.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::showExam
 * @see app/Http/Controllers/QuizController.php:57
 * @route '/instructor/classes/{section}/exam/{quiz}'
 */
showExam.get = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showExam.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::showExam
 * @see app/Http/Controllers/QuizController.php:57
 * @route '/instructor/classes/{section}/exam/{quiz}'
 */
showExam.head = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showExam.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QuizController::editExam
 * @see app/Http/Controllers/QuizController.php:47
 * @route '/instructor/classes/{section}/exam/{quiz}/edit'
 */
export const editExam = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: editExam.url(args, options),
    method: 'get',
})

editExam.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/exam/{quiz}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::editExam
 * @see app/Http/Controllers/QuizController.php:47
 * @route '/instructor/classes/{section}/exam/{quiz}/edit'
 */
editExam.url = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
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

    return editExam.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::editExam
 * @see app/Http/Controllers/QuizController.php:47
 * @route '/instructor/classes/{section}/exam/{quiz}/edit'
 */
editExam.get = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: editExam.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::editExam
 * @see app/Http/Controllers/QuizController.php:47
 * @route '/instructor/classes/{section}/exam/{quiz}/edit'
 */
editExam.head = (args: { section: number | { section_id: number }, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: editExam.url(args, options),
    method: 'head',
})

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
* @see \App\Http\Controllers\QuizController::storeQuestion
 * @see app/Http/Controllers/QuizController.php:158
 * @route '/quizzes/{quiz}/questions'
 */
export const storeQuestion = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeQuestion.url(args, options),
    method: 'post',
})

storeQuestion.definition = {
    methods: ["post"],
    url: '/quizzes/{quiz}/questions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\QuizController::storeQuestion
 * @see app/Http/Controllers/QuizController.php:158
 * @route '/quizzes/{quiz}/questions'
 */
storeQuestion.url = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions) => {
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

    return storeQuestion.definition.url
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::storeQuestion
 * @see app/Http/Controllers/QuizController.php:158
 * @route '/quizzes/{quiz}/questions'
 */
storeQuestion.post = (args: { quiz: number | { quiz_id: number } } | [quiz: number | { quiz_id: number } ] | number | { quiz_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeQuestion.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\QuizController::updateQuestion
 * @see app/Http/Controllers/QuizController.php:185
 * @route '/quiz-questions/{question}'
 */
export const updateQuestion = (args: { question: number | { question_id: number } } | [question: number | { question_id: number } ] | number | { question_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateQuestion.url(args, options),
    method: 'patch',
})

updateQuestion.definition = {
    methods: ["patch"],
    url: '/quiz-questions/{question}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\QuizController::updateQuestion
 * @see app/Http/Controllers/QuizController.php:185
 * @route '/quiz-questions/{question}'
 */
updateQuestion.url = (args: { question: number | { question_id: number } } | [question: number | { question_id: number } ] | number | { question_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { question: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'question_id' in args) {
            args = { question: args.question_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    question: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        question: typeof args.question === 'object'
                ? args.question.question_id
                : args.question,
                }

    return updateQuestion.definition.url
            .replace('{question}', parsedArgs.question.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::updateQuestion
 * @see app/Http/Controllers/QuizController.php:185
 * @route '/quiz-questions/{question}'
 */
updateQuestion.patch = (args: { question: number | { question_id: number } } | [question: number | { question_id: number } ] | number | { question_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateQuestion.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\QuizController::destroyQuestion
 * @see app/Http/Controllers/QuizController.php:209
 * @route '/quiz-questions/{question}'
 */
export const destroyQuestion = (args: { question: number | { question_id: number } } | [question: number | { question_id: number } ] | number | { question_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyQuestion.url(args, options),
    method: 'delete',
})

destroyQuestion.definition = {
    methods: ["delete"],
    url: '/quiz-questions/{question}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\QuizController::destroyQuestion
 * @see app/Http/Controllers/QuizController.php:209
 * @route '/quiz-questions/{question}'
 */
destroyQuestion.url = (args: { question: number | { question_id: number } } | [question: number | { question_id: number } ] | number | { question_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { question: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'question_id' in args) {
            args = { question: args.question_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    question: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        question: typeof args.question === 'object'
                ? args.question.question_id
                : args.question,
                }

    return destroyQuestion.definition.url
            .replace('{question}', parsedArgs.question.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::destroyQuestion
 * @see app/Http/Controllers/QuizController.php:209
 * @route '/quiz-questions/{question}'
 */
destroyQuestion.delete = (args: { question: number | { question_id: number } } | [question: number | { question_id: number } ] | number | { question_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyQuestion.url(args, options),
    method: 'delete',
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
const QuizController = { quiz, createQuiz, showQuiz, questions, editQuiz, exam, createExam, showExam, editExam, store, update, destroy, copy, finalize, storeQuestion, updateQuestion, destroyQuestion, postToStudents }

export default QuizController