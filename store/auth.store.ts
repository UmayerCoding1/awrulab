import { create } from 'zustand';

export enum Role {

}

export interface IUser {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: string;
    avatarUrl: string;
    lastLoginAt: string;
    loginAttempt: string;
    country: string;
    isVerified: string;
    createdAt: string;
    updatedAt: string;
} 