import axiosInstance, { ApiResponse } from "@/lib/axios";
import { upload } from "@imagekit/next";
interface ImageKitAuth {
    token: string;
    expire: number;
    signature: string;
    publicKey: string;
}

export const uploadSingleImageInImageKit = async (file: File) => {
    if (!file) return
    const imagekitAuthResponse: ApiResponse = await axiosInstance.get('/imagekit/auth');

    if (!imagekitAuthResponse.success) {
        throw new Error("ImageKit authentication failed");
    }

    const auth: ImageKitAuth = imagekitAuthResponse.data;

    const result = await upload({
        file: file,
        fileName: file.name,
        token: auth.token,
        expire: auth.expire,
        signature: auth.signature,
        publicKey: auth.publicKey,
        folder: "/uploads",
    });

    if (!result) {
        return null;
    }

    return result;
}