export type MediaFile = {
    id: string;
    name: string;
    fileType: "image" | "video" | "document" | "audio" | "archive";
    mimeType: string;
    size: number;
    url: string;
    thumbnailUrl?: string;
    createdAt: string;
    updatedAt: string;
    tags: string[];
};

export type Folder = {
    id: string;
    name: string;
    totalFile: number;
    lastModified: string;
    media: MediaFile[];
};



const folderNames = [
    "Company Assets",
    "Brand Identity",
    "Images",
    "Videos",
    "Documents",
    "Logos",
    "Marketing",
    "Social Media",
    "Presentations",
    "UI Designs",
    "Web Projects",
    "Templates",
    "Illustrations",
    "Product Photos",
    "Audio Files",
    "Archives",
    "Client Projects",
    "Miscellaneous",
];

const mediaTemplates = [
    {
        name: "brand-guidelines.pdf",
        fileType: "document" as const,
        mimeType: "application/pdf",
        size: 2450000,
    },
    {
        name: "dashboard-design.png",
        fileType: "image" as const,
        mimeType: "image/png",
        size: 1250000,
    },
    {
        name: "hero-banner.webp",
        fileType: "image" as const,
        mimeType: "image/webp",
        size: 850000,
    },
    {
        name: "product-demo.mp4",
        fileType: "video" as const,
        mimeType: "video/mp4",
        size: 18500000,
    },
    {
        name: "presentation.pptx",
        fileType: "document" as const,
        mimeType:
            "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        size: 5200000,
    },
    {
        name: "logo.svg",
        fileType: "image" as const,
        mimeType: "image/svg+xml",
        size: 45000,
    },
    {
        name: "marketing-copy.docx",
        fileType: "document" as const,
        mimeType:
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        size: 320000,
    },
    {
        name: "background-music.mp3",
        fileType: "audio" as const,
        mimeType: "audio/mpeg",
        size: 4100000,
    },
    {
        name: "project-assets.zip",
        fileType: "archive" as const,
        mimeType: "application/zip",
        size: 12500000,
    },
];

const getRandomDate = (daysAgo: number) => {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
    return date.toISOString();
};

const getRandomMedia = (
    folderName: string,
    folderId: string,
    count: number
): MediaFile[] => {
    return Array.from({ length: count }, (_, index) => {
        const template =
            mediaTemplates[Math.floor(Math.random() * mediaTemplates.length)];

        const createdAt = getRandomDate(60);

        return {
            id: `${folderId}-media-${index + 1}`,
            name: `${folderName.toLowerCase().replace(/\s+/g, "-")}-${index + 1}-${template.name}`,
            fileType: template.fileType,
            mimeType: template.mimeType,
            size: template.size,
            url: `/uploads/${folderId}/${index + 1}-${template.name}`,
            thumbnailUrl:
                template.fileType === "image"
                    ? `/thumbnails/${folderId}/${index + 1}.webp`
                    : undefined,
            createdAt,
            updatedAt: createdAt,
            tags: [folderName.toLowerCase().replace(/\s+/g, "-")],
        };
    });
}


export const folders: Folder[] = folderNames.map((name, index) => {
    const id = String(index + 1);
    const totalFile = Math.floor(Math.random() * 16) + 5;

    return {
        id,
        name,
        totalFile,
        lastModified: "Today",
        media: getRandomMedia(name, id, totalFile),
    };
});


export const getFolderById = (id: string): Folder | undefined => {
    return folders.find((folder) => folder.id === id);
};
