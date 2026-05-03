import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\LessonController::index
 * @see app/Http/Controllers/LessonController.php:20
 * @route '/instructor/classes/{section}/lessons'
 */
export const index = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/lessons',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LessonController::index
 * @see app/Http/Controllers/LessonController.php:20
 * @route '/instructor/classes/{section}/lessons'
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
* @see \App\Http\Controllers\LessonController::index
 * @see app/Http/Controllers/LessonController.php:20
 * @route '/instructor/classes/{section}/lessons'
 */
index.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LessonController::index
 * @see app/Http/Controllers/LessonController.php:20
 * @route '/instructor/classes/{section}/lessons'
 */
index.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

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

/**
* @see \App\Http\Controllers\LessonController::store
 * @see app/Http/Controllers/LessonController.php:87
 * @route '/lessons'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/lessons',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\LessonController::store
 * @see app/Http/Controllers/LessonController.php:87
 * @route '/lessons'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LessonController::store
 * @see app/Http/Controllers/LessonController.php:87
 * @route '/lessons'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\LessonController::update
 * @see app/Http/Controllers/LessonController.php:116
 * @route '/lessons/{lesson}'
 */
export const update = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/lessons/{lesson}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\LessonController::update
 * @see app/Http/Controllers/LessonController.php:116
 * @route '/lessons/{lesson}'
 */
update.url = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { lesson: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'lesson_id' in args) {
            args = { lesson: args.lesson_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    lesson: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        lesson: typeof args.lesson === 'object'
                ? args.lesson.lesson_id
                : args.lesson,
                }

    return update.definition.url
            .replace('{lesson}', parsedArgs.lesson.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LessonController::update
 * @see app/Http/Controllers/LessonController.php:116
 * @route '/lessons/{lesson}'
 */
update.patch = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\LessonController::destroy
 * @see app/Http/Controllers/LessonController.php:139
 * @route '/lessons/{lesson}'
 */
export const destroy = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/lessons/{lesson}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\LessonController::destroy
 * @see app/Http/Controllers/LessonController.php:139
 * @route '/lessons/{lesson}'
 */
destroy.url = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { lesson: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'lesson_id' in args) {
            args = { lesson: args.lesson_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    lesson: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        lesson: typeof args.lesson === 'object'
                ? args.lesson.lesson_id
                : args.lesson,
                }

    return destroy.definition.url
            .replace('{lesson}', parsedArgs.lesson.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LessonController::destroy
 * @see app/Http/Controllers/LessonController.php:139
 * @route '/lessons/{lesson}'
 */
destroy.delete = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\LessonController::copy
 * @see app/Http/Controllers/LessonController.php:151
 * @route '/lessons/{lesson}/copy'
 */
export const copy = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

copy.definition = {
    methods: ["post"],
    url: '/lessons/{lesson}/copy',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\LessonController::copy
 * @see app/Http/Controllers/LessonController.php:151
 * @route '/lessons/{lesson}/copy'
 */
copy.url = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { lesson: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'lesson_id' in args) {
            args = { lesson: args.lesson_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    lesson: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        lesson: typeof args.lesson === 'object'
                ? args.lesson.lesson_id
                : args.lesson,
                }

    return copy.definition.url
            .replace('{lesson}', parsedArgs.lesson.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LessonController::copy
 * @see app/Http/Controllers/LessonController.php:151
 * @route '/lessons/{lesson}/copy'
 */
copy.post = (args: { lesson: number | { lesson_id: number } } | [lesson: number | { lesson_id: number } ] | number | { lesson_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})
const LessonController = { index, create, edit, store, update, destroy, copy }

export default LessonController