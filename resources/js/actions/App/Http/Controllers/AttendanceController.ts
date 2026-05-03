import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\AttendanceController::index
 * @see app/Http/Controllers/AttendanceController.php:23
 * @route '/instructor/classes/{section}/attendance'
 */
export const index = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/attendance',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AttendanceController::index
 * @see app/Http/Controllers/AttendanceController.php:23
 * @route '/instructor/classes/{section}/attendance'
 */
index.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return index.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AttendanceController::index
 * @see app/Http/Controllers/AttendanceController.php:23
 * @route '/instructor/classes/{section}/attendance'
 */
index.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AttendanceController::index
 * @see app/Http/Controllers/AttendanceController.php:23
 * @route '/instructor/classes/{section}/attendance'
 */
index.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AttendanceController::markScheduledStudent
 * @see app/Http/Controllers/AttendanceController.php:81
 * @route '/instructor/classes/{section}/attendance/students'
 */
export const markScheduledStudent = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markScheduledStudent.url(args, options),
    method: 'post',
})

markScheduledStudent.definition = {
    methods: ["post"],
    url: '/instructor/classes/{section}/attendance/students',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AttendanceController::markScheduledStudent
 * @see app/Http/Controllers/AttendanceController.php:81
 * @route '/instructor/classes/{section}/attendance/students'
 */
markScheduledStudent.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return markScheduledStudent.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AttendanceController::markScheduledStudent
 * @see app/Http/Controllers/AttendanceController.php:81
 * @route '/instructor/classes/{section}/attendance/students'
 */
markScheduledStudent.post = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markScheduledStudent.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AttendanceController::updateScheduledClassStatus
 * @see app/Http/Controllers/AttendanceController.php:47
 * @route '/instructor/classes/{section}/attendance/class-status'
 */
export const updateScheduledClassStatus = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateScheduledClassStatus.url(args, options),
    method: 'post',
})

updateScheduledClassStatus.definition = {
    methods: ["post"],
    url: '/instructor/classes/{section}/attendance/class-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AttendanceController::updateScheduledClassStatus
 * @see app/Http/Controllers/AttendanceController.php:47
 * @route '/instructor/classes/{section}/attendance/class-status'
 */
updateScheduledClassStatus.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return updateScheduledClassStatus.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AttendanceController::updateScheduledClassStatus
 * @see app/Http/Controllers/AttendanceController.php:47
 * @route '/instructor/classes/{section}/attendance/class-status'
 */
updateScheduledClassStatus.post = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateScheduledClassStatus.url(args, options),
    method: 'post',
})
const AttendanceController = { index, markScheduledStudent, updateScheduledClassStatus }

export default AttendanceController