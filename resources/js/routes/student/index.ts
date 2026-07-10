import { applyUrlDefaults, queryParams, type RouteDefinition, type RouteQueryOptions } from './../../wayfinder';
import classes from './classes';
/**
 * @see \App\Http\Controllers\StudentController::index
 * @see app/Http/Controllers/StudentController.php:19
 * @route '/user/student'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});

index.definition = {
    methods: ['get', 'head'],
    url: '/user/student',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\StudentController::index
 * @see app/Http/Controllers/StudentController.php:19
 * @route '/user/student'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\StudentController::index
 * @see app/Http/Controllers/StudentController.php:19
 * @route '/user/student'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\StudentController::index
 * @see app/Http/Controllers/StudentController.php:19
 * @route '/user/student'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\StudentController::create
 * @see app/Http/Controllers/StudentController.php:60
 * @route '/user/student/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/user/student/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\StudentController::create
 * @see app/Http/Controllers/StudentController.php:60
 * @route '/user/student/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\StudentController::create
 * @see app/Http/Controllers/StudentController.php:60
 * @route '/user/student/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\StudentController::create
 * @see app/Http/Controllers/StudentController.php:60
 * @route '/user/student/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\StudentController::store
 * @see app/Http/Controllers/StudentController.php:84
 * @route '/user/student'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/user/student',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\StudentController::store
 * @see app/Http/Controllers/StudentController.php:84
 * @route '/user/student'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\StudentController::store
 * @see app/Http/Controllers/StudentController.php:84
 * @route '/user/student'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StudentController::edit
 * @see app/Http/Controllers/StudentController.php:69
 * @route '/user/student/{student}/edit'
 */
export const edit = (
    args: { student: number | { student_id: number } } | [student: number | { student_id: number }] | number | { student_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/user/student/{student}/edit',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\StudentController::edit
 * @see app/Http/Controllers/StudentController.php:69
 * @route '/user/student/{student}/edit'
 */
edit.url = (
    args: { student: number | { student_id: number } } | [student: number | { student_id: number }] | number | { student_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { student: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'student_id' in args) {
        args = { student: args.student_id };
    }

    if (Array.isArray(args)) {
        args = {
            student: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        student: typeof args.student === 'object' ? args.student.student_id : args.student,
    };

    return edit.definition.url.replace('{student}', parsedArgs.student.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\StudentController::edit
 * @see app/Http/Controllers/StudentController.php:69
 * @route '/user/student/{student}/edit'
 */
edit.get = (
    args: { student: number | { student_id: number } } | [student: number | { student_id: number }] | number | { student_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\StudentController::edit
 * @see app/Http/Controllers/StudentController.php:69
 * @route '/user/student/{student}/edit'
 */
edit.head = (
    args: { student: number | { student_id: number } } | [student: number | { student_id: number }] | number | { student_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\StudentController::update
 * @see app/Http/Controllers/StudentController.php:149
 * @route '/user/student/{student}'
 */
export const update = (
    args: { student: number | { student_id: number } } | [student: number | { student_id: number }] | number | { student_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

update.definition = {
    methods: ['patch'],
    url: '/user/student/{student}',
} satisfies RouteDefinition<['patch']>;

/**
 * @see \App\Http\Controllers\StudentController::update
 * @see app/Http/Controllers/StudentController.php:149
 * @route '/user/student/{student}'
 */
update.url = (
    args: { student: number | { student_id: number } } | [student: number | { student_id: number }] | number | { student_id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { student: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'student_id' in args) {
        args = { student: args.student_id };
    }

    if (Array.isArray(args)) {
        args = {
            student: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        student: typeof args.student === 'object' ? args.student.student_id : args.student,
    };

    return update.definition.url.replace('{student}', parsedArgs.student.toString()).replace(/\/+$/, '') + queryParams(options);
};

/**
 * @see \App\Http\Controllers\StudentController::update
 * @see app/Http/Controllers/StudentController.php:149
 * @route '/user/student/{student}'
 */
update.patch = (
    args: { student: number | { student_id: number } } | [student: number | { student_id: number }] | number | { student_id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\StudentLmsController::grades
 * @see app/Http/Controllers/StudentLmsController.php:37
 * @route '/lms/grades'
 */
export const grades = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: grades.url(options),
    method: 'get',
});

grades.definition = {
    methods: ['get', 'head'],
    url: '/lms/grades',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\StudentLmsController::grades
 * @see app/Http/Controllers/StudentLmsController.php:37
 * @route '/lms/grades'
 */
grades.url = (options?: RouteQueryOptions) => {
    return grades.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\StudentLmsController::grades
 * @see app/Http/Controllers/StudentLmsController.php:37
 * @route '/lms/grades'
 */
grades.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: grades.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\StudentLmsController::grades
 * @see app/Http/Controllers/StudentLmsController.php:37
 * @route '/lms/grades'
 */
grades.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: grades.url(options),
    method: 'head',
});
const student = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    classes: Object.assign(classes, classes),
    grades: Object.assign(grades, grades),
};

export default student;
