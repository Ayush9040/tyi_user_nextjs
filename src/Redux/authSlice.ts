import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthState {
    token: string;
    error: { isError: boolean | string };
    isLoading: boolean;
    user: any;
    isLoggedIn: boolean;
    isInitialized: boolean;
}

const noError = { isError: false };

const initialState: AuthState = {
    token: '',
    error: noError,
    isLoading: false,
    user: {},
    isLoggedIn: false,
    isInitialized: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        initializeAuth(state) {
            state.isInitialized = true;
        },
        loginUser(state) {
            state.isLoading = true;
            state.user = {};
            state.token = '';
            state.isLoggedIn = false;
            state.error = noError;
        },
        loginUserSuccess(state, action: PayloadAction<any>) {
            state.isLoading = false;
            state.user = action.payload;
            state.token = '';
            state.isLoggedIn = true;
            state.isInitialized = true;
            state.error = noError;
        },
        loginUserError(state, action: PayloadAction<any>) {
            state.error = { isError: action.payload };
            state.isLoading = false;
            state.isInitialized = true;
        },
        logoutUser(state) {
            state.isLoading = false;
            state.user = {};
            state.token = '';
            state.isLoggedIn = false;
            state.isInitialized = true;
            state.error = noError;
        },
        signUpError(state) {
            state.error = { isError: true };
        },
    },
});

export const {
    initializeAuth,
    loginUser,
    loginUserSuccess,
    loginUserError,
    logoutUser,
    signUpError,
} = authSlice.actions;


export default authSlice.reducer;
