'use client';

import { PrimaryButton } from '@/components/primary-button';
import { Input } from '@/components/ui/input';
import axiosInstance, { ApiResponse } from '@/lib/axios';
import { Camera, ImagePlus, Link } from 'lucide-react'
import React, { useEffect, useState } from 'react';
import { upload } from '@imagekit/next';
import { LeadFormInput } from './add-leads';
interface ImageKitAuth {
    token: string;
    expire: number;
    signature: string;
    publicKey: string;
}

interface AvatarUploadProps {
    handleChange: (field: keyof LeadFormInput, value: any) => void;
    avatarUrl?: string;
}

export const AvatarUpload = ({ handleChange, avatarUrl }: AvatarUploadProps) => {
    const [isLinkAvatar, setisLinkAvatar] = useState(false);
    const [linkAvatarLink, setLinkAvatarLink] = useState<string | undefined>(avatarUrl);
    const [file, setFile] = useState<File>();
    const [preview, setPreview] = useState<string | undefined>(avatarUrl);
    const [loading, setLoading] = useState(false);



    const handleFiles = async (selectedFile: File | null) => {
        if (!selectedFile) return;

        if (!selectedFile.type.startsWith("image/")) {
            alert("Please select an image.");
            return;
        }

        const imagekitAuthResponse: ApiResponse = await axiosInstance.get('/imagekit/auth');

        if (!imagekitAuthResponse.success) {
            throw new Error("ImageKit authentication failed");
        }


        const auth: ImageKitAuth = imagekitAuthResponse.data;

        const result = await upload({
            file: selectedFile,
            fileName: selectedFile.name,
            token: auth.token,
            expire: auth.expire,
            signature: auth.signature,
            publicKey: auth.publicKey,
            folder: "/uploads",
        });

        if (!result) {
            return;
        }


        handleChange('avatar', result && result?.url || "");
        setFile(selectedFile);
        setPreview(result && result?.url || "");
    };
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const handleUpload = async () => {
        if (isLinkAvatar) {
            console.log(linkAvatarLink);
            if (!linkAvatarLink || linkAvatarLink.trim() === '') return;
            setPreview(linkAvatarLink);
        }

        if (!file) return;

        try {
            setLoading(true);


            const formData = new FormData();
            formData.append("avatar", file);

            const response = await axiosInstance.post(
                "/user/avatar",
                formData
            );

            console.log(response.data);

            alert("Avatar uploaded successfully!");

        } catch (error) {
            console.error(error);
            alert("Avatar upload failed!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='relative w-full  h-52 flex flex-col items-center justify-center gap-2 border-b '>
            {isLinkAvatar ? <Camera onClick={() => setisLinkAvatar(false)} className='size-4  absolute top-0 right-2 cursor-pointer' />
                : <Link onClick={() => setisLinkAvatar(true)} className='size-4  absolute top-0 right-2 cursor-pointer ' />
            }
            {isLinkAvatar ? <div className='w-full px-4 space-y-2'>
                <Input type='url' className='w-full' value={linkAvatarLink} onChange={(e) => setLinkAvatarLink(e.target.value)} />
                <div className='flex justify-end'>
                    <PrimaryButton
                        type='button'
                        className='h-10 min-h-10 rounded-md'
                        childBtnStyleClass='rounded-md'
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleUpload()
                        }}
                    >
                        Upload
                    </PrimaryButton>
                </div>
            </div>
                : <div>
                    <label
                        htmlFor="image-upload"
                        className="border flex items-center justify-center cursor-pointer rounded-full group"
                    >
                        <div className=" space-y-2 flex items-center justify-center h-36  w-36">
                            <div className='flex items-center justify-center'>

                                {preview ? <img src={preview} alt="Avatar preview" className='w-36 h-36 rounded-full' />
                                    : <Camera className="mb-3 h-8 w-8 text-neutral-500  group-hover:text-neutral-700 transition-all duration-300" />}

                                <input
                                    id="image-upload"
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    className="hidden"
                                    onChange={(e) =>
                                        handleFiles(e.target.files?.[0] ?? null)
                                    }
                                />
                            </div>
                        </div>

                    </label>


                    <div className='text-center tracking-tight '>
                        <p className="text-lg font-semibold text-gray-700">
                            Add Avatar
                        </p>

                        <p className="text-xs text-gray-500">
                            PNG, JPG, JPEG, WEBP
                        </p>
                    </div>
                </div>
            }
        </div>
    )
}
