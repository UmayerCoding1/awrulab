import 'server-only';
import axios from 'axios';
import { cookies } from 'next/headers';

const axiosServerInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
    },
});

axiosServerInstance.interceptors.request.use(async (config) => {
    const cookieStore = await cookies();
    const token = cookieStore.get('accessToken')?.value;

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default axiosServerInstance;
