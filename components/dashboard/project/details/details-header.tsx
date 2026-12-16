import { PrimaryButton } from '@/components/primary-button';
import { UserIconSvg } from '@/components/svg';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuPortal, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { ChevronRight, Copy, Ellipsis, EllipsisIcon, ImagePlus, Loader2, PaintBucket, Settings, Star, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { uploadSingleImageInImageKit } from '@/utils/uploadImageKit';
import axiosInstance, { ApiResponse } from '@/lib/axios';


interface DetailsHeaderProps {
  projectName: string;
  projectId: string;
  thumbnail?: string;
  client: {
    id: string;
    name: string;
    email: string;
    avatar: string;
  }
  isPinProject?: boolean;
}

const DetailsHeader = ({ projectName, projectId, thumbnail, client, isPinProject }: DetailsHeaderProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(thumbnail || null);
  const [openOptions, setOpenOptions] = useState(false);
  const [openClientDetails, setOpenClientDetails] = useState(false);
  const [openBackground, setOpenBackground] = useState(false);
  const router = useRouter();
  const [isThumbnailUploading, setIsThumbnailUploading] = useState<boolean>(false);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setIsThumbnailUploading(true);

      const result = await uploadSingleImageInImageKit(e.target.files?.[0] as File)
      if (!result) {
        setIsThumbnailUploading(false)
        return;
      }
      console.log(result);
      //update project data : 
      const response: ApiResponse = await axiosInstance.put(`/project/${projectId}`, {
        thumbnail: result.url
      });


      if (response.success) {
        setThumbnailUrl(result.url as string);
        setIsThumbnailUploading(false);
      }
    } catch (error) {
      setIsThumbnailUploading(false);
      console.log(error);
    }
  }


  const handleProjectPin = async () => {
    try {
      if (!projectId) return;
      const response: ApiResponse = await axiosInstance.put(`/project/${projectId}/pin`, {
        isPinned: !isPinProject
      });

      if (response.success) {
        console.log(response);
      }
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div>
      <div className="flex items-center gap-1.5 p-3">
        <div className="relative w-8 h-8 group">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />

          <div
            onClick={() => inputRef.current?.click()}
            className="w-8 h-8 rounded-md overflow-hidden bg-gray-200 flex items-center justify-center cursor-pointer relative border border-gray-200"
          >
            {isThumbnailUploading ? (
              <div className="w-full h-full flex items-center justify-center">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
            ) : (
              <>
                {thumbnailUrl ? (
                  <img
                    src={thumbnailUrl}
                    alt={projectName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-medium text-lg text-gray-600">
                    {projectName.charAt(0).toUpperCase()}
                  </span>
                )}
              </>
            )}

          </div>
        </div>

        <div className="">
          <h1 className="text-[13.5px] font-semibold">{projectName}</h1>
        </div>
        <div
          onClick={() => setOpenClientDetails(true)}
          className="border w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 cursor-pointer"
        >
          <UserIconSvg />
        </div>
        <DropdownMenu open={openOptions} onOpenChange={setOpenOptions}>
          <DropdownMenuTrigger render={
            <div className="mx-2 cursor-pointer hover:bg-gray-100 rounded-sm p-1">
              <EllipsisIcon size={16} strokeWidth={1.5} />
            </div>
          } />

          <DropdownMenuContent className="w-fit "   >
            <DropdownMenuItem
              onClick={handleProjectPin}
              className="flex items-center gap-4 font-medium px-3 h-10  cursor-pointer ">
              <Star className="w-4 h-4 mb-0.5" strokeWidth={2.3} />
              Add to favorites
            </DropdownMenuItem>

            <DropdownMenuSub open={openBackground} onOpenChange={setOpenBackground}>
              <DropdownMenuSubTrigger>
                <DropdownMenuItem closeOnClick={false} className="flex items-center gap-4 font-medium  cursor-pointer">
                  <PaintBucket className="w-4 h-4 mb-0.5" strokeWidth={2.3} />
                  Set space background
                </DropdownMenuItem>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Email</DropdownMenuItem>
                  <DropdownMenuItem>Message</DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>More options</DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>Calendly</DropdownMenuItem>
                        <DropdownMenuItem>Slack</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Webhook</DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>

            <DropdownMenuItem className="flex items-center gap-4 font-medium px-3 h-10 mb-2 mt-1 cursor-pointer">
              <Settings className="w-4 h-4 mb-0.5" strokeWidth={2.3} />
              Project settings
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem className="group flex items-center gap-4 font-medium px-3 h-10 cursor-pointer  hover:bg-red-50  focus:bg-red-50 data-highlighted:bg-red-50  transition-colors">
              <Trash2
                className="w-4 h-4 mb-0.5 text-current transition-colors"
                strokeWidth={2.3}
              />
              Delete project
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>



      </div>

      <AnimatePresence>
        {openClientDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpenClientDetails(false)}
            className="fixed inset-0 z-50 flex justify-center bg-black/15 backdrop-blur-[2px] w-full h-screen"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg max-w-150 h-90 mt-10 w-full mx-4"
            >
              <Image
                src="/assets/bg/project-client-details.png"
                alt="Client Details"
                width={500}
                height={250}
                className=" rounded-t-lg"
              />
              <div className="rounded-xl  p-2">
                <div className="flex items-center gap-4">
                  <Avatar className="size-16">
                    <AvatarImage src={client?.avatar} />
                    <AvatarFallback>
                      {client?.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <h3>{client.name}</h3>
                    <p>{client.email}</p>
                  </div>

                  <Button variant="ghost" size="icon" className="cursor-pointer">
                    <Ellipsis />
                  </Button>
                  <Button variant="ghost" size="icon" className="cursor-pointer">
                    <Copy />
                  </Button>
                </div>

                <Separator className="my-4" />
              </div>
              <div className="flex items-center justify-end px-3">
                <PrimaryButton onClick={() => {
                  router.push(`/dashboard/leads/${client.id}`);
                }} className="min-h-10 h-10 rounded-md" childBtnStyleClass='rounded-md'>
                  Client Details
                </PrimaryButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

  )
}

export default DetailsHeader