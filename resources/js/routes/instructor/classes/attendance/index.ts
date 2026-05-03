import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
import students from './students'
/**
* @see \App\Http\Controllers\AttendanceController::classStatus
 * @see app/Http/Controllers/AttendanceController.php:47
 * @route '/instructor/classes/{section}/attendance/class-status'
 */
export const classStatus = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: classStatus.url(args, options),
    method: 'post',
})

classStatus.definition = {
    methods: ["post"],
    url: '/instructor/classes/{section}/attendance/class-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AttendanceController::classStatus
 * @see app/Http/Controllers/AttendanceController.php:47
 * @route '/instructor/classes/{section}/attendance/class-status'
 */
classStatus.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return classStatus.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AttendanceController::classStatus
 * @see app/Http/Controllers/AttendanceController.php:47
 * @route '/instructor/classes/{section}/attendance/class-status'
 */
classStatus.post = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: classStatus.url(args, options),
    method: 'post',
})
const attendance = {
    students: Object.assign(students, students),
classStatus: Object.assign(classStatus, classStatus),
}

export default attendance