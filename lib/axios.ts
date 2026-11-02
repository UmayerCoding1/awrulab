import axios from "axios";

export interface ApiResponse<T = any> {
    data: T;
    statusCode: number;
    success: boolean;
    message: string;
}

const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
    timeout: 10000,
    withCredentials: true,
});

axiosInstance.interceptors.response.use(
    (response) => response.data,
    (error) => Promise.reject(error)
);

export default axiosInstance;