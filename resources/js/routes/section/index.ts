import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\SectionController::update_meeting
 * @see app/Http/Controllers/SectionController.php:194
 * @route '/academic/section/update_meeting/{section}'
 */
export const update_meeting = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update_meeting.url(args, options),
    method: 'put',
})

update_meeting.definition = {
    methods: ["put","patch"],
    url: '/academic/section/update_meeting/{section}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\SectionController::update_meeting
 * @see app/Http/Controllers/SectionController.php:194
 * @route '/academic/section/update_meeting/{section}'
 */
update_meeting.url = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: args.section,
                }

    return update_meeting.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SectionController::update_meeting
 * @see app/Http/Controllers/SectionController.php:194
 * @route '/academic/section/update_meeting/{section}'
 */
update_meeting.put = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update_meeting.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\SectionController::update_meeting
 * @see app/Http/Controllers/SectionController.php:194
 * @route '/academic/section/update_meeting/{section}'
 */
update_meeting.patch = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update_meeting.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\SectionController::index
 * @see app/Http/Controllers/SectionController.php:18
 * @route '/academic/section'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/academic/section',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SectionController::index
 * @see app/Http/Controllers/SectionController.php:18
 * @route '/academic/section'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SectionController::index
 * @see app/Http/Controllers/SectionController.php:18
 * @route '/academic/section'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SectionController::index
 * @see app/Http/Controllers/SectionController.php:18
 * @route '/academic/section'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\SectionController::store
 * @see app/Http/Controllers/SectionController.php:134
 * @route '/academic/section'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/academic/section',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SectionController::store
 * @see app/Http/Controllers/SectionController.php:134
 * @route '/academic/section'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SectionController::store
 * @see app/Http/Controllers/SectionController.php:134
 * @route '/academic/section'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SectionController::show
 * @see app/Http/Controllers/SectionController.php:157
 * @route '/academic/section/{code}'
 */
export const show = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/academic/section/{code}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SectionController::show
 * @see app/Http/Controllers/SectionController.php:157
 * @route '/academic/section/{code}'
 */
show.url = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { code: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    code: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        code: args.code,
                }

    return show.definition.url
            .replace('{code}', parsedArgs.code.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SectionController::show
 * @see app/Http/Controllers/SectionController.php:157
 * @route '/academic/section/{code}'
 */
show.get = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SectionController::show
 * @see app/Http/Controllers/SectionController.php:157
 * @route '/academic/section/{code}'
 */
show.head = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\SectionController::update
 * @see app/Http/Controllers/SectionController.php:171
 * @route '/academic/section/{section}'
 */
export const update = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/academic/section/{section}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\SectionController::update
 * @see app/Http/Controllers/SectionController.php:171
 * @route '/academic/section/{section}'
 */
update.url = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: args.section,
                }

    return update.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SectionController::update
 * @see app/Http/Controllers/SectionController.php:171
 * @route '/academic/section/{section}'
 */
update.put = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\SectionController::update
 * @see app/Http/Controllers/SectionController.php:171
 * @route '/academic/section/{section}'
 */
update.patch = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\SectionController::destroy
 * @see app/Http/Controllers/SectionController.php:0
 * @route '/academic/section/{section}'
 */
export const destroy = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/academic/section/{section}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\SectionController::destroy
 * @see app/Http/Controllers/SectionController.php:0
 * @route '/academic/section/{section}'
 */
destroy.url = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    section: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        section: args.section,
                }

    return destroy.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SectionController::destroy
 * @see app/Http/Controllers/SectionController.php:0
 * @route '/academic/section/{section}'
 */
destroy.delete = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\SectionController::roster
 * @see app/Http/Controllers/SectionController.php:223
 * @route '/academic/section/{course_id}/{subject_id}/{section_id}/roster'
 */
export const roster = (args: { course_id: string | number, subject_id: string | number, section_id: string | number } | [course_id: string | number, subject_id: string | number, section_id: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: roster.url(args, options),
    method: 'get',
})

roster.definition = {
    methods: ["get","head"],
    url: '/academic/section/{course_id}/{subject_id}/{section_id}/roster',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SectionController::roster
 * @see app/Http/Controllers/SectionController.php:223
 * @route '/academic/section/{course_id}/{subject_id}/{section_id}/roster'
 */
roster.url = (args: { course_id: string | number, subject_id: string | number, section_id: string | number } | [course_id: string | number, subject_id: string | number, section_id: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    course_id: args[0],
                    subject_id: args[1],
                    section_id: args[2],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        course_id: args.course_id,
                                subject_id: args.subject_id,
                                section_id: args.section_id,
                }

    return roster.definition.url
            .replace('{course_id}', parsedArgs.course_id.toString())
            .replace('{subject_id}', parsedArgs.subject_id.toString())
            .replace('{section_id}', parsedArgs.section_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SectionController::roster
 * @see app/Http/Controllers/SectionController.php:223
 * @route '/academic/section/{course_id}/{subject_id}/{section_id}/roster'
 */
roster.get = (args: { course_id: string | number, subject_id: string | number, section_id: string | number } | [course_id: string | number, subject_id: string | number, section_id: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: roster.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SectionController::roster
 * @see app/Http/Controllers/SectionController.php:223
 * @route '/academic/section/{course_id}/{subject_id}/{section_id}/roster'
 */
roster.head = (args: { course_id: string | number, subject_id: string | number, section_id: string | number } | [course_id: string | number, subject_id: string | number, section_id: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: roster.url(args, options),
    method: 'head',
})
const section = {
    update_meeting: Object.assign(update_meeting, update_meeting),
index: Object.assign(index, index),
store: Object.assign(store, store),
show: Object.assign(show, show),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
roster: Object.assign(roster, roster),
}

export default section