import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\StudentLmsController::myClasses
 * @see app/Http/Controllers/StudentLmsController.php:28
 * @route '/lms/my-classes'
 */
export const myClasses = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myClasses.url(options),
    method: 'get',
})

myClasses.definition = {
    methods: ["get","head"],
    url: '/lms/my-classes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::myClasses
 * @see app/Http/Controllers/StudentLmsController.php:28
 * @route '/lms/my-classes'
 */
myClasses.url = (options?: RouteQueryOptions) => {
    return myClasses.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::myClasses
 * @see app/Http/Controllers/StudentLmsController.php:28
 * @route '/lms/my-classes'
 */
myClasses.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myClasses.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::myClasses
 * @see app/Http/Controllers/StudentLmsController.php:28
 * @route '/lms/my-classes'
 */
myClasses.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: myClasses.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::grades
 * @see app/Http/Controllers/StudentLmsController.php:37
 * @route '/lms/grades'
 */
export const grades = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: grades.url(options),
    method: 'get',
})

grades.definition = {
    methods: ["get","head"],
    url: '/lms/grades',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::grades
 * @see app/Http/Controllers/StudentLmsController.php:37
 * @route '/lms/grades'
 */
grades.url = (options?: RouteQueryOptions) => {
    return grades.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::grades
 * @see app/Http/Controllers/StudentLmsController.php:37
 * @route '/lms/grades'
 */
grades.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: grades.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::grades
 * @see app/Http/Controllers/StudentLmsController.php:37
 * @route '/lms/grades'
 */
grades.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: grades.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::lessons
 * @see app/Http/Controllers/StudentLmsController.php:55
 * @route '/lms/classes/{section}/lessons'
 */
export const lessons = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lessons.url(args, options),
    method: 'get',
})

lessons.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/lessons',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::lessons
 * @see app/Http/Controllers/StudentLmsController.php:55
 * @route '/lms/classes/{section}/lessons'
 */
lessons.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return lessons.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::lessons
 * @see app/Http/Controllers/StudentLmsController.php:55
 * @route '/lms/classes/{section}/lessons'
 */
lessons.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lessons.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::lessons
 * @see app/Http/Controllers/StudentLmsController.php:55
 * @route '/lms/classes/{section}/lessons'
 */
lessons.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: lessons.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::resources
 * @see app/Http/Controllers/StudentLmsController.php:73
 * @route '/lms/classes/{section}/resources'
 */
export const resources = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resources.url(args, options),
    method: 'get',
})

resources.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/resources',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::resources
 * @see app/Http/Controllers/StudentLmsController.php:73
 * @route '/lms/classes/{section}/resources'
 */
resources.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return resources.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::resources
 * @see app/Http/Controllers/StudentLmsController.php:73
 * @route '/lms/classes/{section}/resources'
 */
resources.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resources.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::resources
 * @see app/Http/Controllers/StudentLmsController.php:73
 * @route '/lms/classes/{section}/resources'
 */
resources.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: resources.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::forum
 * @see app/Http/Controllers/StudentLmsController.php:91
 * @route '/lms/classes/{section}/forum'
 */
export const forum = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forum.url(args, options),
    method: 'get',
})

forum.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/forum',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::forum
 * @see app/Http/Controllers/StudentLmsController.php:91
 * @route '/lms/classes/{section}/forum'
 */
forum.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return forum.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::forum
 * @see app/Http/Controllers/StudentLmsController.php:91
 * @route '/lms/classes/{section}/forum'
 */
forum.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forum.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::forum
 * @see app/Http/Controllers/StudentLmsController.php:91
 * @route '/lms/classes/{section}/forum'
 */
forum.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: forum.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::storeForumPost
 * @see app/Http/Controllers/StudentLmsController.php:110
 * @route '/lms/classes/{section}/forum/{forumTopic}/posts'
 */
export const storeForumPost = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeForumPost.url(args, options),
    method: 'post',
})

storeForumPost.definition = {
    methods: ["post"],
    url: '/lms/classes/{section}/forum/{forumTopic}/posts',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StudentLmsController::storeForumPost
 * @see app/Http/Controllers/StudentLmsController.php:110
 * @route '/lms/classes/{section}/forum/{forumTopic}/posts'
 */
storeForumPost.url = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    forumTopic: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                forumTopic: typeof args.forumTopic === 'object'
                ? args.forumTopic.forum_topic_id
                : args.forumTopic,
                }

    return storeForumPost.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{forumTopic}', parsedArgs.forumTopic.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::storeForumPost
 * @see app/Http/Controllers/StudentLmsController.php:110
 * @route '/lms/classes/{section}/forum/{forumTopic}/posts'
 */
storeForumPost.post = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeForumPost.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StudentLmsController::performanceTasks
 * @see app/Http/Controllers/StudentLmsController.php:130
 * @route '/lms/classes/{section}/performance-tasks'
 */
export const performanceTasks = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: performanceTasks.url(args, options),
    method: 'get',
})

performanceTasks.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/performance-tasks',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::performanceTasks
 * @see app/Http/Controllers/StudentLmsController.php:130
 * @route '/lms/classes/{section}/performance-tasks'
 */
performanceTasks.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return performanceTasks.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::performanceTasks
 * @see app/Http/Controllers/StudentLmsController.php:130
 * @route '/lms/classes/{section}/performance-tasks'
 */
performanceTasks.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: performanceTasks.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::performanceTasks
 * @see app/Http/Controllers/StudentLmsController.php:130
 * @route '/lms/classes/{section}/performance-tasks'
 */
