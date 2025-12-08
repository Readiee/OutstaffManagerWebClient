import { defineStore } from 'pinia';
import type { User } from './types';
import { type Role, ROLES } from '@shared'; 
import { ref, computed } from 'vue';
import { loginUser, type LoginCredentials } from '../api/auth';


export const useSessionStore = defineStore('session', () => {
    const router = useRouter();
    const user = ref<User | null>({
        id: 1,
        name: 'Алексей Пупынин',
        role: ROLES.MANAGER,
        email: 'alexey@example.com',
        avatar: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png'
    });

    const isAuthenticated = computed(() => !!user.value);

    const login = async (credentials: LoginCredentials) => {
        const response = await loginUser(credentials);
        user.value = response.user;
        // TODO: Store token when real API is implemented
        // localStorage.setItem('token', response.token);
        router.replace('/');
    };

    const logout = () => {
        user.value = null;
        router.replace('/login');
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
        switchRole
    };
});
