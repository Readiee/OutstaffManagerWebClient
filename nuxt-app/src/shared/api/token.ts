const TOKEN_KEY = 'auth_token';

// TODO: use refresh token and access token

export const getToken = (): string | null => {
    if (import.meta.client) {
        return localStorage.getItem(TOKEN_KEY);
    }
    return null;
}

export const setToken = (token: string) => {
    if (import.meta.client) {
        localStorage.setItem(TOKEN_KEY, token);
    }
}

export const removeToken = () => {
    if (import.meta.client) {
        localStorage.removeItem(TOKEN_KEY);
    }
}
