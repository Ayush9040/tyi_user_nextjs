'use client';
import axios from 'axios';
import Cookies from 'js-cookie';

import { refreshSessionAndGetData } from './refreshToken';
import { authServerClientId } from '../lib/appSettings';

/**
 * Setup Axios interceptors.
 * This should be called once, e.g., in AuthInitializer or a high-level provider.
 */
export const setupInterceptors = (dispatch: any) => {
    console.log('✅ Setting up Axios Interceptors');

    // Request interceptor — attach x-clientId header
    const requestInterceptor = axios.interceptors.request.use(
        (config) => {
            config.headers['x-clientId'] = authServerClientId;
            return config;
        },
        (err) => {
            return Promise.reject(err);
        }
    );

    // Response interceptor — handle token expiry and 401
    const responseInterceptor = axios.interceptors.response.use(
        (config) => {
            return config;
        },
        async (error) => {
            const errorResponse: any = {
                error: true,
                result: 'ERROR',
                status: null,
                data: null,
                headers: null,
                message: error.message,
                isCancel: false,
            };

            if (error.response) {
                errorResponse.error = true;
                errorResponse.status = error.response.status;
                errorResponse.data = error.response.data;
                errorResponse.headers = error.response.headers;

                if (
                    errorResponse.status === 403 &&
                    errorResponse?.data?.error === '1001 TokenExpired'
                ) {
                    const res: any = await refreshSessionAndGetData(error.response, dispatch);

                    if (!res.isFailed) {
                        const { isFailed, ...rest } = res;
                        return rest;
                    }
                    errorResponse.status = res.statusCode;
                    errorResponse.data = res.data;
                } else if (errorResponse.status === 401) {
                    if (typeof window !== 'undefined') {
                        localStorage.clear();

                        // Clear cookies on 401 unauthorized error
                        const domain = window.location.hostname.includes('theyogainstitute.org')
                            ? '.theyogainstitute.org'
                            : window.location.hostname;

                        try {
                            Cookies.remove('authorizationToken', { path: '/', domain });
                            Cookies.remove('refreshToken', { path: '/', domain });
                            console.log('✅ Cookies cleared successfully for domain:', domain);
                        } catch (err) {
                            console.warn('⚠️ Cookie removal failed, retrying without domain', err);
                            Cookies.remove('authorizationToken', { path: '/' });
                            Cookies.remove('refreshToken', { path: '/' });
                        }

                        // Force logout in Redux if dispatch is provided
                        try {
                            const { logoutUser } = await import('../Redux/authSlice');
                            dispatch(logoutUser());
                        } catch (e) {
                            console.error('Failed to dispatch logoutUser', e);
                        }
                    }
                }
            } else if (axios.isCancel(error)) {
                errorResponse.error = false;
                errorResponse.result = 'CANCELED';
                errorResponse.isCancel = true;
            }

            console.error('Axios Error:', errorResponse);
            return Promise.reject(errorResponse);
        }
    );

    // Return cleanup function if needed
    return () => {
        axios.interceptors.request.eject(requestInterceptor);
        axios.interceptors.response.eject(responseInterceptor);
    };
};

