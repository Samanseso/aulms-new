/**
 * Generic API client for LMS endpoints
 * Handles JSON parsing and error handling
 */
export async function lmsApi<T = any>(
    endpoint: string,
    options: RequestInit = {},
): Promise<T> {
    const response = await fetch(endpoint, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...options.headers,
        },
        ...options,
    });

    if (!response.ok) {
        const errorData = await response.text();
        throw new Error(
            errorData || `API request failed with status ${response.status}`,
        );
    }

    const text = await response.text();
    
    if (!text) {
        throw new Error('Empty response from server');
    }

    try {
        return JSON.parse(text) as T;
    } catch (error) {
        throw new Error(
            `Failed to parse API response: ${error instanceof Error ? error.message : 'Unknown error'}`,
        );
    }
}
