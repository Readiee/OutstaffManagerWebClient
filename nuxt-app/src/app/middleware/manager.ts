import { useSessionStore } from '@entities/session';
import { ROLES } from '@shared';

export default defineNuxtRouteMiddleware(async (to, from) => {
    if (import.meta.server) return;

    const sessionStore = useSessionStore();
    
    if (!sessionStore.isAuthenticated) {
        await sessionStore.initAuth();
    }
    
    if (!sessionStore.isAuthenticated) {
        return navigateTo('/login', { replace: true });
    }

    if (sessionStore.user?.role !== ROLES.MANAGER) {
        return navigateTo('/', { replace: true });
    }
});
