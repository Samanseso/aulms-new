import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../wayfinder'
import lessons5f08b1 from './lessons'
import performanceTasks0f163b from './performance-tasks'
import writtenWorks3e8266 from './written-works'
import quiz20b74c from './quiz'
import exam4193ac from './exam'
import attendanceC12b95 from './attendance'
import forumCe9233 from './forum'
import resources885d5a from './resources'
/**
* @see \App\Http\Controllers\LessonController::lessons
 * @see app/Http/Controllers/LessonController.php:20
 * @route '/instructor/classes/{section}/lessons'
 */
export const lessons = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lessons.url(args, options),
    method: 'get',
})

lessons.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/lessons',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LessonController::lessons
 * @see app/Http/Controllers/LessonController.php:20
 * @route '/instructor/classes/{section}/lessons'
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
* @see \App\Http\Controllers\LessonController::lessons
 * @see app/Http/Controllers/LessonController.php:20
 * @route '/instructor/classes/{section}/lessons'
 */
lessons.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: lessons.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LessonController::lessons
 * @see app/Http/Controllers/LessonController.php:20
 * @route '/instructor/classes/{section}/lessons'
 */
lessons.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: lessons.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PerformanceTaskController::performanceTasks
 * @see app/Http/Controllers/PerformanceTaskController.php:22
 * @route '/instructor/classes/{section}/performance-tasks'
 */
export const performanceTasks = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: performanceTasks.url(args, options),
    method: 'get',
})

performanceTasks.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/performance-tasks',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PerformanceTaskController::performanceTasks
 * @see app/Http/Controllers/PerformanceTaskController.php:22
 * @route '/instructor/classes/{section}/performance-tasks'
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
* @see \App\Http\Controllers\PerformanceTaskController::performanceTasks
 * @see app/Http/Controllers/PerformanceTaskController.php:22
 * @route '/instructor/classes/{section}/performance-tasks'
 */
performanceTasks.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: performanceTasks.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PerformanceTaskController::performanceTasks
 * @see app/Http/Controllers/PerformanceTaskController.php:22
 * @route '/instructor/classes/{section}/performance-tasks'
 */
performanceTasks.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: performanceTasks.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ActivityController::writtenWorks
 * @see app/Http/Controllers/ActivityController.php:19
 * @route '/instructor/classes/{section}/written-works'
 */
export const writtenWorks = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: writtenWorks.url(args, options),
    method: 'get',
})

writtenWorks.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/written-works',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ActivityController::writtenWorks
 * @see app/Http/Controllers/ActivityController.php:19
 * @route '/instructor/classes/{section}/written-works'
 */
writtenWorks.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return writtenWorks.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ActivityController::writtenWorks
 * @see app/Http/Controllers/ActivityController.php:19
 * @route '/instructor/classes/{section}/written-works'
 */
writtenWorks.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: writtenWorks.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ActivityController::writtenWorks
 * @see app/Http/Controllers/ActivityController.php:19
 * @route '/instructor/classes/{section}/written-works'
 */
writtenWorks.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: writtenWorks.url(args, options),
    method: 'head',
})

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
* @see \App\Http\Controllers\AttendanceController::attendance
 * @see app/Http/Controllers/AttendanceController.php:23
 * @route '/instructor/classes/{section}/attendance'
 */
export const attendance = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: attendance.url(args, options),
    method: 'get',
})

attendance.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/attendance',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AttendanceController::attendance
 * @see app/Http/Controllers/AttendanceController.php:23
 * @route '/instructor/classes/{section}/attendance'
 */
attendance.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return attendance.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AttendanceController::attendance
 * @see app/Http/Controllers/AttendanceController.php:23
 * @route '/instructor/classes/{section}/attendance'
 */
attendance.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: attendance.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AttendanceController::attendance
 * @see app/Http/Controllers/AttendanceController.php:23
 * @route '/instructor/classes/{section}/attendance'
 */
attendance.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: attendance.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ForumTopicController::forum
 * @see app/Http/Controllers/ForumTopicController.php:18
 * @route '/instructor/classes/{section}/forum'
 */
export const forum = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forum.url(args, options),
    method: 'get',
})

