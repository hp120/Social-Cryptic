import {
    LOGIN_SUCCESS, LOGOUT_SUCCESS, SET_USER_SUCCESS
} from '../constants/userActionTypes';

export function userLogout() {
    return {
        type: LOGOUT_SUCCESS
    }
}
export function updateUser(user) {
    return {
        type: SET_USER_SUCCESS,
        user
    }
}
export function userLoginSuccess(user) {
    return {
        type: LOGIN_SUCCESS,
        user
    }
}