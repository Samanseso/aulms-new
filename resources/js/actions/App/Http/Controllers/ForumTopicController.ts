import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ForumTopicController::index
 * @see app/Http/Controllers/ForumTopicController.php:18
 * @route '/instructor/classes/{section}/forum'
 */
export const index = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/forum',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ForumTopicController::index
 * @see app/Http/Controllers/ForumTopicController.php:18
 * @route '/instructor/classes/{section}/forum'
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
* @see \App\Http\Controllers\ForumTopicController::index
 * @see app/Http/Controllers/ForumTopicController.php:18
 * @route '/instructor/classes/{section}/forum'
 */
index.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ForumTopicController::index
 * @see app/Http/Controllers/ForumTopicController.php:18
 * @route '/instructor/classes/{section}/forum'
 */
index.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ForumTopicController::create
 * @see app/Http/Controllers/ForumTopicController.php:37
 * @route '/instructor/classes/{section}/forum/create'
 */
export const create = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/forum/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ForumTopicController::create
 * @see app/Http/Controllers/ForumTopicController.php:37
 * @route '/instructor/classes/{section}/forum/create'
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
* @see \App\Http\Controllers\ForumTopicController::create
 * @see app/Http/Controllers/ForumTopicController.php:37
 * @route '/instructor/classes/{section}/forum/create'
 */
create.get = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ForumTopicController::create
 * @see app/Http/Controllers/ForumTopicController.php:37
 * @route '/instructor/classes/{section}/forum/create'
 */
create.head = (args: { section: number | { section_id: number } } | [section: number | { section_id: number } ] | number | { section_id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ForumTopicController::edit
 * @see app/Http/Controllers/ForumTopicController.php:51
 * @route '/instructor/classes/{section}/forum/{forumTopic}/edit'
 */
export const edit = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/instructor/classes/{section}/forum/{forumTopic}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ForumTopicController::edit
 * @see app/Http/Controllers/ForumTopicController.php:51
 * @route '/instructor/classes/{section}/forum/{forumTopic}/edit'
 */
edit.url = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions) => {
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

    return edit.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{forumTopic}', parsedArgs.forumTopic.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ForumTopicController::edit
 * @see app/Http/Controllers/ForumTopicController.php:51
 * @route '/instructor/classes/{section}/forum/{forumTopic}/edit'
 */
edit.get = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ForumTopicController::edit
 * @see app/Http/Controllers/ForumTopicController.php:51
 * @route '/instructor/classes/{section}/forum/{forumTopic}/edit'
 */
edit.head = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ForumTopicController::store
 * @see app/Http/Controllers/ForumTopicController.php:67
 * @route '/forum-topics'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/forum-topics',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ForumTopicController::store
 * @see app/Http/Controllers/ForumTopicController.php:67
 * @route '/forum-topics'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ForumTopicController::store
 * @see app/Http/Controllers/ForumTopicController.php:67
 * @route '/forum-topics'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ForumTopicController::update
 * @see app/Http/Controllers/ForumTopicController.php:83
 * @route '/forum-topics/{forumTopic}'
 */
export const update = (args: { forumTopic: number | { forum_topic_id: number } } | [forumTopic: number | { forum_topic_id: number } ] | number | { forum_topic_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/forum-topics/{forumTopic}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\ForumTopicController::update
 * @see app/Http/Controllers/ForumTopicController.php:83
 * @route '/forum-topics/{forumTopic}'
 */
update.url = (args: { forumTopic: number | { forum_topic_id: number } } | [forumTopic: number | { forum_topic_id: number } ] | number | { forum_topic_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { forumTopic: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'forum_topic_id' in args) {
            args = { forumTopic: args.forum_topic_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    forumTopic: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        forumTopic: typeof args.forumTopic === 'object'
                ? args.forumTopic.forum_topic_id
                : args.forumTopic,
                }

    return update.definition.url
            .replace('{forumTopic}', parsedArgs.forumTopic.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ForumTopicController::update
 * @see app/Http/Controllers/ForumTopicController.php:83
 * @route '/forum-topics/{forumTopic}'
 */
update.patch = (args: { forumTopic: number | { forum_topic_id: number } } | [forumTopic: number | { forum_topic_id: number } ] | number | { forum_topic_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\ForumTopicController::destroy
 * @see app/Http/Controllers/ForumTopicController.php:93
 * @route '/forum-topics/{forumTopic}'
 */
export const destroy = (args: { forumTopic: number | { forum_topic_id: number } } | [forumTopic: number | { forum_topic_id: number } ] | number | { forum_topic_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/forum-topics/{forumTopic}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ForumTopicController::destroy
 * @see app/Http/Controllers/ForumTopicController.php:93
 * @route '/forum-topics/{forumTopic}'
 */
destroy.url = (args: { forumTopic: number | { forum_topic_id: number } } | [forumTopic: number | { forum_topic_id: number } ] | number | { forum_topic_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { forumTopic: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'forum_topic_id' in args) {
            args = { forumTopic: args.forum_topic_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    forumTopic: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        forumTopic: typeof args.forumTopic === 'object'
                ? args.forumTopic.forum_topic_id
                : args.forumTopic,
                }

    return destroy.definition.url
            .replace('{forumTopic}', parsedArgs.forumTopic.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ForumTopicController::destroy
 * @see app/Http/Controllers/ForumTopicController.php:93
 * @route '/forum-topics/{forumTopic}'
 */
destroy.delete = (args: { forumTopic: number | { forum_topic_id: number } } | [forumTopic: number | { forum_topic_id: number } ] | number | { forum_topic_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\ForumTopicController::copy
 * @see app/Http/Controllers/ForumTopicController.php:104
 * @route '/forum-topics/{forumTopic}/copy'
 */
export const copy = (args: { forumTopic: number | { forum_topic_id: number } } | [forumTopic: number | { forum_topic_id: number } ] | number | { forum_topic_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})

copy.definition = {
    methods: ["post"],
    url: '/forum-topics/{forumTopic}/copy',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ForumTopicController::copy
 * @see app/Http/Controllers/ForumTopicController.php:104
 * @route '/forum-topics/{forumTopic}/copy'
 */
copy.url = (args: { forumTopic: number | { forum_topic_id: number } } | [forumTopic: number | { forum_topic_id: number } ] | number | { forum_topic_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { forumTopic: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'forum_topic_id' in args) {
            args = { forumTopic: args.forum_topic_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    forumTopic: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        forumTopic: typeof args.forumTopic === 'object'
                ? args.forumTopic.forum_topic_id
                : args.forumTopic,
                }

    return copy.definition.url
            .replace('{forumTopic}', parsedArgs.forumTopic.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ForumTopicController::copy
 * @see app/Http/Controllers/ForumTopicController.php:104
 * @route '/forum-topics/{forumTopic}/copy'
 */
copy.post = (args: { forumTopic: number | { forum_topic_id: number } } | [forumTopic: number | { forum_topic_id: number } ] | number | { forum_topic_id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
})
const ForumTopicController = { index, create, edit, store, update, destroy, copy }

export default ForumTopicController