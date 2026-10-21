export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  category: "Websites" | "AI & Automation" | "SaaS";
  year: string;
  link?: string;
  featured?: boolean;
}

export const projectCategories = [
  "All",
  "Websites",
  "AI & Automation",
  "SaaS",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const projectsData: ProjectItem[] = [
  {
    id: "krishi-bondhu",
    title: "Krishi Bondhu",
    subtitle: "AI agriculture assistant",
    image: "/assets/project/p-1.png",
    category: "AI & Automation",
    year: "2024",
    link: "/projects/krishi-bondhu",
    featured: true,
  },
  {
    id: "handled",
    title: "Handled",
    subtitle: "AI support workspace",
    image: "/assets/project/p-2.png",
    category: "SaaS",
    year: "2024",
    link: "/projects/handled",
    featured: true,
  },
  {
    id: "careeros",
    title: "CareerOS",
    subtitle: "Job tracking platform",
    image: "/assets/project/p-3.png",
    category: "Websites",
    year: "2024",
    link: "/projects/careeros",
    featured: true,
  },
  {
    id: "field-fix",
    title: "Field Fix",
    subtitle: "Home technician booking platform",
    image: "/assets/project/ai-infrastructure-company.png",
    category: "Websites",
    year: "2023",
    link: "/projects/field-fix",
  },
  {
    id: "travel-bd",
    title: "TravelBD",
    subtitle: "Travel & tourism platform",
    image: "/assets/project/coonect.png",
    category: "Websites",
    year: "2023",
    link: "/projects/travel-bd",
  },
  {
    id: "carsetgo",
    title: "CarSetGo",
    subtitle: "Car rental platform",
    image: "/assets/project/project-3.webp",
    category: "Websites",
    year: "2023",
    link: "/projects/carsetgo",
  },
  {
    id: "smartjob-ai",
    title: "SmartJobAI",
    subtitle: "AI job matching platform",
    image: "/assets/project/project-4.webp",
    category: "AI & Automation",
    year: "2023",
    link: "/projects/smartjob-ai",
  },
  {
    id: "productflow",
    title: "ProductFlow",
    subtitle: "Product management dashboard",
    image: "/assets/project/usorflow.png",
    category: "SaaS",
    year: "2024",
    link: "/projects/productflow",
  },
  {
    id: "conversion-hub",
    title: "Conversion Hub",
    subtitle: "High-converting SaaS landing page",
    image: "/assets/project/project-5.webp",
    category: "Websites",
    year: "2023",
    link: "/projects/conversion-hub",
  },
  {
    id: "nexus-cloud",
    title: "NexusCloud",
    subtitle: "Multi-tenant cloud infrastructure",
    image: "/assets/project/p-1.png",
    category: "SaaS",
    year: "2024",
    link: "/projects/nexus-cloud",
  },
  {
    id: "fintrack",
    title: "FinTrack",
    subtitle: "Real-time revenue monitoring",
    image: "/assets/project/p-2.png",
    category: "SaaS",
    year: "2023",
    link: "/projects/fintrack",
  },
];
