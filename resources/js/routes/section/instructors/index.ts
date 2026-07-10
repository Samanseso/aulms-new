import { queryParams, type RouteDefinition, type RouteQueryOptions } from './../../../wayfinder';
/**
 * @see \App\Http\Controllers\SectionController::search
 * @see app/Http/Controllers/SectionController.php:181
 * @route '/academic/section/instructors/search'
 */
export const search = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
});

search.definition = {
    methods: ['get', 'head'],
    url: '/academic/section/instructors/search',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\SectionController::search
 * @see app/Http/Controllers/SectionController.php:181
 * @route '/academic/section/instructors/search'
 */
search.url = (options?: RouteQueryOptions) => {
    return search.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\SectionController::search
 * @see app/Http/Controllers/SectionController.php:181
 * @route '/academic/section/instructors/search'
 */
search.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
});
/**
 * @see \App\Http\Controllers\SectionController::search
 * @see app/Http/Controllers/SectionController.php:181
 * @route '/academic/section/instructors/search'
 */
search.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: search.url(options),
    method: 'head',
});
const instructors = {
    search: Object.assign(search, search),
};

export default instructors;
