import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../wayfinder';
import classes from './classes';
/**
 * @see \App\Http\Controllers\HomeController::home
 * @see app/Http/Controllers/HomeController.php:25
 * @route '/instructor'
 */
export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
});

home.definition = {
    methods: ['get', 'head'],
    url: '/instructor',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\HomeController::home
 * @see app/Http/Controllers/HomeController.php:25
 * @route '/instructor'
 */
home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\HomeController::home
 * @see app/Http/Controllers/HomeController.php:25
 * @route '/instructor'
 */
home.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\HomeController::home
 * @see app/Http/Controllers/HomeController.php:25
 * @route '/instructor'
 */
home.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: home.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\HomeController::myClasses
 * @see app/Http/Controllers/HomeController.php:25
 * @route '/instructor/my-classes'
 */
export const myClasses = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myClasses.url(options),
    method: 'get',
});

myClasses.definition = {
    methods: ['get', 'head'],
    url: '/instructor/my-classes',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\HomeController::myClasses
 * @see app/Http/Controllers/HomeController.php:25
 * @route '/instructor/my-classes'
 */
myClasses.url = (options?: RouteQueryOptions) => {
    return myClasses.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\HomeController::myClasses
 * @see app/Http/Controllers/HomeController.php:25
 * @route '/instructor/my-classes'
 */
myClasses.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myClasses.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\HomeController::myClasses
 * @see app/Http/Controllers/HomeController.php:25
 * @route '/instructor/my-classes'
 */
myClasses.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: myClasses.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:20
 * @route '/user/instructor'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});

index.definition = {
    methods: ['get', 'head'],
    url: '/user/instructor',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:20
 * @route '/user/instructor'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:20
 * @route '/user/instructor'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\InstructorController::index
 * @see app/Http/Controllers/InstructorController.php:20
 * @route '/user/instructor'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\InstructorController::create
 * @see app/Http/Controllers/InstructorController.php:51
 * @route '/user/instructor/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/user/instructor/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\InstructorController::create
 * @see app/Http/Controllers/InstructorController.php:51
 * @route '/user/instructor/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::create
 * @see app/Http/Controllers/InstructorController.php:51
 * @route '/user/instructor/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\InstructorController::create
 * @see app/Http/Controllers/InstructorController.php:51
 * @route '/user/instructor/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\InstructorController::store
 * @see app/Http/Controllers/InstructorController.php:71
 * @route '/user/instructor'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/user/instructor',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\InstructorController::store
 * @see app/Http/Controllers/InstructorController.php:71
 * @route '/user/instructor'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::store
 * @see app/Http/Controllers/InstructorController.php:71
 * @route '/user/instructor'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\InstructorController::edit
 * @see app/Http/Controllers/InstructorController.php:60
 * @route '/user/instructor/{instructor}/edit'
 */
export const edit = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/user/instructor/{instructor}/edit',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\InstructorController::edit
 * @see app/Http/Controllers/InstructorController.php:60
 * @route '/user/instructor/{instructor}/edit'
 */
edit.url = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { instructor: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'instructor_id' in args) {
        args = { instructor: args.instructor_id };
    }

    if (Array.isArray(args)) {
        args = {
            instructor: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        instructor: typeof args.instructor === 'object' ? args.instructor.instructor_id : args.instructor,
    };

    return edit.definition.url.replace('{instructor}', parsedArgs.instructor.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::edit
 * @see app/Http/Controllers/InstructorController.php:60
 * @route '/user/instructor/{instructor}/edit'
 */
edit.get = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\InstructorController::edit
 * @see app/Http/Controllers/InstructorController.php:60
 * @route '/user/instructor/{instructor}/edit'
 */
edit.head = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\InstructorController::update
 * @see app/Http/Controllers/InstructorController.php:128
 * @route '/user/instructor/{instructor}'
 */
export const update = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

update.definition = {
    methods: ['patch'],
    url: '/user/instructor/{instructor}',
} satisfies RouteDefinition<['patch']>;

/**
 * @see \App\Http\Controllers\InstructorController::update
 * @see app/Http/Controllers/InstructorController.php:128
 * @route '/user/instructor/{instructor}'
 */
update.url = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { instructor: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'instructor_id' in args) {
        args = { instructor: args.instructor_id };
    }

    if (Array.isArray(args)) {
        args = {
            instructor: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        instructor: typeof args.instructor === 'object' ? args.instructor.instructor_id : args.instructor,
    };

    return update.definition.url.replace('{instructor}', parsedArgs.instructor.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\InstructorController::update
 * @see app/Http/Controllers/InstructorController.php:128
 * @route '/user/instructor/{instructor}'
 */
update.patch = (
    args: { instructor: number | { instructor_id: number } } | [instructor: number | { instructor_id: number }] | number | { instructor_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\RubricController::rubrics
 * @see app/Http/Controllers/RubricController.php:15
 * @route '/instructor/rubrics'
 */
export const rubrics = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: rubrics.url(options),
    method: 'get',
});

rubrics.definition = {
    methods: ['get', 'head'],
    url: '/instructor/rubrics',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\RubricController::rubrics
 * @see app/Http/Controllers/RubricController.php:15
 * @route '/instructor/rubrics'
 */
rubrics.url = (options?: RouteQueryOptions) => {
    return rubrics.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\RubricController::rubrics
 * @see app/Http/Controllers/RubricController.php:15
 * @route '/instructor/rubrics'
 */
rubrics.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: rubrics.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\RubricController::rubrics
 * @see app/Http/Controllers/RubricController.php:15
 * @route '/instructor/rubrics'
 */
rubrics.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: rubrics.url(options),
    method: 'head',
});
const instructor = {
    home: Object.assign(home, home),
    myClasses: Object.assign(myClasses, myClasses),
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    classes: Object.assign(classes, classes),
    rubrics: Object.assign(rubrics, rubrics),
};

export default instructor;
