import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\SchoolYearController::index
 * @see app/Http/Controllers/SchoolYearController.php:13
 * @route '/academic/school-year'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/academic/school-year',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SchoolYearController::index
 * @see app/Http/Controllers/SchoolYearController.php:13
 * @route '/academic/school-year'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SchoolYearController::index
 * @see app/Http/Controllers/SchoolYearController.php:13
 * @route '/academic/school-year'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SchoolYearController::index
 * @see app/Http/Controllers/SchoolYearController.php:13
 * @route '/academic/school-year'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\SchoolYearController::store
 * @see app/Http/Controllers/SchoolYearController.php:34
 * @route '/academic/school-year'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/academic/school-year',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SchoolYearController::store
 * @see app/Http/Controllers/SchoolYearController.php:34
 * @route '/academic/school-year'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SchoolYearController::store
 * @see app/Http/Controllers/SchoolYearController.php:34
 * @route '/academic/school-year'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SchoolYearController::update
 * @see app/Http/Controllers/SchoolYearController.php:61
 * @route '/academic/school-year/{schoolYear}'
 */
export const update = (args: { schoolYear: number | { school_year_id: number } } | [schoolYear: number | { school_year_id: number } ] | number | { school_year_id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/academic/school-year/{schoolYear}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\SchoolYearController::update
 * @see app/Http/Controllers/SchoolYearController.php:61
 * @route '/academic/school-year/{schoolYear}'
 */
update.url = (args: { schoolYear: number | { school_year_id: number } } | [schoolYear: number | { school_year_id: number } ] | number | { school_year_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { schoolYear: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'school_year_id' in args) {
            args = { schoolYear: args.school_year_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    schoolYear: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        schoolYear: typeof args.schoolYear === 'object'
                ? args.schoolYear.school_year_id
                : args.schoolYear,
                }

    return update.definition.url
            .replace('{schoolYear}', parsedArgs.schoolYear.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SchoolYearController::update
 * @see app/Http/Controllers/SchoolYearController.php:61
 * @route '/academic/school-year/{schoolYear}'
 */
update.put = (args: { schoolYear: number | { school_year_id: number } } | [schoolYear: number | { school_year_id: number } ] | number | { school_year_id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\SchoolYearController::update
 * @see app/Http/Controllers/SchoolYearController.php:61
 * @route '/academic/school-year/{schoolYear}'
 */
update.patch = (args: { schoolYear: number | { school_year_id: number } } | [schoolYear: number | { school_year_id: number } ] | number | { school_year_id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\SchoolYearController::destroy
 * @see app/Http/Controllers/SchoolYearController.php:83
 * @route '/academic/school-year/{schoolYear}'
 */
export const destroy = (args: { schoolYear: number | { school_year_id: number } } | [schoolYear: number | { school_year_id: number } ] | number | { school_year_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/academic/school-year/{schoolYear}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\SchoolYearController::destroy
 * @see app/Http/Controllers/SchoolYearController.php:83
 * @route '/academic/school-year/{schoolYear}'
 */
destroy.url = (args: { schoolYear: number | { school_year_id: number } } | [schoolYear: number | { school_year_id: number } ] | number | { school_year_id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { schoolYear: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'school_year_id' in args) {
            args = { schoolYear: args.school_year_id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    schoolYear: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        schoolYear: typeof args.schoolYear === 'object'
                ? args.schoolYear.school_year_id
                : args.schoolYear,
                }

    return destroy.definition.url
            .replace('{schoolYear}', parsedArgs.schoolYear.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SchoolYearController::destroy
 * @see app/Http/Controllers/SchoolYearController.php:83
 * @route '/academic/school-year/{schoolYear}'
 */
destroy.delete = (args: { schoolYear: number | { school_year_id: number } } | [schoolYear: number | { school_year_id: number } ] | number | { school_year_id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})
const schoolYear = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default schoolYear