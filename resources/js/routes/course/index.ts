import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\CourseController::index
 * @see app/Http/Controllers/CourseController.php:19
 * @route '/academic/course'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/academic/course',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CourseController::index
 * @see app/Http/Controllers/CourseController.php:19
 * @route '/academic/course'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CourseController::index
 * @see app/Http/Controllers/CourseController.php:19
 * @route '/academic/course'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CourseController::index
 * @see app/Http/Controllers/CourseController.php:19
 * @route '/academic/course'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CourseController::store
 * @see app/Http/Controllers/CourseController.php:52
 * @route '/academic/course'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/academic/course',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CourseController::store
 * @see app/Http/Controllers/CourseController.php:52
 * @route '/academic/course'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CourseController::store
 * @see app/Http/Controllers/CourseController.php:52
 * @route '/academic/course'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CourseController::show_sections
 * @see app/Http/Controllers/CourseController.php:141
 * @route '/academic/course/{course_code}/{subject_code}'
 */
export const show_sections = (args: { course_code: string | number, subject_code: string | number } | [course_code: string | number, subject_code: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show_sections.url(args, options),
    method: 'get',
})

show_sections.definition = {
    methods: ["get","head"],
    url: '/academic/course/{course_code}/{subject_code}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CourseController::show_sections
 * @see app/Http/Controllers/CourseController.php:141
 * @route '/academic/course/{course_code}/{subject_code}'
 */
show_sections.url = (args: { course_code: string | number, subject_code: string | number } | [course_code: string | number, subject_code: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    course_code: args[0],
                    subject_code: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        course_code: args.course_code,
                                subject_code: args.subject_code,
                }

    return show_sections.definition.url
            .replace('{course_code}', parsedArgs.course_code.toString())
            .replace('{subject_code}', parsedArgs.subject_code.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CourseController::show_sections
 * @see app/Http/Controllers/CourseController.php:141
 * @route '/academic/course/{course_code}/{subject_code}'
 */
show_sections.get = (args: { course_code: string | number, subject_code: string | number } | [course_code: string | number, subject_code: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show_sections.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CourseController::show_sections
 * @see app/Http/Controllers/CourseController.php:141
 * @route '/academic/course/{course_code}/{subject_code}'
 */
show_sections.head = (args: { course_code: string | number, subject_code: string | number } | [course_code: string | number, subject_code: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show_sections.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CourseController::show_subjects
 * @see app/Http/Controllers/CourseController.php:108
 * @route '/academic/course/{course_code}'
 */
export const show_subjects = (args: { course_code: string | number } | [course_code: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show_subjects.url(args, options),
    method: 'get',
})

show_subjects.definition = {
    methods: ["get","head"],
    url: '/academic/course/{course_code}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CourseController::show_subjects
 * @see app/Http/Controllers/CourseController.php:108
 * @route '/academic/course/{course_code}'
 */
show_subjects.url = (args: { course_code: string | number } | [course_code: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { course_code: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    course_code: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        course_code: args.course_code,
                }

    return show_subjects.definition.url
            .replace('{course_code}', parsedArgs.course_code.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CourseController::show_subjects
 * @see app/Http/Controllers/CourseController.php:108
 * @route '/academic/course/{course_code}'
 */
show_subjects.get = (args: { course_code: string | number } | [course_code: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show_subjects.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CourseController::show_subjects
 * @see app/Http/Controllers/CourseController.php:108
 * @route '/academic/course/{course_code}'
 */
show_subjects.head = (args: { course_code: string | number } | [course_code: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show_subjects.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CourseController::update
 * @see app/Http/Controllers/CourseController.php:71
 * @route '/academic/course/{course}'
 */
export const update = (args: { course: number | { course_id: number } } | [course: number | { course_id: number } ] | number | { course_id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/academic/course/{course}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\CourseController::update
 * @see app/Http/Controllers/CourseController.php:71
 * @route '/academic/course/{course}'
 */
update.url = (args: { course: number | { course_id: number } } | [course: number | { course_id: number } ] | number | { course_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { course: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'course_id' in args) {
            args = { course: args.course_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    course: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        course: typeof args.course === 'object'
                ? args.course.course_id
                : args.course,
                }

    return update.definition.url
            .replace('{course}', parsedArgs.course.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CourseController::update
 * @see app/Http/Controllers/CourseController.php:71
 * @route '/academic/course/{course}'
 */
update.put = (args: { course: number | { course_id: number } } | [course: number | { course_id: number } ] | number | { course_id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\CourseController::update
 * @see app/Http/Controllers/CourseController.php:71
 * @route '/academic/course/{course}'
 */
update.patch = (args: { course: number | { course_id: number } } | [course: number | { course_id: number } ] | number | { course_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\CourseController::destroy
 * @see app/Http/Controllers/CourseController.php:95
 * @route '/academic/course/{course}'
 */
export const destroy = (args: { course: number | { course_id: number } } | [course: number | { course_id: number } ] | number | { course_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/academic/course/{course}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\CourseController::destroy
 * @see app/Http/Controllers/CourseController.php:95
 * @route '/academic/course/{course}'
 */
destroy.url = (args: { course: number | { course_id: number } } | [course: number | { course_id: number } ] | number | { course_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { course: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'course_id' in args) {
            args = { course: args.course_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    course: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        course: typeof args.course === 'object'
                ? args.course.course_id
                : args.course,
                }

    return destroy.definition.url
            .replace('{course}', parsedArgs.course.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CourseController::destroy
 * @see app/Http/Controllers/CourseController.php:95
 * @route '/academic/course/{course}'
 */
destroy.delete = (args: { course: number | { course_id: number } } | [course: number | { course_id: number } ] | number | { course_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})
const course = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
show_sections: Object.assign(show_sections, show_sections),
show_subjects: Object.assign(show_subjects, show_subjects),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default course