export interface Service {
    id: string;
    name: string;
    description: string;
    category: {
        id: string;
        name: string;
        createdAt: string;
        updatedAt: string;
    };
    icon: string;
    price: string;
    status: string;
    isActive: boolean;
    order: number;
    createdAt: string;
    updatedAt: string;
}

export interface DynamicIconProps {
    name: string;
    size?: number;
}



export interface Column {
    label: string;
    align?: 'left' | 'center' | 'right';
    className?: string;
}

export const TableColumns: Column[] = [
    { label: "No", align: "center", className: "w-14" },
    { label: "Service", align: "left" },
    { label: "Category", align: "left" },
    { label: "Price", align: "left" },
    { label: "Status", align: "center" },
    { label: "Featured", align: "center" },
    { label: "Order", align: "center", className: "w-20" },
    { label: "Actions", align: "right", className: "w-20" }
];
