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

export type AccountInfoResponse = {
    type: string;
    username: string;
    // TODO: Add other fields when they are added to the API
    id?: number;
    name?: string;
    email?: string;
    avatar?: string;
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
