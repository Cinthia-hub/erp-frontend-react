import { api } from '@/lib/http';
import {create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
    accessToken: string | null;
    refreshToken: string | null;
    setSession: (accessToken: string, refreshToken: string) => void;
    clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            accessToken: null,
            refreshToken: null,
            setSession: (accessToken, refreshToken) => set({ accessToken, refreshToken }),
            clearSession: () => set({ accessToken: null, refreshToken: null })
        }),
        {
            name: 'erp-auth'
        }
    )
);

api.interceptors.request.use((config) => {
    const token  = useAuthStore.getState().accessToken;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});