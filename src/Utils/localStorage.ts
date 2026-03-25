import setDefaultHeaders from './setDefaultHeaders';

export const setLocal = (key: string, value: string) => {
    if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, value);
    }
};

export const getLocal = (key: string): string | null => {
    if (typeof window !== 'undefined') {
        return window.localStorage.getItem(key);
    }
    return null;
};

export const clearLocal = () => {
    if (typeof window !== 'undefined') {
        window.localStorage.clear();
    }
};

export const isAuthorized = (): boolean => {
    const authorizationToken = getLocal('authorizationToken');
    if (authorizationToken) {
        setDefaultHeaders('authorization', `Bearer ${authorizationToken}`);
        return true;
    }
    return false;
};
