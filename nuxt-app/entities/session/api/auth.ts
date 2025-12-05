import type { User } from '../model/types';

export interface LoginCredentials {
    username: string;
    password: string;
}

export interface LoginResponse {
    user: User;
    token?: string;
}

// TODO: Replace with real API call to backend
export async function loginUser(credentials: LoginCredentials): Promise<LoginResponse> {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!credentials.username || !credentials.password) {
        throw new Error('Username and password are required');
    }

    return {
        user: {
            id: 1,
            name: 'Алексей Пупынин',
            role: 'Менеджер',
            email: 'alexey@example.com',
            avatar: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png'
        }
    };
}
