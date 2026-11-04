import { create } from 'zustand';

export enum Role {
    Admin = "ADMIN",
    Client = 'CLIENT'
}

export interface IUser {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: Role;
    avatarUrl: string;
    lastLoginAt: string;
    loginAttempt: string;
    country: string;
    isVerified: string;
    createdAt: string;
    updatedAt: string;
}


export interface AuthState {
    user: IUser | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    setUser: (user: IUser) => void;
    clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    accessToken: null,
    isAuthenticated: false,
    setUser: (user: IUser) =>
        set({
            user,
            isAuthenticated: true,
        }),
    clearAuth: () =>
        set({
            user: null,
            accessToken: null,
            isAuthenticated: false,
        }),

}));


