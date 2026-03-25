'use client';
import axios from 'axios';

import setDefaultHeaders from './setDefaultHeaders';
import { getLocal, setLocal } from './localStorage';
import { authBaseDomain } from '../lib/appSettings';

// Helper to dynamically dispatch logout to avoid circular dependency
const dispatchLogout = async (dispatch: any) => {
    if (!dispatch) return;
    try {
        const { logoutUser } = await import('../Redux/authSlice');
        dispatch(logoutUser());
    } catch (e) {
        console.error('Failed to import and dispatch logoutUser:', e);
    }
};

export const refreshSessionAndGetData = async (errorResponse: any, dispatch: any) => {
    const requestUrl = errorResponse.config.url;
    const requestData = errorResponse.config.data;
    const requestMethod = errorResponse.config.method;
    const refreshToken = getLocal('refreshToken');

    const failResponse = {
        isFailed: true,
        statusCode: null as number | null,
        data: null as any,
    };

    if (refreshToken) {
        let refreshTokenResponse: any = {};

        try {
            const { data } = await axios.get(`${authBaseDomain}/user/refresh`, {
                headers: {
                    refreshToken: `Bearer ${refreshToken}`,
                },
            });
            refreshTokenResponse = data;
        } catch (error) {
            // Logout User
            await dispatchLogout(dispatch);
            return failResponse;
        }

        if (!refreshTokenResponse.accessToken) {
            await dispatchLogout(dispatch);
            return failResponse;
        }

        setLocal('authorizationToken', refreshTokenResponse.accessToken);
        setDefaultHeaders('authorization', `Bearer ${refreshTokenResponse.accessToken}`);

        try {
            const res = await axios({
                method: requestMethod,
                url: requestUrl,
                ...(requestData && { data: requestData }),
            });
            return {
                isFailed: false,
                ...res,
            };
        } catch (error: any) {
            failResponse.statusCode = error.response?.status;
            failResponse.data = error.response?.data;
            return failResponse;
        }
    }

    // Logout User
    await dispatchLogout(dispatch);
    return failResponse;
};

