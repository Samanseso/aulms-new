import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../wayfinder';
/**
 * @see \App\Http\Controllers\BranchController::index
 * @see app/Http/Controllers/BranchController.php:13
 * @route '/utility/branch'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});

index.definition = {
    methods: ['get', 'head'],
    url: '/utility/branch',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\BranchController::index
 * @see app/Http/Controllers/BranchController.php:13
 * @route '/utility/branch'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\BranchController::index
 * @see app/Http/Controllers/BranchController.php:13
 * @route '/utility/branch'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\BranchController::index
 * @see app/Http/Controllers/BranchController.php:13
 * @route '/utility/branch'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\BranchController::create
 * @see app/Http/Controllers/BranchController.php:35
 * @route '/utility/branch/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/utility/branch/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\BranchController::create
 * @see app/Http/Controllers/BranchController.php:35
 * @route '/utility/branch/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\BranchController::create
 * @see app/Http/Controllers/BranchController.php:35
 * @route '/utility/branch/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\BranchController::create
 * @see app/Http/Controllers/BranchController.php:35
 * @route '/utility/branch/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\BranchController::store
 * @see app/Http/Controllers/BranchController.php:49
 * @route '/utility/branch'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/utility/branch',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\BranchController::store
 * @see app/Http/Controllers/BranchController.php:49
 * @route '/utility/branch'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\BranchController::store
 * @see app/Http/Controllers/BranchController.php:49
 * @route '/utility/branch'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\BranchController::edit
 * @see app/Http/Controllers/BranchController.php:42
 * @route '/utility/branch/{branch}/edit'
 */
export const edit = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/utility/branch/{branch}/edit',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\BranchController::edit
 * @see app/Http/Controllers/BranchController.php:42
 * @route '/utility/branch/{branch}/edit'
 */
edit.url = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { branch: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'branch_id' in args) {
        args = { branch: args.branch_id };
    }

    if (Array.isArray(args)) {
        args = {
            branch: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        branch: typeof args.branch === 'object' ? args.branch.branch_id : args.branch,
    };

    return edit.definition.url.replace('{branch}', parsedArgs.branch.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\BranchController::edit
 * @see app/Http/Controllers/BranchController.php:42
 * @route '/utility/branch/{branch}/edit'
 */
edit.get = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\BranchController::edit
 * @see app/Http/Controllers/BranchController.php:42
 * @route '/utility/branch/{branch}/edit'
 */
edit.head = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\BranchController::update
 * @see app/Http/Controllers/BranchController.php:67
 * @route '/utility/branch/{branch}'
 */
export const update = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});

update.definition = {
    methods: ['put', 'patch'],
    url: '/utility/branch/{branch}',
} satisfies RouteDefinition<['put', 'patch']>;

/**
 * @see \App\Http\Controllers\BranchController::update
 * @see app/Http/Controllers/BranchController.php:67
 * @route '/utility/branch/{branch}'
 */
update.url = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { branch: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'branch_id' in args) {
        args = { branch: args.branch_id };
    }

    if (Array.isArray(args)) {
        args = {
            branch: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        branch: typeof args.branch === 'object' ? args.branch.branch_id : args.branch,
    };

    return update.definition.url.replace('{branch}', parsedArgs.branch.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\BranchController::update
 * @see app/Http/Controllers/BranchController.php:67
 * @route '/utility/branch/{branch}'
 */
update.put = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});
/**
 * @see \App\Http\Controllers\BranchController::update
 * @see app/Http/Controllers/BranchController.php:67
 * @route '/utility/branch/{branch}'
 */
update.patch = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\BranchController::destroy
 * @see app/Http/Controllers/BranchController.php:90
 * @route '/utility/branch/{branch}'
 */
export const destroy = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

destroy.definition = {
    methods: ['delete'],
    url: '/utility/branch/{branch}',
} satisfies RouteDefinition<['delete']>;

/**
 * @see \App\Http\Controllers\BranchController::destroy
 * @see app/Http/Controllers/BranchController.php:90
 * @route '/utility/branch/{branch}'
 */
destroy.url = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { branch: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'branch_id' in args) {
        args = { branch: args.branch_id };
    }

    if (Array.isArray(args)) {
        args = {
            branch: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        branch: typeof args.branch === 'object' ? args.branch.branch_id : args.branch,
    };

    return destroy.definition.url.replace('{branch}', parsedArgs.branch.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\BranchController::destroy
 * @see app/Http/Controllers/BranchController.php:90
 * @route '/utility/branch/{branch}'
 */
destroy.delete = (
    args: { branch: number | { branch_id: number } } | [branch: number | { branch_id: number }] | number | { branch_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});
const branch = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
};

export default branch;
