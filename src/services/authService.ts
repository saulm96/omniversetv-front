import request from "./apiClient";
import type { UserAttributes } from "../types/user";

interface LoginResponse{
    message: string;
    user: UserAttributes;
}

interface LogoutResponse{
    message: string;
}

interface RegisterData{
    username: string;
    email: string;
    password: string;
    preferred_language: string;
}

export const login = (email: string, password: string): Promise<LoginResponse> =>{
    return request<LoginResponse>('/auth/login', 'POST', {email, password});
}

export const register = (data: RegisterData): Promise<void> =>{
    return request<void>('/auth/register', 'POST', data);
}

export const verifyEmail = (token: string) : Promise<void> =>{
    return request<void>('/auth/verify-email', 'POST', {token});
}

export const logout = (): Promise<LogoutResponse> =>{
    return request<LogoutResponse>('/auth/logout', 'POST');
}

export const getMyProfile = (): Promise<UserAttributes> =>{
    return request<UserAttributes>('/auth/me', 'GET');
}

export const refreshToken = (): Promise<void> =>{
    return request<void>('/auth/refresh-token', 'POST');
}