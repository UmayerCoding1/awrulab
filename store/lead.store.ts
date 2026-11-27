import { Lead } from "@/lib/lead-mock-data";
import { create } from "zustand";

interface LeadStore {
    leads: Lead[];
    setLeads: (leads: Lead[]) => void;
}


export const useLeadStore = create<LeadStore>((set) => ({
    leads: [],
    setLeads: (leads) => set({ leads }),
}));


