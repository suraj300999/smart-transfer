// src/lib/api.ts

async function fetchWithAuth(url: string, token: string, options: RequestInit = {}) {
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

export async function login(username: string, password: string): Promise<{ token: string }> {
    const response = await fetch('https://tech.virtueanalytics.com/v-api/virtueAuth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Invalid credentials' }));
        throw new Error(errorData.message || 'Failed to login');
    }
    
    // The API returns the token directly in the response body, not as JSON
    const token = await response.text();
    return { token };
}

export async function getTokenStatus(token: string) {
    return fetchWithAuth('https://tech.virtueanalytics.com/v-api/virtueAuth/tokenStatus', token);
}

export async function getOrganisationDetails(orgId: string, token: string) {
    return fetchWithAuth(`https://tech.virtueanalytics.com/v-api/organisation/${orgId}`, token);
}

export async function getUserProfile(userId: string, token: string) {
    return fetchWithAuth(`https://tech.virtueanalytics.com/v-api/userProfile/${userId}`, token);
}
