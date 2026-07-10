import { ArrowDown, ArrowUp, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';

export interface FilterOption {
    name: string;
    property: string;
    options?: { label: string; value: string }[] | ((params: Record<string, string>) => { label: string; value: string }[]);
    placeholder?: string;
    disabled?: (params: Record<string, string>) => boolean;
    type?: 'select' | 'async-search';
    searchUrl?: string;
    initialLabel?: string;
}

export interface SortOption {
    label: string;
    value: string;
}

interface UnifiedFilterAndSortProps {
    filters?: FilterOption[];
    sortOptions?: SortOption[];
    activeFilters: Record<string, string>;
    onApply: (params: Record<string, string>) => void;
}

export default function UnifiedFilterAndSort({ filters = [], sortOptions = [], activeFilters, onApply }: UnifiedFilterAndSortProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Initialize localParams with activeFilters values
    const [localParams, setLocalParams] = useState<Record<string, string>>(() => {
        const init: Record<string, string> = {
            sort_by: activeFilters.sort_by || '',
            sort_dir: activeFilters.sort_dir || 'asc',
        };
        filters.forEach((f) => {
            init[f.property] = activeFilters[f.property] || '';
        });
        return init;
    });

    const [selectedLabels, setSelectedLabels] = useState<Record<string, string>>(() => {
        const labels: Record<string, string> = {};
        filters.forEach((f) => {
            if (f.type === 'async-search' && f.initialLabel) {
                labels[f.property] = f.initialLabel;
            }
        });
        return labels;
    });

    const [searchQueries, setSearchQueries] = useState<Record<string, string>>(() => {
        const queries: Record<string, string> = {};
        filters.forEach((f) => {
            if (f.type === 'async-search') {
                queries[f.property] = f.initialLabel || '';
            }
        });
        return queries;
    });

    const [searchResults, setSearchResults] = useState<Record<string, any[]>>({});
    const [isLoadingSearch, setIsLoadingSearch] = useState<Record<string, boolean>>({});

    // Update local values when activeFilters change
    useEffect(() => {
        setLocalParams((prev) => {
            const next: Record<string, string> = {
                ...prev,
                sort_by: activeFilters.sort_by || '',
                sort_dir: activeFilters.sort_dir || 'asc',
            };
            filters.forEach((f) => {
                next[f.property] = activeFilters[f.property] || '';
            });
            return next;
        });

        // Sync async-search labels and queries
        setSelectedLabels((prev) => {
            const next: Record<string, string> = { ...prev };
            filters.forEach((f) => {
                if (f.type === 'async-search') {
                    if (activeFilters[f.property]) {
                        next[f.property] = f.initialLabel || prev[f.property] || '';
                    } else {
                        next[f.property] = '';
                    }
                }
            });
            return next;
        });

        setSearchQueries((prev) => {
            const next: Record<string, string> = { ...prev };
            filters.forEach((f) => {
                if (f.type === 'async-search') {
                    if (activeFilters[f.property]) {
                        next[f.property] = f.initialLabel || prev[f.property] || '';
                    } else {
                        next[f.property] = '';
                    }
                }
            });
            return next;
        });
    }, [activeFilters, filters]);

    // Perform async lookup when search queries change
    useEffect(() => {
        const activeSearchFilters = filters.filter((f) => f.type === 'async-search');
        const controllers: AbortController[] = [];

        activeSearchFilters.forEach((f) => {
            const query = searchQueries[f.property] || '';
            const selectedLabel = selectedLabels[f.property] || '';

            // Don't search if it matches selected label or too short
            if (query.trim().length < 4 || query === selectedLabel) {
                setSearchResults((prev) => ({ ...prev, [f.property]: [] }));
                setIsLoadingSearch((prev) => ({ ...prev, [f.property]: false }));
                return;
            }

            const controller = new AbortController();
            controllers.push(controller);

            setIsLoadingSearch((prev) => ({ ...prev, [f.property]: true }));

            const timeoutId = setTimeout(async () => {
                try {
                    const params = new URLSearchParams({ search: query });
                    // If cascading branch filter is active, pass it
                    if (f.property === 'instructor_id' && localParams.branch_id) {
                        params.set('branch_id', localParams.branch_id);
                    }

                    const url = `${f.searchUrl}?${params.toString()}`;
                    const res = await fetch(url, {
                        signal: controller.signal,
                        headers: { Accept: 'application/json' },
                    });

                    if (!res.ok) {
                        setSearchResults((prev) => ({ ...prev, [f.property]: [] }));
                        return;
                    }

                    const json = await res.json();
                    const items = json.data || [];
                    setSearchResults((prev) => ({ ...prev, [f.property]: items }));
                } catch (err) {
                    if (!controller.signal.aborted) {
                        setSearchResults((prev) => ({ ...prev, [f.property]: [] }));
                    }
                } finally {
                    if (!controller.signal.aborted) {
                        setIsLoadingSearch((prev) => ({ ...prev, [f.property]: false }));
                    }
                }
            }, 300);

            // Cleanup timeout
            return () => {
                clearTimeout(timeoutId);
            };
        });

        return () => {
            controllers.forEach((c) => c.abort());
        };
    }, [searchQueries, selectedLabels, filters, localParams.branch_id]);

    // Handle click outside to close dropdown
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const handleFilterChange = (property: string, value: string) => {
        setLocalParams((prev) => {
            const updated = { ...prev, [property]: value };

            // Cascade resets if parent selection changes
            if (property === 'branch_id') {
                updated.department_id = '';
                updated.course_id = '';
                updated.subject_id = '';
            } else if (property === 'department_id') {
                updated.course_id = '';
                updated.subject_id = '';
            } else if (property === 'course_id') {
                updated.subject_id = '';
            }

            return updated;
        });
    };

    const handleSelectAsyncSuggestion = (property: string, id: string, label: string) => {
        handleFilterChange(property, id);
        setSelectedLabels((prev) => ({ ...prev, [property]: label }));
        setSearchQueries((prev) => ({ ...prev, [property]: label }));
        setSearchResults((prev) => ({ ...prev, [property]: [] }));
    };

    const handleClearAsyncSearch = (property: string) => {
        handleFilterChange(property, '');
        setSelectedLabels((prev) => ({ ...prev, [property]: '' }));
        setSearchQueries((prev) => ({ ...prev, [property]: '' }));
        setSearchResults((prev) => ({ ...prev, [property]: [] }));
    };

    const handleApply = () => {
        const cleaned: Record<string, string> = {};
        Object.entries(localParams).forEach(([k, v]) => {
            if (v !== '') {
                cleaned[k] = v;
            }
        });
        // Carry over search/rows if they exist in activeFilters
        if (activeFilters.search) {
            cleaned.search = activeFilters.search;
        }
        if (activeFilters.rows) {
            cleaned.rows = activeFilters.rows;
        }
        onApply(cleaned);
        setIsOpen(false);
    };

    const handleReset = () => {
        const reseted: Record<string, string> = {
            sort_by: '',
            sort_dir: 'asc',
        };
        filters.forEach((f) => {
            reseted[f.property] = '';
        });
        setLocalParams(reseted);
        setSelectedLabels({});
        setSearchQueries({});
        setSearchResults({});

        const cleaned: Record<string, string> = {};
        if (activeFilters.search) {
            cleaned.search = activeFilters.search;
        }
        if (activeFilters.rows) {
            cleaned.rows = activeFilters.rows;
        }
        onApply(cleaned);
        setIsOpen(false);
    };

    const activeFilterCount = filters.filter((f) => !!activeFilters[f.property]).length;
    const hasActiveSort = !!activeFilters.sort_by;

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 select-none ${
                    activeFilterCount > 0 || hasActiveSort ? 'border-primary bg-primary/5 text-primary' : ''
                }`}
            >
                <SlidersHorizontal className="size-4" />
                <span>Filters & Sort</span>
                {(activeFilterCount > 0 || hasActiveSort) && (
                    <span className="bg-primary flex size-5 items-center justify-center rounded-full px-1 text-xs font-bold text-white">
                        {activeFilterCount + (hasActiveSort ? 1 : 0)}
                    </span>
                )}
            </Button>

            {isOpen && (
                <div className="ring-opacity-5 absolute right-0 z-50 mt-2 w-72 rounded-md bg-white p-4 shadow-lg ring-1 ring-black dark:bg-neutral-800 dark:ring-neutral-700">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-neutral-700">
                        <span className="text-sm font-semibold text-gray-700 dark:text-neutral-200">Filters & Sorting</span>
                        <button
                            type="button"
                            onClick={handleReset}
                            className="flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-700"
                        >
                            <RotateCcw className="size-3" />
                            Reset All
                        </button>
                    </div>

                    {/* SORTING SECTION */}
                    {sortOptions.length > 0 && (
                        <div className="border-b border-gray-100 py-3 dark:border-neutral-700">
                            <span className="mb-2 block text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-neutral-400">Sort By</span>
                            <div className="flex gap-2">
                                <select
                                    value={localParams.sort_by}
                                    onChange={(e) => handleFilterChange('sort_by', e.target.value)}
                                    className="focus:border-primary focus:ring-primary flex-1 rounded-md border border-gray-300 bg-white px-2 py-1.5 text-xs focus:ring-1 focus:outline-none dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-200"
                                >
                                    <option value="">Default Sort</option>
                                    {sortOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>

                                <div className="flex overflow-hidden rounded-md border border-gray-300 bg-white dark:border-neutral-600 dark:bg-neutral-700">
                                    <button
                                        type="button"
                                        title="Sort Ascending (Incrementing)"
                                        onClick={() => handleFilterChange('sort_dir', 'asc')}
                                        className={`flex items-center justify-center px-2.5 py-1.5 transition-colors hover:bg-gray-50 dark:hover:bg-neutral-600 ${
                                            localParams.sort_dir === 'asc' ? 'bg-primary/10 text-primary font-bold' : 'text-gray-500 dark:text-neutral-400'
                                        }`}
                                    >
                                        <ArrowUp className="size-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        title="Sort Descending (Decrementing)"
                                        onClick={() => handleFilterChange('sort_dir', 'desc')}
                                        className={`flex items-center justify-center border-l border-gray-200 px-2.5 py-1.5 transition-colors hover:bg-gray-50 dark:border-neutral-600 dark:hover:bg-neutral-600 ${
                                            localParams.sort_dir === 'desc' ? 'bg-primary/10 text-primary font-bold' : 'text-gray-500 dark:text-neutral-400'
                                        }`}
                                    >
                                        <ArrowDown className="size-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* FILTERS SECTION */}
                    {filters.length > 0 && (
                        <div className="flex flex-col gap-3 py-3">
                            <span className="block text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-neutral-400">Filter Values</span>
                            {filters.map((f) => {
                                const isDisabled = f.disabled ? f.disabled(localParams) : false;

                                if (f.type === 'async-search') {
                                    const query = searchQueries[f.property] || '';
                                    const results = searchResults[f.property] || [];
                                    const loading = isLoadingSearch[f.property] || false;
                                    const selected = selectedLabels[f.property] || '';

                                    return (
                                        <div key={f.property} className="relative flex flex-col gap-1">
                                            <label className="text-xs font-medium text-gray-600 dark:text-neutral-300">{f.name}</label>
                                            <div className="relative flex items-center">
                                                <input
                                                    type="text"
                                                    disabled={isDisabled}
                                                    value={query}
                                                    onChange={(e) => setSearchQueries((prev) => ({ ...prev, [f.property]: e.target.value }))}
                                                    placeholder={f.placeholder || `Search ${f.name}...`}
                                                    className="focus:border-primary focus:ring-primary w-full rounded-md border border-gray-300 bg-white py-1.5 pr-7 pl-2 text-xs focus:ring-1 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-200 dark:disabled:bg-neutral-800 dark:disabled:text-neutral-500"
                                                />
                                                {query && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleClearAsyncSearch(f.property)}
                                                        className="absolute right-2 cursor-pointer text-gray-400 hover:text-gray-600"
                                                    >
                                                        <X className="size-3" />
                                                    </button>
                                                )}
                                            </div>

                                            {loading && (
                                                <div className="absolute top-full right-0 left-0 z-50 mt-1 rounded-md border border-gray-200 bg-white p-2 text-xs text-gray-500 shadow-lg dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-400">
                                                    Searching...
                                                </div>
                                            )}

                                            {!loading && results.length > 0 && (
                                                <div className="absolute top-full right-0 left-0 z-50 mt-1 max-h-40 overflow-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg dark:border-neutral-600 dark:bg-neutral-700">
                                                    {results.map((item: any) => {
                                                        const label =
                                                            item.first_name && item.last_name
                                                                ? `${item.first_name} ${item.last_name}`
                                                                : item.name || item.label || '';
                                                        const val = String(item.instructor_id || item.id || item.value);

                                                        return (
                                                            <button
                                                                key={val}
                                                                type="button"
                                                                className="flex w-full cursor-pointer flex-col px-3 py-1.5 text-left text-xs hover:bg-slate-100 dark:hover:bg-neutral-600"
                                                                onClick={() => handleSelectAsyncSuggestion(f.property, val, label)}
                                                            >
                                                                <span className="font-semibold text-gray-700 dark:text-neutral-200">{label}</span>
                                                                {item.email && <span className="text-[10px] text-gray-400 dark:text-neutral-500">{item.email}</span>}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            )}

                                            {!loading && query && query.length >= 4 && results.length === 0 && !selected && (
                                                <div className="absolute top-full right-0 left-0 z-50 mt-1 rounded-md border border-gray-200 bg-white p-2 text-xs text-gray-400 shadow-lg dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-500">
                                                    No results found.
                                                </div>
                                            )}
                                        </div>
                                    );
                                }

                                const opts = typeof f.options === 'function' ? f.options(localParams) : f.options || [];

                                return (
                                    <div key={f.property} className="flex flex-col gap-1">
                                        <label className="text-xs font-medium text-gray-600 dark:text-neutral-300">{f.name}</label>
                                        <select
                                            disabled={isDisabled}
                                            value={localParams[f.property] || ''}
                                            onChange={(e) => handleFilterChange(f.property, e.target.value)}
                                            className="focus:border-primary focus:ring-primary w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-xs focus:ring-1 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-200 dark:disabled:bg-neutral-800 dark:disabled:text-neutral-500"
                                        >
                                            <option value="">{f.placeholder || `All ${f.name}s`}</option>
                                            {opts.map((opt) => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* FOOTER ACTIONS */}
                    <div className="flex justify-end gap-2 border-t border-gray-100 pt-3 dark:border-neutral-700">
                        <Button type="button" variant="ghost" onClick={() => setIsOpen(false)} className="h-8 px-3 text-xs">
                            Cancel
                        </Button>
                        <Button type="button" onClick={handleApply} className="h-8 px-4 text-xs">
                            Apply Filters
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
