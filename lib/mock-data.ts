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
]