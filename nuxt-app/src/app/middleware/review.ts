
import { defineNuxtRouteMiddleware } from '#app';
import { getToken, setToken } from '@shared/api/token';

export default defineNuxtRouteMiddleware((to) => {
    const token = Array.isArray(to.params.token) ? to.params.token[0] : to.params.token;
    
    if (getToken()) {
        // return navigateTo('/');
    } else if (token) {
        // setToken(token);
    }
});
