import * as types from '../constants/userActionTypes';

const initialState = {
    user: null,
    isLoggedIn: false,
    isLoginSuccess: false,
    isSignupDone: false,
    isForgotPassword: false,

    loginError: undefined,
    signupError: undefined,
    forgotPasswordError: undefined,
};
export default function user(state = initialState, action = {}) {
    switch (action.type) {
        case types.LOGIN_SUCCESS:
            return {
                ...state,
                isLoggedIn: true,
                isLoginSuccess: true,
                loginError: undefined,
                user: action.user
            };
        case types.LOGOUT_SUCCESS:
            return {
                ...state,
                isLoggedIn: false,
                isLoginSuccess: false,
                loginError: undefined,
                user: null,
            };
        case types.SET_USER_SUCCESS:
            return {
                ...state,
                user: action.user,
            };
        default:
            return state;
    }
}