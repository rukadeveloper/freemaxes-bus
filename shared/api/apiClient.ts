export async function apiClient<T>(endPoint: string, options?: RequestInit): Promise<T> {
    
    const response = await fetch(endPoint, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options?.headers,
        },
    });
    const data = await response.json();
    return data as T;
}