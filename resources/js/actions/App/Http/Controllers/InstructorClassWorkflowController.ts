import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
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
const InstructorClassWorkflowController = { classList, studentProgress, classRecord, support }

export default InstructorClassWorkflowController