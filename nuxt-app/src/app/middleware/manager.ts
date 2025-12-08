import { useSessionStore } from '@entities/session';
import { ROLES } from '@shared';

export default defineNuxtRouteMiddleware((to, from) => {
    const sessionStore = useSessionStore();
    
    if (!sessionStore.isAuthenticated) {
        return navigateTo('/login', { replace: true });
    }

    if (sessionStore.user?.role !== ROLES.MANAGER) {
        return navigateTo('/', { replace: true });
    }
});
