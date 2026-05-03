import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\AttendanceController::mark
 * @see app/Http/Controllers/AttendanceController.php:81
 * @route '/instructor/classes/{section}/attendance/students'
 */
export const mark = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: mark.url(args, options),
    method: 'post',
})

mark.definition = {
    methods: ["post"],
    url: '/instructor/classes/{section}/attendance/students',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AttendanceController::mark
 * @see app/Http/Controllers/AttendanceController.php:81
 * @route '/instructor/classes/{section}/attendance/students'
 */
mark.url = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions) => {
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

    return mark.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AttendanceController::mark
 * @see app/Http/Controllers/AttendanceController.php:81
 * @route '/instructor/classes/{section}/attendance/students'
 */
mark.post = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: mark.url(args, options),
    method: 'post',
})
const students = {
    mark: Object.assign(mark, mark),
}

export default students