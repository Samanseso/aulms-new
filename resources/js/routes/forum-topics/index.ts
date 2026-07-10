import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../wayfinder';
/**
 * @see \App\Http\Controllers\ForumTopicController::store
 * @see app/Http/Controllers/ForumTopicController.php:67
 * @route '/forum-topics'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/forum-topics',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\ForumTopicController::store
 * @see app/Http/Controllers/ForumTopicController.php:67
 * @route '/forum-topics'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\ForumTopicController::store
 * @see app/Http/Controllers/ForumTopicController.php:67
 * @route '/forum-topics'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ForumTopicController::update
 * @see app/Http/Controllers/ForumTopicController.php:83
 * @route '/forum-topics/{forumTopic}'
 */
export const update = (
    args:
        | { forumTopic: number | { forum_topic_id: number } }
        | [forumTopic: number | { forum_topic_id: number }]
        | number
        | { forum_topic_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

update.definition = {
    methods: ['patch'],
    url: '/forum-topics/{forumTopic}',
} satisfies RouteDefinition<['patch']>;

/**
 * @see \App\Http\Controllers\ForumTopicController::update
 * @see app/Http/Controllers/ForumTopicController.php:83
 * @route '/forum-topics/{forumTopic}'
 */
update.url = (
    args:
        | { forumTopic: number | { forum_topic_id: number } }
        | [forumTopic: number | { forum_topic_id: number }]
        | number
        | { forum_topic_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { forumTopic: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'forum_topic_id' in args) {
        args = { forumTopic: args.forum_topic_id };
    }

    if (Array.isArray(args)) {
        args = {
            forumTopic: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        forumTopic: typeof args.forumTopic === 'object' ? args.forumTopic.forum_topic_id : args.forumTopic,
    };

    return update.definition.url.replace('{forumTopic}', parsedArgs.forumTopic.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\ForumTopicController::update
 * @see app/Http/Controllers/ForumTopicController.php:83
 * @route '/forum-topics/{forumTopic}'
 */
update.patch = (
    args:
        | { forumTopic: number | { forum_topic_id: number } }
        | [forumTopic: number | { forum_topic_id: number }]
        | number
        | { forum_topic_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\ForumTopicController::destroy
 * @see app/Http/Controllers/ForumTopicController.php:93
 * @route '/forum-topics/{forumTopic}'
 */
export const destroy = (
    args:
        | { forumTopic: number | { forum_topic_id: number } }
        | [forumTopic: number | { forum_topic_id: number }]
        | number
        | { forum_topic_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

destroy.definition = {
    methods: ['delete'],
    url: '/forum-topics/{forumTopic}',
} satisfies RouteDefinition<['delete']>;

/**
 * @see \App\Http\Controllers\ForumTopicController::destroy
 * @see app/Http/Controllers/ForumTopicController.php:93
 * @route '/forum-topics/{forumTopic}'
 */
destroy.url = (
    args:
        | { forumTopic: number | { forum_topic_id: number } }
        | [forumTopic: number | { forum_topic_id: number }]
        | number
        | { forum_topic_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { forumTopic: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'forum_topic_id' in args) {
        args = { forumTopic: args.forum_topic_id };
    }

    if (Array.isArray(args)) {
        args = {
            forumTopic: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        forumTopic: typeof args.forumTopic === 'object' ? args.forumTopic.forum_topic_id : args.forumTopic,
    };

    return destroy.definition.url.replace('{forumTopic}', parsedArgs.forumTopic.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\ForumTopicController::destroy
 * @see app/Http/Controllers/ForumTopicController.php:93
 * @route '/forum-topics/{forumTopic}'
 */
destroy.delete = (
    args:
        | { forumTopic: number | { forum_topic_id: number } }
        | [forumTopic: number | { forum_topic_id: number }]
        | number
        | { forum_topic_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

/**
 * @see \App\Http\Controllers\ForumTopicController::copy
 * @see app/Http/Controllers/ForumTopicController.php:104
 * @route '/forum-topics/{forumTopic}/copy'
 */
export const copy = (
    args:
        | { forumTopic: number | { forum_topic_id: number } }
        | [forumTopic: number | { forum_topic_id: number }]
        | number
        | { forum_topic_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
});

copy.definition = {
    methods: ['post'],
    url: '/forum-topics/{forumTopic}/copy',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\ForumTopicController::copy
 * @see app/Http/Controllers/ForumTopicController.php:104
 * @route '/forum-topics/{forumTopic}/copy'
 */
copy.url = (
    args:
        | { forumTopic: number | { forum_topic_id: number } }
        | [forumTopic: number | { forum_topic_id: number }]
        | number
        | { forum_topic_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { forumTopic: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'forum_topic_id' in args) {
        args = { forumTopic: args.forum_topic_id };
    }

    if (Array.isArray(args)) {
        args = {
            forumTopic: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        forumTopic: typeof args.forumTopic === 'object' ? args.forumTopic.forum_topic_id : args.forumTopic,
    };

    return copy.definition.url.replace('{forumTopic}', parsedArgs.forumTopic.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\ForumTopicController::copy
 * @see app/Http/Controllers/ForumTopicController.php:104
 * @route '/forum-topics/{forumTopic}/copy'
 */
copy.post = (
    args:
        | { forumTopic: number | { forum_topic_id: number } }
        | [forumTopic: number | { forum_topic_id: number }]
        | number
        | { forum_topic_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
});
const forumTopics = {
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    copy: Object.assign(copy, copy),
};

export default forumTopics;