performanceTasks.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: performanceTasks.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::performanceTaskDetail
 * @see app/Http/Controllers/StudentLmsController.php:149
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}'
 */
export const performanceTaskDetail = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: performanceTaskDetail.url(args, options),
    method: 'get',
})

performanceTaskDetail.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/performance-tasks/{performanceTask}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::performanceTaskDetail
 * @see app/Http/Controllers/StudentLmsController.php:149
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}'
 */
performanceTaskDetail.url = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    performanceTask: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                performanceTask: typeof args.performanceTask === 'object'
                ? args.performanceTask.performance_task_id
                : args.performanceTask,
                }

    return performanceTaskDetail.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{performanceTask}', parsedArgs.performanceTask.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::performanceTaskDetail
 * @see app/Http/Controllers/StudentLmsController.php:149
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}'
 */
performanceTaskDetail.get = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: performanceTaskDetail.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::performanceTaskDetail
 * @see app/Http/Controllers/StudentLmsController.php:149
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}'
 */
performanceTaskDetail.head = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: performanceTaskDetail.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::submitPerformanceTask
 * @see app/Http/Controllers/StudentLmsController.php:171
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}/submissions'
 */
export const submitPerformanceTask = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitPerformanceTask.url(args, options),
    method: 'post',
})

submitPerformanceTask.definition = {
    methods: ["post"],
    url: '/lms/classes/{section}/performance-tasks/{performanceTask}/submissions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StudentLmsController::submitPerformanceTask
 * @see app/Http/Controllers/StudentLmsController.php:171
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}/submissions'
 */
submitPerformanceTask.url = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    performanceTask: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                performanceTask: typeof args.performanceTask === 'object'
                ? args.performanceTask.performance_task_id
                : args.performanceTask,
                }

    return submitPerformanceTask.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{performanceTask}', parsedArgs.performanceTask.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::submitPerformanceTask
 * @see app/Http/Controllers/StudentLmsController.php:171
 * @route '/lms/classes/{section}/performance-tasks/{performanceTask}/submissions'
 */
submitPerformanceTask.post = (args: { section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } } | [section: number | { section_id: number }, performanceTask: number | { performance_task_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitPerformanceTask.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StudentLmsController::quizzes
 * @see app/Http/Controllers/StudentLmsController.php:209
 * @route '/lms/classes/{section}/{assessmentType}'
 */
export const quizzes = (args: { section: number | { section_id: number }, assessmentType: string | number } | [section: number | { section_id: number }, assessmentType: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: quizzes.url(args, options),
    method: 'get',
})

quizzes.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/{assessmentType}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::quizzes
 * @see app/Http/Controllers/StudentLmsController.php:209
 * @route '/lms/classes/{section}/{assessmentType}'
 */
quizzes.url = (args: { section: number | { section_id: number }, assessmentType: string | number } | [section: number | { section_id: number }, assessmentType: string | number ], options?: RouteQueryOptions) => {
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

    return quizzes.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{assessmentType}', parsedArgs.assessmentType.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::quizzes
 * @see app/Http/Controllers/StudentLmsController.php:209
 * @route '/lms/classes/{section}/{assessmentType}'
 */
quizzes.get = (args: { section: number | { section_id: number }, assessmentType: string | number } | [section: number | { section_id: number }, assessmentType: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: quizzes.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::quizzes
 * @see app/Http/Controllers/StudentLmsController.php:209
 * @route '/lms/classes/{section}/{assessmentType}'
 */
quizzes.head = (args: { section: number | { section_id: number }, assessmentType: string | number } | [section: number | { section_id: number }, assessmentType: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: quizzes.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::quizDetail
 * @see app/Http/Controllers/StudentLmsController.php:233
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
export const quizDetail = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: quizDetail.url(args, options),
    method: 'get',
})

quizDetail.definition = {
    methods: ["get","head"],
    url: '/lms/classes/{section}/{assessmentType}/{quiz}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentLmsController::quizDetail
 * @see app/Http/Controllers/StudentLmsController.php:233
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
quizDetail.url = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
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

    return quizDetail.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{assessmentType}', parsedArgs.assessmentType.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::quizDetail
 * @see app/Http/Controllers/StudentLmsController.php:233
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
quizDetail.get = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: quizDetail.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StudentLmsController::quizDetail
 * @see app/Http/Controllers/StudentLmsController.php:233
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
quizDetail.head = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: quizDetail.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentLmsController::submitQuiz
 * @see app/Http/Controllers/StudentLmsController.php:263
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
export const submitQuiz = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitQuiz.url(args, options),
    method: 'post',
})

submitQuiz.definition = {
    methods: ["post"],
    url: '/lms/classes/{section}/{assessmentType}/{quiz}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StudentLmsController::submitQuiz
 * @see app/Http/Controllers/StudentLmsController.php:263
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
submitQuiz.url = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions) => {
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

    return submitQuiz.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{assessmentType}', parsedArgs.assessmentType.toString())
            .replace('{quiz}', parsedArgs.quiz.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::submitQuiz
 * @see app/Http/Controllers/StudentLmsController.php:263
 * @route '/lms/classes/{section}/{assessmentType}/{quiz}'
 */
submitQuiz.post = (args: { section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } } | [section: number | { section_id: number }, assessmentType: string | number, quiz: number | { quiz_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitQuiz.url(args, options),
    method: 'post',
})
const StudentLmsController = { myClasses, grades, lessons, resources, forum, storeForumPost, performanceTasks, performanceTaskDetail, submitPerformanceTask, quizzes, quizDetail, submitQuiz }

export default StudentLmsController