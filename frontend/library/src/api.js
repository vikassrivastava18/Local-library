import { backendUrl } from "./config";

export async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${backendUrl}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && {
                'Authorization': `token ${token}`
            }),
            ...options.headers,
        },
    });

    let data = null;

    // Some requests may return an empty response
    const contentType = response.headers.get('content-type');
    if (contentType?.includes('application/json')) {
        data = await response.json();
    }
    if (!response.ok) {
        if (response.status === 401) {
            window.location.href = '/auth';
        }
        throw new Error(data?.error || `Request failed with status ${response.status}`);
    }
    console.log("Data: ", data);
    
    return data;
}