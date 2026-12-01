import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuPortal, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChevronRight, EllipsisIcon, ImagePlus, PaintBucket, Settings, Star, Trash2 } from 'lucide-react';
import Image from 'next/image';
import React, { useRef, useState } from 'react'


interface DetailsHeaderProps {
  projectName: string;
  projectId: string;
  thumbnail?: string;
}

const DetailsHeader = ({ projectName, projectId, thumbnail }: DetailsHeaderProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [openOptions, setOpenOptions] = useState(false);
  const [openBackground, setOpenBackground] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (file) {
      // onImageChange(file)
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
            {thumbnail ? (
              <img
                src={thumbnail}
                alt={projectName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-medium text-lg text-gray-600">
                {projectName.charAt(0).toUpperCase()}
              </span>
            )}

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <ImagePlus className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        <div className="">
          <h1 className="text-[13.5px] font-semibold">{projectName}</h1>
        </div>

        <DropdownMenu open={openOptions} onOpenChange={setOpenOptions}>
          <DropdownMenuTrigger render={
            <div className="mx-2 cursor-pointer hover:bg-gray-100 rounded-sm p-1">
              <EllipsisIcon size={16} strokeWidth={1.5} />
            </div>
          } />

          <DropdownMenuContent className="w-fit "   >
            <DropdownMenuItem
              className="flex items-center gap-4 font-medium px-3 h-10  cursor-pointer ">
              <Star className="w-4 h-4 mb-0.5" strokeWidth={2.3} />
              Add to favorites
            </DropdownMenuItem>

            <DropdownMenuSub  open={openBackground} onOpenChange={setOpenBackground}>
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
    </div>
  )
}

export default DetailsHeader