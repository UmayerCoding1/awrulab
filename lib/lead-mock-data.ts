export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "PROPOSAL_SENT"
  | "NEGOTIATION"
  | "WON"
  | "LOST";

export type LeadPriority = "LOW" | "MEDIUM" | "HIGH";
export type LeadCurrency = "USD" | "BDT";

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  source: string;
  service: string;
  status: LeadStatus;
  priority: LeadPriority;
  budget: number;
  currency: LeadCurrency;
  message: string;
  notes: string;
  assignedTo: string;
  lastContactedAt: string | null;
  nextFollowUpAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export const leadMockData: Lead[] = [
  {
    id: "lead-001",
    name: "James Thornton",
    email: "james.thornton@acmecorp.io",
    phone: "+1 415 823 9012",
    company: "Acme Corp",
    source: "LinkedIn",
    service: "Web Application",
    status: "NEGOTIATION",
    priority: "HIGH",
    budget: 18000,
    currency: "USD",
    message:
      "We need a full-featured web application with real-time collaboration, role-based access, and an analytics dashboard for our 500+ member team.",
    notes:
      "Spoke with CTO on Sep 10. Very interested. Requested detailed proposal. Decision expected by end of month.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-15T10:30:00Z",
    nextFollowUpAt: "2026-09-25T09:00:00Z",
    createdAt: "2026-09-01T08:00:00Z",
    updatedAt: "2026-09-15T10:30:00Z",
  },
  {
    id: "lead-002",
    name: "Fatima Al Rashidi",
    email: "fatima@dubaiventures.ae",
    phone: "+971 55 234 5678",
    company: "Dubai Ventures",
    source: "Referral",
    service: "AI Agent",
    status: "PROPOSAL_SENT",
    priority: "HIGH",
    budget: 12000,
    currency: "USD",
    message:
      "Looking for a custom AI agent that can handle customer onboarding, qualification, and routing to our sales team automatically.",
    notes:
      "Referred by Michael Turner. Proposal sent on Sep 12. Following up next week.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-12T14:00:00Z",
    nextFollowUpAt: "2026-09-22T11:00:00Z",
    createdAt: "2026-09-05T09:15:00Z",
    updatedAt: "2026-09-12T14:00:00Z",
  },
  {
    id: "lead-003",
    name: "Rahul Sharma",
    email: "rahul@techsprint.in",
    phone: "+91 98765 43210",
    company: "TechSprint India",
    source: "Upwork",
    service: "Automation",
    status: "QUALIFIED",
    priority: "MEDIUM",
    budget: 4500,
    currency: "USD",
    message:
      "Need to automate our invoice processing pipeline. Currently done manually across 3 tools. Looking for n8n or Make.com based workflow.",
    notes:
      "Qualified on Sep 8. Budget confirmed. Needs to start by October 1.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-08T07:30:00Z",
    nextFollowUpAt: "2026-09-24T10:00:00Z",
    createdAt: "2026-09-06T11:00:00Z",
    updatedAt: "2026-09-08T07:30:00Z",
  },
  {
    id: "lead-004",
    name: "Sarah Coleman",
    email: "sarah@novashop.com",
    phone: "+1 646 701 4392",
    company: "Nova Shop",
    source: "Website",
    service: "E-commerce",
    status: "WON",
    priority: "HIGH",
    budget: 9500,
    currency: "USD",
    message:
      "We want a Shopify-alternative custom e-commerce platform with product subscriptions, loyalty programs, and headless CMS integration.",
    notes:
      "Deal closed Sep 14. Contract signed. Project kickoff scheduled for Sep 20.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-14T16:00:00Z",
    nextFollowUpAt: null,
    createdAt: "2026-08-28T10:00:00Z",
    updatedAt: "2026-09-14T16:00:00Z",
  },
  {
    id: "lead-005",
    name: "Imran Hossain",
    email: "imran@digitalbangla.com.bd",
    phone: "+880 1711 234567",
    company: "Digital Bangla",
    source: "Facebook",
    service: "Web Development",
    status: "CONTACTED",
    priority: "LOW",
    budget: 150000,
    currency: "BDT",
    message:
      "We need a corporate website with bilingual support (English/Bangla), blog, and team page. SEO optimized.",
    notes:
      "First call done Sep 18. Interested but needs approval from management. Following up Sep 25.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-18T12:00:00Z",
    nextFollowUpAt: "2026-09-25T10:00:00Z",
    createdAt: "2026-09-16T08:00:00Z",
    updatedAt: "2026-09-18T12:00:00Z",
  },
  {
    id: "lead-006",
    name: "Kenji Yamamoto",
    email: "kenji@futurea.jp",
    phone: "+81 3 5678 9012",
    company: "FutureA Inc.",
    source: "Google",
    service: "Custom Dashboard",
    status: "NEW",
    priority: "MEDIUM",
    budget: 7000,
    currency: "USD",
    message:
      "Looking for a real-time analytics dashboard that integrates with our existing PostgreSQL database and displays KPIs for our executive team.",
    notes: "",
    assignedTo: "Awru",
    lastContactedAt: null,
    nextFollowUpAt: "2026-09-23T09:00:00Z",
    createdAt: "2026-09-19T06:00:00Z",
    updatedAt: "2026-09-19T06:00:00Z",
  },
  {
    id: "lead-007",
    name: "Aminah Binte Yusof",
    email: "aminah@mytech.my",
    phone: "+60 12 345 6789",
    company: "MyTech Solutions",
    source: "LinkedIn",
    service: "API Integration",
    status: "LOST",
    priority: "LOW",
    budget: 3000,
    currency: "USD",
    message:
      "Need to integrate our CRM with WooCommerce, Mailchimp, and a custom warehouse management system via REST APIs.",
    notes:
      "Lost on Sep 10. They went with a cheaper local agency. Budget was too constrained for timeline.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-10T08:00:00Z",
    nextFollowUpAt: null,
    createdAt: "2026-09-02T10:00:00Z",
    updatedAt: "2026-09-10T08:00:00Z",
  },
  {
    id: "lead-008",
    name: "Carlos Rivera",
    email: "carlos@launchpad.mx",
    phone: "+52 55 1234 5678",
    company: "Launchpad MX",
    source: "Upwork",
    service: "AI Assistant",
    status: "QUALIFIED",
    priority: "HIGH",
    budget: 8500,
    currency: "USD",
    message:
      "We need an AI assistant integrated into our SaaS product that can answer user questions, summarize reports, and generate content drafts.",
    notes:
      "Qualified after discovery call Sep 13. Needs RAG-based system. Timeline: 6 weeks.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-13T15:00:00Z",
    nextFollowUpAt: "2026-09-23T14:00:00Z",
    createdAt: "2026-09-07T09:00:00Z",
    updatedAt: "2026-09-13T15:00:00Z",
  },
  {
    id: "lead-009",
    name: "Nabila Sultana",
    email: "nabila@smartbiz.com.bd",
    phone: "+880 1812 654321",
    company: "SmartBiz BD",
    source: "Facebook",
    service: "Web Application",
    status: "NEW",
    priority: "MEDIUM",
    budget: 250000,
    currency: "BDT",
    message:
      "We're a growing garments exporter. Need an inventory and order management system with supplier and buyer portals.",
    notes: "",
    assignedTo: "Awru",
    lastContactedAt: null,
    nextFollowUpAt: "2026-09-24T11:00:00Z",
    createdAt: "2026-09-20T08:30:00Z",
    updatedAt: "2026-09-20T08:30:00Z",
  },
  {
    id: "lead-010",
    name: "Oliver Bennett",
    email: "oliver@growthstack.co",
    phone: "+44 20 7946 0123",
    company: "GrowthStack",
    source: "Direct",
    service: "Automation",
    status: "PROPOSAL_SENT",
    priority: "MEDIUM",
    budget: 6000,
    currency: "USD",
    message:
      "We want to automate our lead nurturing sequences in HubSpot triggered by user behavior on our website. Also need Slack notifications.",
    notes:
      "Sent detailed proposal Sep 17. They requested minor revisions. Revised version sent Sep 19.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-19T13:00:00Z",
    nextFollowUpAt: "2026-09-26T10:00:00Z",
    createdAt: "2026-09-10T11:00:00Z",
    updatedAt: "2026-09-19T13:00:00Z",
  },
  {
    id: "lead-011",
    name: "Priya Nair",
    email: "priya@scaleindia.tech",
    phone: "+91 99887 76655",
    company: "Scale India",
    source: "Google",
    service: "Web Development",
    status: "CONTACTED",
    priority: "LOW",
    budget: 5500,
    currency: "USD",
    message:
      "Looking for a clean marketing website with animated sections, case studies, and a contact form tied to our CRM.",
    notes: "Initial email sent Sep 15. Scheduled call for Sep 22.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-15T09:00:00Z",
    nextFollowUpAt: "2026-09-22T14:00:00Z",
    createdAt: "2026-09-14T07:00:00Z",
    updatedAt: "2026-09-15T09:00:00Z",
  },
  {
    id: "lead-012",
    name: "Layla Hassan",
    email: "layla@emirates-digital.ae",
    phone: "+971 50 987 6543",
    company: "Emirates Digital",
    source: "Referral",
    service: "AI Agent",
    status: "WON",
    priority: "HIGH",
    budget: 22000,
    currency: "USD",
    message:
      "Need an AI-powered customer service agent that handles Arabic and English, connects to our ticketing system, and escalates complex issues to human agents.",
    notes:
      "Deal won Sep 16. Largest deal this quarter. 12-week timeline agreed. Deposit received.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-16T11:00:00Z",
    nextFollowUpAt: null,
    createdAt: "2026-08-20T10:00:00Z",
    updatedAt: "2026-09-16T11:00:00Z",
  },
  {
    id: "lead-013",
    name: "Rashed Karim",
    email: "rashed@logisticbd.net",
    phone: "+880 1911 456789",
    company: "LogisticBD",
    source: "Website",
    service: "Custom Dashboard",
    status: "NEGOTIATION",
    priority: "MEDIUM",
    budget: 180000,
    currency: "BDT",
    message:
      "Fleet management dashboard showing vehicle GPS tracking, fuel usage, maintenance schedules, and driver scorecards.",
    notes:
      "Negotiating on scope. They want to reduce by 20% to fit budget. Counter-proposal sent Sep 18.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-18T15:00:00Z",
    nextFollowUpAt: "2026-09-23T10:00:00Z",
    createdAt: "2026-09-03T09:00:00Z",
    updatedAt: "2026-09-18T15:00:00Z",
  },
  {
    id: "lead-014",
    name: "Michael Torres",
    email: "mtorres@startupboost.com",
    phone: "+1 512 900 7634",
    company: "StartupBoost",
    source: "LinkedIn",
    service: "Web Application",
    status: "NEW",
    priority: "HIGH",
    budget: 25000,
    currency: "USD",
    message:
      "Building a B2B SaaS platform for project management with team workspaces, billing, and a white-labeling feature for enterprise clients.",
    notes: "",
    assignedTo: "Awru",
    lastContactedAt: null,
    nextFollowUpAt: "2026-09-22T13:00:00Z",
    createdAt: "2026-09-21T04:00:00Z",
    updatedAt: "2026-09-21T04:00:00Z",
  },
  {
    id: "lead-015",
    name: "Ananya Iyer",
    email: "ananya@craftstore.in",
    phone: "+91 80001 12345",
    company: "CraftStore India",
    source: "Google",
    service: "E-commerce",
    status: "CONTACTED",
    priority: "LOW",
    budget: 3200,
    currency: "USD",
    message:
      "Small handmade crafts store needing an e-commerce site with product catalog, cart, payment gateway integration, and order tracking.",
    notes:
      "Discovery call completed Sep 17. Budget is tight. Evaluating scope reduction options.",
    assignedTo: "Awru",
    lastContactedAt: "2026-09-17T10:00:00Z",
    nextFollowUpAt: "2026-09-24T10:00:00Z",
    createdAt: "2026-09-13T06:00:00Z",
    updatedAt: "2026-09-17T10:00:00Z",
  },
];