forum.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/forum',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ForumTopicController::forum
 * @see app/Http/Controllers/ForumTopicController.php:18
 * @route '/instructor/classes/{section}/forum'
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
* @see \App\Http\Controllers\ForumTopicController::forum
 * @see app/Http/Controllers/ForumTopicController.php:18
 * @route '/instructor/classes/{section}/forum'
 */
forum.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: forum.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ForumTopicController::forum
 * @see app/Http/Controllers/ForumTopicController.php:18
 * @route '/instructor/classes/{section}/forum'
 */
forum.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: forum.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClassResourceController::resources
 * @see app/Http/Controllers/ClassResourceController.php:20
 * @route '/instructor/classes/{section}/resources'
 */
export const resources = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resources.url(args, options),
    method: 'get',
})

resources.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/resources',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClassResourceController::resources
 * @see app/Http/Controllers/ClassResourceController.php:20
 * @route '/instructor/classes/{section}/resources'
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
* @see \App\Http\Controllers\ClassResourceController::resources
 * @see app/Http/Controllers/ClassResourceController.php:20
 * @route '/instructor/classes/{section}/resources'
 */
resources.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resources.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ClassResourceController::resources
 * @see app/Http/Controllers/ClassResourceController.php:20
 * @route '/instructor/classes/{section}/resources'
 */
resources.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: resources.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::classList
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:12
 * @route '/instructor/classes/{section}/class-list'
 */
export const classList = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: classList.url(args, options),
    method: 'get',
})

classList.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/class-list',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::classList
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:12
 * @route '/instructor/classes/{section}/class-list'
 */
classList.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return classList.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::classList
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:12
 * @route '/instructor/classes/{section}/class-list'
 */
classList.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: classList.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::classList
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:12
 * @route '/instructor/classes/{section}/class-list'
 */
classList.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: classList.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::studentProgress
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:23
 * @route '/instructor/classes/{section}/student-progress'
 */
export const studentProgress = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: studentProgress.url(args, options),
    method: 'get',
})

studentProgress.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/student-progress',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::studentProgress
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:23
 * @route '/instructor/classes/{section}/student-progress'
 */
studentProgress.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return studentProgress.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::studentProgress
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:23
 * @route '/instructor/classes/{section}/student-progress'
 */
studentProgress.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: studentProgress.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::studentProgress
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:23
 * @route '/instructor/classes/{section}/student-progress'
 */
studentProgress.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: studentProgress.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::classRecord
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:41
 * @route '/instructor/classes/{section}/class-record'
 */
export const classRecord = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: classRecord.url(args, options),
    method: 'get',
})

classRecord.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/class-record',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::classRecord
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:41
 * @route '/instructor/classes/{section}/class-record'
 */
classRecord.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return classRecord.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::classRecord
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:41
 * @route '/instructor/classes/{section}/class-record'
 */
classRecord.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: classRecord.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::classRecord
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:41
 * @route '/instructor/classes/{section}/class-record'
 */
classRecord.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: classRecord.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::support
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:61
 * @route '/instructor/classes/{section}/support'
 */
export const support = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: support.url(args, options),
    method: 'get',
})

support.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/support',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::support
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:61
 * @route '/instructor/classes/{section}/support'
 */
support.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return support.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::support
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:61
 * @route '/instructor/classes/{section}/support'
 */
support.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: support.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\InstructorClassWorkflowController::support
 * @see app/Http/Controllers/InstructorClassWorkflowController.php:61
 * @route '/instructor/classes/{section}/support'
 */
support.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: support.url(args, options),
    method: 'head',
})
const classes = {
    lessons: Object.assign(lessons, lessons5f08b1),
performanceTasks: Object.assign(performanceTasks, performanceTasks0f163b),
writtenWorks: Object.assign(writtenWorks, writtenWorks3e8266),
quiz: Object.assign(quiz, quiz20b74c),
exam: Object.assign(exam, exam4193ac),
attendance: Object.assign(attendance, attendanceC12b95),
forum: Object.assign(forum, forumCe9233),
resources: Object.assign(resources, resources885d5a),
classList: Object.assign(classList, classList),
studentProgress: Object.assign(studentProgress, studentProgress),
classRecord: Object.assign(classRecord, classRecord),
support: Object.assign(support, support),
}

export default classes