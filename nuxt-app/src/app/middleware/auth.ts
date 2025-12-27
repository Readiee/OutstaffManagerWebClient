import { useSessionStore } from '@entities/session';

export default defineNuxtRouteMiddleware(async (to, from) => {
    if (import.meta.server) return;

    const sessionStore = useSessionStore();
    
    if (!sessionStore.isAuthenticated) {
        await sessionStore.initAuth();
    }
    
    if (!sessionStore.isAuthenticated) {
        return navigateTo('/login', { replace: true });
    }
});
