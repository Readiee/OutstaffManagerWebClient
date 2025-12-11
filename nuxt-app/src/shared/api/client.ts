import { ofetch } from 'ofetch';
import { API_config } from './config';
import { getToken } from './token';

export const apiClient = ofetch.create({
    baseURL: API_config.baseURL,
    onRequest({ options }) {
        const token = getToken();
        if (token) {
            const headers = new Headers(options.headers);
            headers.set('Authorization', `Bearer ${token}`);
            options.headers = headers;
        }
    },
    onResponseError({ response }) {
        if (response.status === 401) {
            // TODO: Handle unauthorized - redirect to login
            // For now, we might want to let the caller handle it or dispatch an event
            console.warn('Unauthorized access, session might be expired');
        }
    }
});
