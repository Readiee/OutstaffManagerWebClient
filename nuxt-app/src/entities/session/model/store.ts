import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import type { User } from './types';
import { type Role, setToken, removeToken, getToken } from '@shared'; 
import { loginUser, getUserInfo, type LoginCredentials } from '../api/auth';

export const useSessionStore = defineStore('session', () => {
    const router = useRouter();
    const user = ref<User | null>(null);

    const isAuthenticated = computed(() => !!user.value);

    const login = async (credentials: LoginCredentials) => {
        try {
            const response = await loginUser(credentials);
            if (response.token) {
                setToken(response.token);
                user.value = await getUserInfo();
                router.replace('/');
            }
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
        if (user.value) return;
        if (getToken()) {
            try {
                user.value = await getUserInfo();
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
