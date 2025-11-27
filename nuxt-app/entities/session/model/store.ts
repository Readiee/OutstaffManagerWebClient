import { defineStore } from 'pinia';
import type { User, Role } from './types';
import { ref, computed } from 'vue';


export const useSessionStore = defineStore('session', () => {
    const router = useRouter();
    const user = ref<User | null>({
        id: 1,
        name: 'Алексей Пупынин',
        role: 'Менеджер',
        email: 'alexey@example.com',
        avatar: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png'
    });

    const isAuthenticated = computed(() => !!user.value);

    const login = (mockUser: User) => {
        user.value = mockUser;
    };

    const logout = () => {
        user.value = null;
        router.replace('/login');
    };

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
