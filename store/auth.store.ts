import { create } from 'zustand';

export enum Role {
    Admin = "Admin",
    Client = 'Client'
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

}));


