import { Bot, Globe, Layers, LucideIcon, Workflow } from "lucide-react";

export interface ServiceType {
    title: string;
    description: string;
    icon: LucideIcon;
    services: string[];
};


export const services: ServiceType[] = [
    {
        title: "Web Development",
        description: "We build fast, responsive and secure web applications tailored to your business needs",
        icon: Globe,
        services: [
            "Custom Websites",
            "E-Commerce Stores",
            "Web Applications",
            "API Development"
        ]
    },
    {
        title: "AI Agents & Automation",
        description: "Automate repetitive tasks, analyze data, and enhance productivity with custom AI solutions",
        icon: Bot,
        services: [
            "AI Chatbots",
            "Workflow Automation",
            "Custom AI Agents",
            "Process Automation",
            "Data Analysis",
            "AI Integrations",
            "Custom AI Solutions",
            "AI Consulting"
        ]
    },
    {
        title: 'Automation & Integration',
        description: "Automate repetitive tasks and connect different tools to streamline your workflows.",
        icon: Workflow,
        services: [
            "Process Automation",
            "Third-Party Integrations",
            "Workflow Optimization",
            "Data sync & Pipelines",
            "System Integration",
            "Cloud Services",
            "Custom Automation Scripts",
            "Operational Dashboards",
            "Custom Workflow",
        ]
    },
    {
        title: "Template Store",
        description: "Premium website templates for startups , SaaS, agencies, and enterprises. Download, customize and deploy in minutes!",
        icon: Layers,
        services: [
            "Next JS Templates",
            "SaaS Templates",
            "Landing Page Templates",
            "E-Commerce Templates",
            "Admin Dashboard Templates",
        ]
    }
];


export interface TestimonialType {
    image: string;
    name: string;
    country: string;
    review: string;
    verify: boolean;
}



export const testimonials: TestimonialType[] = [
    {
        image: "/assets/testimonials/user-1.webp",
        name: "Tanvir Ahmed",
        country: "Bangladesh - BD",
        review: "The custom website they built cut our page load time in half and conversions jumped noticeably within the first month.",
        verify: true,
    },
    {
        image: "",
        name: "Fatima Al Mazrouei",
        country: "Dubai - UAE",
        review: "Our AI chatbot now handles most customer queries automatically, freeing up our support team and improving response times drastically.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-3.webp",
        name: "Michael Turner",
        country: "USA - US",
        review: "The workflow automation they set up eliminated hours of manual data entry every week across our operations team.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-4.webp",
        name: "Haruto Sato",
        country: "Japan - JP",
        review: "Their e-commerce store rebuild improved our checkout flow significantly, and we saw a real lift in completed orders.",
        verify: false,
    },
    {
        image: "",
        name: "Priya Nair",
        country: "India - IN",
        review: "The custom AI agent they built handles lead qualification for us now, saving our sales team several hours daily.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-6.webp",
        name: "Carlos Mendoza",
        country: "Mexico - MX",
        review: "System integration between our CRM and inventory tool finally works seamlessly, no more duplicate manual updates.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-7.webp",
        name: "Rashed Karim",
        country: "Bangladesh - BD",
        review: "The Next.js SaaS template saved us weeks of development time and let us launch our MVP much faster than planned.",
        verify: true,
    },
    {
        image: "",
        name: "Aisha Al Suwaidi",
        country: "Dubai - UAE",
        review: "The operational dashboard they built gives our management team real-time visibility we simply didn't have before.",
        verify: false,
    },
    {
        image: "",
        name: "Jessica Coleman",
        country: "USA - US",
        review: "Their API development work connected three separate systems flawlessly, streamlining our entire order fulfillment process.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-10.webp",
        name: "Yuki Tanaka",
        country: "Japan - JP",
        review: "The data pipeline they engineered now processes our analytics automatically, reducing manual reporting work by hours weekly.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-11.webp",
        name: "Arjun Mehta",
        country: "India - IN",
        review: "Process automation for our onboarding cut what used to take days down to a couple of hours, huge time savings.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-12.webp",
        name: "Sofia Ramirez",
        country: "Mexico - MX",
        review: "The admin dashboard template was customized quickly for our team and improved how we track daily operations.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-13.webp",
        name: "Imran Hossain",
        country: "Bangladesh - BD",
        review: "Our custom web application handles thousands of users smoothly now, performance issues we had before are completely gone.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-14.webp",
        name: "Layla Hassan",
        country: "Dubai - UAE",
        review: "The AI integration into our support system led to faster resolution times and genuinely better customer support overall.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-15.webp",
        name: "David Kim",
        country: "USA - US",
        review: "Third-party integrations between our payment gateway and CRM finally sync properly, no more reconciliation headaches each week.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-16.webp",
        name: "Aiko Watanabe",
        country: "Japan - JP",
        review: "The landing page template converted noticeably better than our old site, and setup took barely any time at all.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-17.webp",
        name: "Nabila Sultana",
        country: "Bangladesh - BD",
        review: "Their AI consulting helped us identify where automation would actually save money, and the results proved them right.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-18.webp",
        name: "Omar Al Falasi",
        country: "Dubai - UAE",
        review: "Cloud services migration they handled improved our uptime and reduced server costs more than we expected honestly.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-19.webp",
        name: "Rachel Bennett",
        country: "USA - US",
        review: "The data analysis dashboard surfaces insights we used to miss entirely, helping us make faster business decisions weekly.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-20.webp",
        name: "Kenji Nakamura",
        country: "Japan - JP",
        review: "Workflow optimization across our warehouse operations reduced manual work significantly and improved order accuracy overall.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-21.webp",
        name: "Ananya Iyer",
        country: "India - IN",
        review: "The e-commerce template they customized launched our store in days, not weeks, with a clean checkout experience.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-22.webp",
        name: "Diego Fernandez",
        country: "Mexico - MX",
        review: "Custom AI solutions they built for inventory forecasting reduced overstock issues and improved our purchasing decisions monthly.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-23.webp",
        name: "Farah Rahman",
        country: "Bangladesh - BD",
        review: "Our web application's API development was rebuilt cleanly, and response times improved dramatically across every endpoint.",
        verify: false,
    },
    {
        image: "/assets/testimonials/user-24.webp",
        name: "Aminah Yusof",
        country: "Malaysia - MY",
        review: "The workflow automation for our HR onboarding process streamlined everything and cut manual paperwork almost completely.",
        verify: true,
    },
    {
        image: "/assets/testimonials/user-25.webp",
        name: "Brian Foster",
        country: "USA - US",
        review: "Their custom AI agent for support tickets improved response accuracy and reduced our team's workload substantially each week.",
        verify: false,
    },
    // {
    //     image: "/assets/testimonials/user-26.webp",
    //     name: "Meera Krishnan",
    //     country: "India - IN",
    //     review: "The operational dashboard consolidated five different spreadsheets into one clean view, saving our managers real time daily.",
    //     verify: false,
    // },
    // {
    //     image: "/assets/testimonials/user-27.webp",
    //     name: "Hamza Al Zaabi",
    //     country: "Dubai - UAE",
    //     review: "System integration with our accounting software eliminated duplicate entries and improved data accuracy across departments significantly.",
    //     verify: true,
    // },
    // {
    //     image: "/assets/testimonials/user-28.webp",
    //     name: "Emily Sanders",
    //     country: "USA - US",
    //     review: "The SaaS template gave us a solid foundation, and their customization sped up our deployment timeline enormously.",
    //     verify: false,
    // },
    // {
    //     image: "/assets/testimonials/user-29.webp",
    //     name: "Rizwan Chowdhury",
    //     country: "Bangladesh - BD",
    //     review: "AI-powered data pipelines they built now handle our reporting automatically, reducing manual work that used to take days.",
    //     verify: false,
    // },
    // {
    //     image: "/assets/testimonials/user-30.webp",
    //     name: "Nurul Hidayah",
    //     country: "Malaysia - MY",
    //     review: "Custom website performance improvements they made noticeably increased our organic traffic and improved overall page speed scores.",
    //     verify: false,
    // },
];


