import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../wayfinder';
/**
 * @see \App\Http\Controllers\DepartmentController::index
 * @see app/Http/Controllers/DepartmentController.php:14
 * @route '/utility/department'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});

index.definition = {
    methods: ['get', 'head'],
    url: '/utility/department',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\DepartmentController::index
 * @see app/Http/Controllers/DepartmentController.php:14
 * @route '/utility/department'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\DepartmentController::index
 * @see app/Http/Controllers/DepartmentController.php:14
 * @route '/utility/department'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\DepartmentController::index
 * @see app/Http/Controllers/DepartmentController.php:14
 * @route '/utility/department'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\DepartmentController::create
 * @see app/Http/Controllers/DepartmentController.php:39
 * @route '/utility/department/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/utility/department/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\DepartmentController::create
 * @see app/Http/Controllers/DepartmentController.php:39
 * @route '/utility/department/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\DepartmentController::create
 * @see app/Http/Controllers/DepartmentController.php:39
 * @route '/utility/department/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\DepartmentController::create
 * @see app/Http/Controllers/DepartmentController.php:39
 * @route '/utility/department/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\DepartmentController::store
 * @see app/Http/Controllers/DepartmentController.php:57
 * @route '/utility/department'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/utility/department',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\DepartmentController::store
 * @see app/Http/Controllers/DepartmentController.php:57
 * @route '/utility/department'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\DepartmentController::store
 * @see app/Http/Controllers/DepartmentController.php:57
 * @route '/utility/department'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\DepartmentController::edit
 * @see app/Http/Controllers/DepartmentController.php:47
 * @route '/utility/department/{department}/edit'
 */
export const edit = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/utility/department/{department}/edit',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\DepartmentController::edit
 * @see app/Http/Controllers/DepartmentController.php:47
 * @route '/utility/department/{department}/edit'
 */
edit.url = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { department: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'department_id' in args) {
        args = { department: args.department_id };
    }

    if (Array.isArray(args)) {
        args = {
            department: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        department: typeof args.department === 'object' ? args.department.department_id : args.department,
    };

    return edit.definition.url.replace('{department}', parsedArgs.department.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\DepartmentController::edit
 * @see app/Http/Controllers/DepartmentController.php:47
 * @route '/utility/department/{department}/edit'
 */
edit.get = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\DepartmentController::edit
 * @see app/Http/Controllers/DepartmentController.php:47
 * @route '/utility/department/{department}/edit'
 */
edit.head = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\DepartmentController::update
 * @see app/Http/Controllers/DepartmentController.php:75
 * @route '/utility/department/{department}'
 */
export const update = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});

update.definition = {
    methods: ['put', 'patch'],
    url: '/utility/department/{department}',
} satisfies RouteDefinition<['put', 'patch']>;

/**
 * @see \App\Http\Controllers\DepartmentController::update
 * @see app/Http/Controllers/DepartmentController.php:75
 * @route '/utility/department/{department}'
 */
update.url = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { department: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'department_id' in args) {
        args = { department: args.department_id };
    }

    if (Array.isArray(args)) {
        args = {
            department: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        department: typeof args.department === 'object' ? args.department.department_id : args.department,
    };

    return update.definition.url.replace('{department}', parsedArgs.department.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\DepartmentController::update
 * @see app/Http/Controllers/DepartmentController.php:75
 * @route '/utility/department/{department}'
 */
update.put = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});
/**
 * @see \App\Http\Controllers\DepartmentController::update
 * @see app/Http/Controllers/DepartmentController.php:75
 * @route '/utility/department/{department}'
 */
update.patch = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\DepartmentController::destroy
 * @see app/Http/Controllers/DepartmentController.php:98
 * @route '/utility/department/{department}'
 */
export const destroy = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

destroy.definition = {
    methods: ['delete'],
    url: '/utility/department/{department}',
} satisfies RouteDefinition<['delete']>;

/**
 * @see \App\Http\Controllers\DepartmentController::destroy
 * @see app/Http/Controllers/DepartmentController.php:98
 * @route '/utility/department/{department}'
 */
destroy.url = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { department: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'department_id' in args) {
        args = { department: args.department_id };
    }

    if (Array.isArray(args)) {
        args = {
            department: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        department: typeof args.department === 'object' ? args.department.department_id : args.department,
    };

    return destroy.definition.url.replace('{department}', parsedArgs.department.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\DepartmentController::destroy
 * @see app/Http/Controllers/DepartmentController.php:98
 * @route '/utility/department/{department}'
 */
destroy.delete = (
    args: { department: number | { department_id: number } } | [department: number | { department_id: number }] | number | { department_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});
const department = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
};

export default department;
