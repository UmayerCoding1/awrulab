import axiosInstance, { ApiResponse } from "@/lib/axios"


const login = async (email: string) => {
    try {
        const res: ApiResponse = await axiosInstance.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/megic-link`, { email });
        if (res.success) {
            return res.data
        }
    } catch (error) {
        console.log(error)
    }

}

const logout = () => { }

const getUserdata = () => { }


export const authApis = {
    login,
    logout,
    getUserdata
}