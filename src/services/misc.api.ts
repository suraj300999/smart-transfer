import { getCurrentUrl } from '@/lib/config';

export async function fetchWithAuth(url: string, token: string, options: RequestInit = {}) {
    const headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
    };
    const response = await fetch(url, { ...options, headers });
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
}

export async function getOrganisationDetails(orgId: string, token: string) {
    return fetchWithAuth(`${getCurrentUrl()}/organisation/${orgId}`, token);
}

export async function getUserProfile(userId: string, token: string) {
    return fetchWithAuth(`${getCurrentUrl()}/userProfile/${userId}`, token);
}
