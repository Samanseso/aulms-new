import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\StudentLmsController::store
 * @see app/Http/Controllers/StudentLmsController.php:110
 * @route '/lms/classes/{section}/forum/{forumTopic}/posts'
 */
export const store = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/lms/classes/{section}/forum/{forumTopic}/posts',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StudentLmsController::store
 * @see app/Http/Controllers/StudentLmsController.php:110
 * @route '/lms/classes/{section}/forum/{forumTopic}/posts'
 */
store.url = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace('{forumTopic}', parsedArgs.forumTopic.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentLmsController::store
 * @see app/Http/Controllers/StudentLmsController.php:110
 * @route '/lms/classes/{section}/forum/{forumTopic}/posts'
 */
store.post = (args: { section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } } | [section: number | { section_id: number }, forumTopic: number | { forum_topic_id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})
const posts = {
    store: Object.assign(store, store),
}

export default posts