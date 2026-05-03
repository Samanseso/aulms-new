import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\LessonController::create
 * @see app/Http/Controllers/LessonController.php:48
 * @route '/instructor/classes/{section}/lessons/create'
 */
export const create = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/lessons/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LessonController::create
 * @see app/Http/Controllers/LessonController.php:48
 * @route '/instructor/classes/{section}/lessons/create'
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
* @see \App\Http\Controllers\LessonController::create
 * @see app/Http/Controllers/LessonController.php:48
 * @route '/instructor/classes/{section}/lessons/create'
 */
create.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LessonController::create
 * @see app/Http/Controllers/LessonController.php:48
 * @route '/instructor/classes/{section}/lessons/create'
 */
create.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\LessonController::edit
 * @see app/Http/Controllers/LessonController.php:66
 * @route '/instructor/classes/{section}/lessons/{lesson}/edit'
 */
export const edit = (args: { section: number | { section_id: number }, lesson: number | { lesson_id: number } } | [section: number | { section_id: number }, lesson: number | { lesson_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/lessons/{lesson}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LessonController::edit
 * @see app/Http/Controllers/LessonController.php:66
 * @route '/instructor/classes/{section}/lessons/{lesson}/edit'
 */
edit.url = (args: { section: number | { section_id: number }, lesson: number | { lesson_id: number } } | [section: number | { section_id: number }, lesson: number | { lesson_id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                    lesson: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: typeof args.section === 'object'
                ? args.section.section_id
                : args.section,
                                lesson: typeof args.lesson === 'object'
                ? args.lesson.lesson_id
                : args.lesson,
                }

    return edit.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{lesson}', parsedArgs.lesson.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LessonController::edit
 * @see app/Http/Controllers/LessonController.php:66
 * @route '/instructor/classes/{section}/lessons/{lesson}/edit'
 */
edit.get = (args: { section: number | { section_id: number }, lesson: number | { lesson_id: number } } | [section: number | { section_id: number }, lesson: number | { lesson_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LessonController::edit
 * @see app/Http/Controllers/LessonController.php:66
 * @route '/instructor/classes/{section}/lessons/{lesson}/edit'
 */
edit.head = (args: { section: number | { section_id: number }, lesson: number | { lesson_id: number } } | [section: number | { section_id: number }, lesson: number | { lesson_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})
const lessons = {
    create: Object.assign(create, create),
edit: Object.assign(edit, edit),
}

export default lessons