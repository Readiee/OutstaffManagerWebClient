import { ofetch } from 'ofetch';
import { API_config } from './config';
import { getToken } from './token';
import { useRouter } from 'vue-router';

const router = useRouter();

export const apiClient = ofetch.create({
    baseURL: API_config.baseURL,
    onRequest({ options }) {
        const token = getToken();
        const headers = new Headers(options.headers);
        
        if (token && !headers.has('Authorization')) {
            headers.set('Authorization', `Bearer ${token}`);
            options.headers = headers;
        }
    },
    // handle 401 error and redirect to login in case of unauthenticated request
    onResponseError({ response }) {
        if (response.status === 401) {
            router.push('/login');
        }
    }
});
