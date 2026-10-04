import leadsData from "./lead.data.json";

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
  id?: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  country: string;
  address: string;
  city?: string;
  zipcode?: number;
  timezone?: string;
  company: string;
  source: string;
  service: string;
  status: LeadStatus;
  priority: LeadPriority;
  budget: number;
  currency: LeadCurrency;
  message: string;
  notes: string;
  longitude?: number;
  latitude?: number;
  assignedTo: string;
  isFavorite: boolean;
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkden?: string;
  metaDescription?: string;
  lastContactedAt?: string | null;
  nextFollowUpAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export const leadMockData: Lead[] = leadsData as Lead[];