export interface ProjectType {
    id: string;
    name: string;
    description: string | null;
    thumbnail: string | null;
    category: string;
    startDate: Date;
    endDate: Date | null;
    priority: string;
    status: string;
    clientId: string;
    client: {
        id: string;
        name: string;
    };
    createdAt: Date;
    updatedAt: Date;
}


export const projects: ProjectType[] = [
    {
        id: "cuid_1",
        name: "Website Redesign",
        description: "Complete redesign of company website with modern UI/UX",
        thumbnail: "/assets/project/project-1.webp",
        category: "Web Development",
        startDate: new Date("2024-01-15"),
        endDate: new Date("2024-03-30"),
        priority: "High",
        status: "In Progress",
        clientId: "client_1",
        client: { id: "client_1", name: "Acme Corp" },
        createdAt: new Date("2024-01-10"),
        updatedAt: new Date("2024-01-20"),
    },
    {
        id: "cuid_2",
        name: "AI Chatbot Integration",
        description: "Integrate AI chatbot for customer support automation",
        thumbnail: "/assets/project/project-2.webp",
        category: "AI Agents & Automation",
        startDate: new Date("2024-02-01"),
        endDate: new Date("2024-04-15"),
        priority: "High",
        status: "Planning",
        clientId: "client_2",
        client: { id: "client_2", name: "TechStart Inc" },
        createdAt: new Date("2024-01-25"),
        updatedAt: new Date("2024-02-01"),
    },
    {
        id: "cuid_3",
        name: "E-commerce Platform",
        description: "Build scalable e-commerce platform with payment integration",
        thumbnail: "/assets/project/project-3.webp",
        category: "Web Development",
        startDate: new Date("2023-11-01"),
        endDate: new Date("2024-02-28"),
        priority: "Medium",
        status: "Completed",
        clientId: "client_3",
        client: { id: "client_3", name: "Global Retail" },
        createdAt: new Date("2023-10-20"),
        updatedAt: new Date("2024-02-28"),
    },
    {
        id: "cuid_4",
        name: "Workflow Automation",
        description: "Automate manual processes across departments",
        thumbnail: null,
        category: "Automation & Integration",
        startDate: new Date("2024-03-01"),
        endDate: null,
        priority: "Medium",
        status: "Active",
        clientId: "client_4",
        client: { id: "client_4", name: "Logistics Co" },
        createdAt: new Date("2024-02-15"),
        updatedAt: new Date("2024-03-01"),
    },
    {
        id: "cuid_5",
        name: "Mobile App Development",
        description: "Cross-platform mobile application for iOS and Android",
        thumbnail: "/assets/project/project-5.webp",
        category: "Web Development",
        startDate: new Date("2024-04-01"),
        endDate: new Date("2024-08-31"),
        priority: "Low",
        status: "On Hold",
        clientId: "client_5",
        client: { id: "client_5", name: "HealthPlus" },
        createdAt: new Date("2024-03-15"),
        updatedAt: new Date("2024-04-01"),
    }
]