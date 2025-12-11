import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import type { User } from './types';
import { ROLES, type Role, setToken, removeToken, getToken } from '@shared'; 
import { loginUser, getUserInfo, type LoginCredentials } from '../api/auth';

export const useSessionStore = defineStore('session', () => {
    const router = useRouter();
    const user = ref<User | null>(null);

    const isAuthenticated = computed(() => !!user.value);

    const login = async (credentials: LoginCredentials) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            const mockToken = 'mock-jwt-token-12345';
            setToken(mockToken);
            user.value = {
                id: 1,
                email: 'mock-user@tris.com',
                name: 'Mock User',
                role: ROLES.MANAGER,
            };
            router.replace('/');
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    };

    const logout = () => {
        removeToken();
        user.value = null;
        router.replace('/login');
    };

    const initAuth = async () => {
        if (getToken()) {
            try {
                user.value = {
                    id: 1,
                    email: 'mock-user@tris.com',
                    name: 'Mock User',
                    role: ROLES.MANAGER,
                };
            } catch (error) {
                console.error('Session expired or invalid:', error);
                logout();
            }
        }
    };

    // TODO: Remove it later
    // Helper to switch roles for testing
    const switchRole = (newRole: Role) => {
        if (user.value) {
            user.value.role = newRole;
        }
    };

    return {
        user,
        isAuthenticated,
        login,
        logout,
        initAuth,
        switchRole
    };
});
