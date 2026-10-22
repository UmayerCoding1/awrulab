export interface TemplateItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: "SaaS" | "E-Commerce" | "Landing Pages" | "Dashboard" | "Portfolio";
  badge?: string;
  tech: string[];
  price: string;
  previewUrl?: string;
  featured?: boolean;
}

export const templateCategories = [
  "All",
  "SaaS",
  "Landing Pages",
  "E-Commerce",
  "Dashboard",
  "Portfolio",
] as const;

export type TemplateCategory = (typeof templateCategories)[number];

export const templatesData: TemplateItem[] = [
  {
    id: "nexus-saas",
    title: "Nexus SaaS Starter",
    subtitle: "Complete production-ready SaaS kit",
    description:
      "Full-stack Next.js 15 boilerplate with authentication, Stripe subscriptions, database schemas, and clean dashboard.",
    image: "/assets/templates/tem1.webp",
    category: "SaaS",
    badge: "Bestseller",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS", "Stripe"],
    price: "$49",
    featured: true,
  },
  {
    id: "aura-landing",
    title: "Aura Modern Landing",
    subtitle: "High-converting marketing page",
    description:
      "Fluid animations with responsive sections crafted for SaaS startups, AI tools, and product waitlists.",
    image: "/assets/templates/tem2.avif",
    category: "Landing Pages",
    badge: "Popular",
    tech: ["Next.js", "React", "Motion", "Tailwind"],
    price: "$29",
    featured: true,
  },
  {
    id: "velox-storefront",
    title: "Velox E-Commerce",
    subtitle: "Ultra-fast online retail store",
    description:
      "Modern storefront with dynamic cart, checkout flows, product filters, and lightning-fast search.",
    image: "/assets/templates/tem3.avif",
    category: "E-Commerce",
    badge: "Featured",
    tech: ["Next.js", "Stripe", "Tailwind", "Cart UI"],
    price: "$59",
    featured: true,
  },
  {
    id: "krypton-dashboard",
    title: "Krypton Admin Panel",
    subtitle: "Data visualization control center",
    description:
      "Comprehensive administration console with analytics graphs, responsive data tables, and user role management.",
    image: "/assets/templates/tem33.avif",
    category: "Dashboard",
    tech: ["Next.js", "Charts", "Data Tables", "TypeScript"],
    price: "$69",
  },
  {
    id: "studio-minimal",
    title: "Studio Minimal Portfolio",
    subtitle: "Clean creative showcase theme",
    description:
      "Visual-first portfolio website layout designed for agencies, design studios, and independent makers.",
    image: "/assets/templates/tem4.avif",
    category: "Portfolio",
    tech: ["Next.js", "MDX", "Responsive", "CSS Grid"],
    price: "$39",
  },
  {
    id: "pulse-microsaas",
    title: "Pulse Micro-SaaS",
    subtitle: "Lightweight recurring revenue starter",
    description:
      "Opinionated boilerplate built to launch, validate, and scale micro software apps with minimal overhead.",
    image: "/assets/templates/tem5.avif",
    category: "SaaS",
    badge: "New",
    tech: ["Next.js 15", "Supabase", "Auth", "Tailwind"],
    price: "$49",
  },
  {
    id: "hyperion-agency",
    title: "Hyperion Digital Agency",
    subtitle: "Dark-mode corporate agency site",
    description:
      "Stunning dark-mode digital studio site with case study showcases, interactive service lists, and quote forms.",
    image: "/assets/templates/tem6.avif",
    category: "Landing Pages",
    tech: ["Next.js", "Motion", "Tailwind CSS"],
    price: "$35",
  },
];
