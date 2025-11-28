import { useSessionStore } from '@entities/session';

export default defineNuxtRouteMiddleware((to, from) => {
    const sessionStore = useSessionStore();
    
    if (!sessionStore.isAuthenticated) {
        return navigateTo('/login', { replace: true });
    }
});
