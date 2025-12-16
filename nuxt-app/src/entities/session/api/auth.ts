import { apiClient } from '@shared';
import type { User } from '../model/types';
import { type Role, ROLES } from '@shared';


export type LoginCredentials = {
    username: string;
    password: string;
}

export type LoginResponse = {
    token: string;
}

export type RegisterRequest = {
    username: string;
    password: string;
    name: string;
    type: 'manager' | 'employee' | 'client';
    avatar?: string;
}

export type AccountInfoResponse = {
    type: string;
    username: string;
    id: number;
    name: string;
    avatar?: string;
    // email is not yet supported
    email?: string;
}

export async function loginUser(credentials: LoginCredentials): Promise<LoginResponse> {
    return apiClient<LoginResponse>('/account/login', {
        method: 'POST',
        body: {
            username: credentials.username,
            password: credentials.password
        }
    });
}

/**
 * Register a new user
 * POST /account/register
 */
export async function registerUser(data: RegisterRequest): Promise<void> {
    await apiClient('/account/register', {
        method: 'POST',
        body: {
            username: data.username,
            password: data.password,
            name: data.name,
            type: data.type,
            avatar: data.avatar
        }
    });
}




function mapRole(backendType: string): Role {
    switch (backendType.toLowerCase()) {
        case 'manager': return ROLES.MANAGER;
        case 'employee': return ROLES.EMPLOYEE;
        case 'client': return ROLES.COMPANY;
        case 'company': return ROLES.COMPANY;
        default: return ROLES.EMPLOYEE;
    }
}

export async function getUserInfo(): Promise<User> {
    const response = await apiClient<AccountInfoResponse>('/account/info', {
        method: 'GET'
    });

    return {
        id: response.id || 0,
        name: response.name || response.username,
        role: mapRole(response.type),
        email: response.email || '',
        avatar: response.avatar,
    };
}

