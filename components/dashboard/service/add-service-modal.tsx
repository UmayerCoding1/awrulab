
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import useService, { useServiceCategory } from '@/hooks/useService';
import { ChevronDown } from 'lucide-react';
import React from 'react';
import axiosInstance, { ApiResponse } from '@/lib/axios';
import { useToast } from '@/provider/toster-provider';

interface Category {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
}

interface ServicePayload {
    categoryId: string;
    name: string;
    icon: string;
    description: string;
    price: string;
}

interface AddServiceModalProps {
    openAddServiceModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const AddServiceModal = ({ openAddServiceModal }: AddServiceModalProps) => {
    const { ServiceCategoryData } = useServiceCategory();
    const {refetch} = useService();

    const [selectedCategory, setSelectedCategory] =
        React.useState<Category | null>(null);

    const [formData, setFormData] = React.useState({
        name: '',
        icon: '',
        description: '',
        price: '',
    });
    const { showToast } = useToast();


    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        try {
            e.preventDefault();

            if (!selectedCategory) {
                console.error('Please select a category');
                return;
            }

            const payload: ServicePayload = {
                categoryId: selectedCategory.id,
                name: formData.name,
                icon: formData.icon,
                description: formData.description,
                price: String(formData.price),
            };

            const response: ApiResponse = await axiosInstance.post('/service/create', payload);
            if (response.success) {
                showToast({
                    title: "Service added successfully",
                    subTitle: "Service has been added successfully",
                    variant: "success",
                    duration: 3000,
                });
                refetch();
                openAddServiceModal(false);
            }
        } catch (error) {
            console.error('Error adding service:', error);
        }
    };


    console.log("ServiceCategoryData", selectedCategory);
    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] bg-white rounded-xl border shadow-lg">

            <div className="p-4 border-b">
                <h2 className="text-lg font-semibold">Add Service</h2>
                <p className="text-sm text-gray-500">
                    Add a new service to your workspace.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-5">

                <div className="space-y-2">
                    <label className="text-sm font-medium">
                        Category
                    </label>

                    <DropdownMenu>
                        <DropdownMenuTrigger >
                            <Button
                                type="button"
                                variant="outline"
                                className="w-full justify-between"
                            >
                                {selectedCategory?.name || 'Select Category'}
                                <ChevronDown size={16} />
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                            align="start"
                            className="w-[var(--radix-dropdown-menu-trigger-width)]"
                        >
                            {ServiceCategoryData?.map((category: Category) => (
                                <DropdownMenuItem
                                    key={category.id}
                                    className="cursor-pointer"
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category.name}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">
                        Service Name
                    </label>
                    <Input
                        name="name"
                        placeholder="E-Commerce Stores"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">
                        Icon Name
                    </label>
                    <Input
                        name="icon"
                        placeholder="ShoppingCart"
                        value={formData.icon}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">
                        Description
                    </label>
                    <Textarea
                        name="description"
                        placeholder="Describe your service..."
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">
                        Price
                    </label>
                    <Input
                        name="price"
                        type="number"
                        placeholder="800"
                        value={formData.price}
                        onChange={handleChange}
                    />
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t">
                    <Button type="button" variant="outline" onClick={() => openAddServiceModal(false)}>
                        Cancel
                    </Button>

                    <Button type="submit">
                        Add Service
                    </Button>
                </div>

            </form>
        </div>
    );
};

export default AddServiceModal;
