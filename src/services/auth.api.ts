import { getCurrentUrl } from '@/lib/config';
import { fetchWithAuth } from './misc.api';

export async function login(username: string, password: string): Promise<{ token: string }> {
    const response = await fetch(`${getCurrentUrl()}/virtueAuth/login`, {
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
    
    const token = await response.text();
    return { token };
}

export async function getTokenStatus(token: string) {
    return fetchWithAuth(`${getCurrentUrl()}/virtueAuth/tokenStatus`, token);
}
