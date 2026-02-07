import { apiClient } from './api';

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    email: string;
    password: string;
    role: 'ALUMNI' | 'EMPLOYER';
    fullName: string;
    batchYear?: string;
    department?: string;
    companyName?: string;
}

export const authService = {
    async login(credentials: LoginCredentials) {
        const response = await apiClient.post('/auth/login', credentials);
        return response.data;
    },

    async register(data: RegisterData) {
        const response = await apiClient.post('/auth/register', data);
        return response.data;
    },

    async refreshToken(refreshToken: string) {
        const response = await apiClient.post('/auth/refresh-token', { refreshToken });
        return response.data;
    },

    logout() {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
    },
};
