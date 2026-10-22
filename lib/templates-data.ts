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
  features?: string[];
  highlights?: string[];
  pagesCount?: number;
  rating?: string;
  downloads?: number;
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
    pagesCount: 14,
    rating: "4.9",
    downloads: 340,
    features: [
      "Next.js 15 App Router architecture",
      "Stripe checkout & customer portal",
      "Authentication with session management",
      "Prisma ORM with PostgreSQL schemas",
      "Responsive user dashboard & settings",
      "Dark / Light theme with system preference",
    ],
    highlights: ["Production Ready", "TypeScript Strict", "Clean Code"],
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
    pagesCount: 6,
    rating: "4.8",
    downloads: 285,
    features: [
      "Smooth micro-interactions with Motion",
      "Optimized hero section with CTA triggers",
      "Feature grid with interactive cards",
      "Pricing tables with monthly/annual toggle",
      "FAQ accordion and newsletter capture",
      "Lighthouse 98+ SEO score",
    ],
    highlights: ["High Conversion", "Smooth Animations", "SEO Optimized"],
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
    pagesCount: 12,
    rating: "4.9",
    downloads: 210,
    features: [
      "Instant slide-out shopping cart drawer",
      "Filterable product grid with category pills",
      "Single product showcase with zoom gallery",
      "One-page fast checkout workflow",
      "Wishlist state and discount code inputs",
      "Mobile-first responsive UX",
    ],
    highlights: ["Stripe Checkout", "Instant Cart", "Responsive"],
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
    pagesCount: 16,
    rating: "5.0",
    downloads: 195,
    features: [
      "Interactive analytics charts & KPI widgets",
      "Sortable & filterable paginated data tables",
      "User role and team permission management",
      "Collapsible sidebar with badge counters",
      "Export data to CSV/Excel utility ready",
      "Full dark mode optimized design",
    ],
    highlights: ["Advanced Charts", "Role Management", "Full Dark Mode"],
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
    pagesCount: 8,
    rating: "4.7",
    downloads: 160,
    features: [
      "Curated work showcase grid with lightbox",
      "Case study detail template with rich media",
      "MDX-powered blog for writing and thoughts",
      "Contact form with interactive validation",
      "Minimalist typography and subtle borders",
      "Ultra-fast static page generation",
    ],
    highlights: ["Minimalist Aesthetic", "MDX Blog", "Fast Static Build"],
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
    pagesCount: 10,
    rating: "4.9",
    downloads: 145,
    features: [
      "Pre-configured Supabase auth and database",
      "Usage-based and tiered pricing setup",
      "Customer onboarding step-by-step flow",
      "Transactional email templates integrated",
      "API route handlers with rate limiting",
      "Zero boilerplate deployment on Vercel",
    ],
    highlights: ["Supabase Built-in", "Fast Launch", "Clean Setup"],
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
    pagesCount: 9,
    rating: "4.8",
    downloads: 175,
    features: [
      "Immersive dark theme visual styling",
      "Interactive services accordion & pricing",
      "Client testimonial carousel & logos",
      "Multi-step project inquiry quote form",
      "Team member profile and culture section",
      "Smooth scrolling and entrance transitions",
    ],
    highlights: ["Immersive Dark Mode", "Multi-step Form", "Client Showcase"],
  },
];

export function getTemplateById(id: string): TemplateItem | undefined {
  return templatesData.find((t) => t.id === id);
}

export function getRelatedTemplates(
  id: string,
  category: string,
): TemplateItem[] {
  const matches = templatesData.filter(
    (t) => t.id !== id && t.category === category,
  );
  if (matches.length >= 3) {
    return matches.slice(0, 3);
  }
  const others = templatesData.filter(
    (t) => t.id !== id && t.category !== category,
  );
  return [...matches, ...others].slice(0, 3);
}
