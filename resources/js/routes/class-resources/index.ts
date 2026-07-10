import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../wayfinder';
/**
 * @see \App\Http\Controllers\ClassResourceController::store
 * @see app/Http/Controllers/ClassResourceController.php:69
 * @route '/class-resources'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/class-resources',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\ClassResourceController::store
 * @see app/Http/Controllers/ClassResourceController.php:69
 * @route '/class-resources'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\ClassResourceController::store
 * @see app/Http/Controllers/ClassResourceController.php:69
 * @route '/class-resources'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ClassResourceController::update
 * @see app/Http/Controllers/ClassResourceController.php:89
 * @route '/class-resources/{resource}'
 */
export const update = (
    args:
        | { resource: number | { class_resource_id: number } }
        | [resource: number | { class_resource_id: number }]
        | number
        | { class_resource_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

update.definition = {
    methods: ['patch'],
    url: '/class-resources/{resource}',
} satisfies RouteDefinition<['patch']>;

/**
 * @see \App\Http\Controllers\ClassResourceController::update
 * @see app/Http/Controllers/ClassResourceController.php:89
 * @route '/class-resources/{resource}'
 */
update.url = (
    args:
        | { resource: number | { class_resource_id: number } }
        | [resource: number | { class_resource_id: number }]
        | number
        | { class_resource_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { resource: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'class_resource_id' in args) {
        args = { resource: args.class_resource_id };
    }

    if (Array.isArray(args)) {
        args = {
            resource: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        resource: typeof args.resource === 'object' ? args.resource.class_resource_id : args.resource,
    };

    return update.definition.url.replace('{resource}', parsedArgs.resource.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\ClassResourceController::update
 * @see app/Http/Controllers/ClassResourceController.php:89
 * @route '/class-resources/{resource}'
 */
update.patch = (
    args:
        | { resource: number | { class_resource_id: number } }
        | [resource: number | { class_resource_id: number }]
        | number
        | { class_resource_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\ClassResourceController::destroy
 * @see app/Http/Controllers/ClassResourceController.php:103
 * @route '/class-resources/{resource}'
 */
export const destroy = (
    args:
        | { resource: number | { class_resource_id: number } }
        | [resource: number | { class_resource_id: number }]
        | number
        | { class_resource_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

destroy.definition = {
    methods: ['delete'],
    url: '/class-resources/{resource}',
} satisfies RouteDefinition<['delete']>;

/**
 * @see \App\Http\Controllers\ClassResourceController::destroy
 * @see app/Http/Controllers/ClassResourceController.php:103
 * @route '/class-resources/{resource}'
 */
destroy.url = (
    args:
        | { resource: number | { class_resource_id: number } }
        | [resource: number | { class_resource_id: number }]
        | number
        | { class_resource_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { resource: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'class_resource_id' in args) {
        args = { resource: args.class_resource_id };
    }

    if (Array.isArray(args)) {
        args = {
            resource: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        resource: typeof args.resource === 'object' ? args.resource.class_resource_id : args.resource,
    };

    return destroy.definition.url.replace('{resource}', parsedArgs.resource.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\ClassResourceController::destroy
 * @see app/Http/Controllers/ClassResourceController.php:103
 * @route '/class-resources/{resource}'
 */
destroy.delete = (
    args:
        | { resource: number | { class_resource_id: number } }
        | [resource: number | { class_resource_id: number }]
        | number
        | { class_resource_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

/**
 * @see \App\Http\Controllers\ClassResourceController::copy
 * @see app/Http/Controllers/ClassResourceController.php:114
 * @route '/class-resources/{resource}/copy'
 */
export const copy = (
    args:
        | { resource: number | { class_resource_id: number } }
        | [resource: number | { class_resource_id: number }]
        | number
        | { class_resource_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
});

copy.definition = {
    methods: ['post'],
    url: '/class-resources/{resource}/copy',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\ClassResourceController::copy
 * @see app/Http/Controllers/ClassResourceController.php:114
 * @route '/class-resources/{resource}/copy'
 */
copy.url = (
    args:
        | { resource: number | { class_resource_id: number } }
        | [resource: number | { class_resource_id: number }]
        | number
        | { class_resource_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { resource: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'class_resource_id' in args) {
        args = { resource: args.class_resource_id };
    }

    if (Array.isArray(args)) {
        args = {
            resource: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        resource: typeof args.resource === 'object' ? args.resource.class_resource_id : args.resource,
    };

    return copy.definition.url.replace('{resource}', parsedArgs.resource.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\ClassResourceController::copy
 * @see app/Http/Controllers/ClassResourceController.php:114
 * @route '/class-resources/{resource}/copy'
 */
copy.post = (
    args:
        | { resource: number | { class_resource_id: number } }
        | [resource: number | { class_resource_id: number }]
        | number
        | { class_resource_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: copy.url(args, options),
    method: 'post',
});
const classResources = {
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    copy: Object.assign(copy, copy),
};

export default classResources;
