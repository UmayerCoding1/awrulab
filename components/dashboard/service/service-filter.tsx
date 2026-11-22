import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { ChevronDown, ChevronUp, Eye, MoreHorizontal, Pencil, Search, Trash2 } from 'lucide-react'
import React, { useEffect, useState } from 'react';



const ServiceCategoris = [
  { label: "All Categories", value: "all" },
  { label: "Web Development", value: "web development" },
  { label: "Ai Agent", value: "ai agent" },
  { label: "Automation", value: "automation" },
  { label: "Template", value: "template" },
];

const ServiceStatus = [
  { label: "All Status", value: "all" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export const ServiceFilter = () => {
  const [openAllCategory, setOpenAllCategory] = useState(false);
  const [openAllStatus, setOpenAllStatus] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchValue]);

  useEffect(() => {
    console.log("Search:", debouncedSearch);
    // API call or filter data here
  }, [debouncedSearch]);

  return (
    <div className='flex items-center justify-between py-5 px-3 border-t border-b my-1'>
      <div className=' w-80 flex items-center border rounded-lg pl-4'>
        <Search size={13} className='text-gray-400' />
        <Input
          type='search'
          className='w-80 border-none shadow-none focus-visible:ring-0'
          placeholder='Search service...'
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}

        />
      </div>


      <div className='flex items-center gap-2'>
        <div>
          <DropdownMenu onOpenChange={(open) => setOpenAllCategory(open)}>
            <DropdownMenuTrigger className={'w-40'}>
              <Button variant="outline" className="h-8 cursor-pointer w-40">
                <span>{selectedCategory === "all" ? "All Categories" : selectedCategory}</span>
                {openAllCategory ? <ChevronUp /> : <ChevronDown />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40">
              {ServiceCategoris.map((category) => (
                <DropdownMenuItem key={category.value} onClick={() => setSelectedCategory(category.value)}>
                  <span>{category.label}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div>
          <DropdownMenu onOpenChange={(open) => setOpenAllStatus(open)}>
            <DropdownMenuTrigger className={'w-40'}>
              <Button variant="outline" className="h-8 cursor-pointer w-40">
                <span>{selectedStatus === "all" ? "All Status" : selectedStatus}</span>
                {openAllStatus ? <ChevronUp /> : <ChevronDown />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40">
              {ServiceStatus.map((status) => (
                <DropdownMenuItem key={status.value} onClick={() => setSelectedStatus(status.value)}>
                  <span>{status.label}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

      </div>
    </div>
  )
}

