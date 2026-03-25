'use client';

import { useEffect } from 'react';
import axios from 'axios';
import { useAppDispatch } from './hooks';
import { loginUserSuccess, loginUser, initializeAuth, loginUserError } from './authSlice';
import { getLocal } from '../Utils/localStorage';
import { authBaseDomain, authServerClientId } from '../lib/appSettings';
import setDefaultHeaders from '../Utils/setDefaultHeaders';

// Import setupInterceptors from the utility file
import { setupInterceptors } from '../Utils/interceptors';

/**
 * AuthInitializer — runs once on app mount.
 * If a token exists in localStorage, it sets axios default headers
 * and fetches /user/me to hydrate Redux with the user data.
 */
export default function AuthInitializer() {
    const dispatch = useAppDispatch();

    useEffect(() => {
        // Initialize Axios interceptors with dispatch
        const cleanup = setupInterceptors(dispatch);

        const token = getLocal('authorizationToken');

        if (token) {
            // Set default auth header for all future axios calls
            setDefaultHeaders('authorization', `Bearer ${token}`);

            // Fetch user details and push to Redux
            const fetchUser = async () => {
                dispatch(loginUser()); // Set isLoading to true while fetching profile
                try {
                    const response = await axios.get(`https://tyi-test.theyogainstitute.org/auth-api/v2/user/me`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            'x-clientId': authServerClientId,
                        },
                    });
                    if (response?.data?.data) {
                        dispatch(loginUserSuccess(response.data.data));
                        if (typeof window !== 'undefined') {
                            localStorage.setItem('userAppId', response.data.data._id || '');
                        }
                    } else {
                        dispatch(initializeAuth());
                    }
                } catch (err) {
                    console.error('AuthInitializer: failed to fetch user', err);
                    dispatch(loginUserError(err));
                }
            };
            fetchUser();
        } else {
            // No token, mark auth as initialized
            dispatch(initializeAuth());
        }

        return () => {
            if (cleanup) cleanup();
        };
    }, [dispatch]);

    return null; // This component renders nothing — just runs the effect
}

