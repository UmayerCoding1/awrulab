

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
interface CurrencyOption {
  label: string;
  value: string;
}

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




export const CurrencyOptions: CurrencyOption[] = [
  { label: 'Bangladeshi Taka (BDT)', value: 'BDT' },
  { label: 'US Dollar (USD)', value: 'USD' },
  { label: 'Euro (EUR)', value: 'EUR' },
  { label: 'British Pound (GBP)', value: 'GBP' },
  { label: 'Indian Rupee (INR)', value: 'INR' },
  { label: 'Pakistani Rupee (PKR)', value: 'PKR' },
  { label: 'Canadian Dollar (CAD)', value: 'CAD' },
  { label: 'Australian Dollar (AUD)', value: 'AUD' },
  { label: 'New Zealand Dollar (NZD)', value: 'NZD' },
  { label: 'Japanese Yen (JPY)', value: 'JPY' },
  { label: 'Chinese Yuan (CNY)', value: 'CNY' },
  { label: 'Hong Kong Dollar (HKD)', value: 'HKD' },
  { label: 'Singapore Dollar (SGD)', value: 'SGD' },
  { label: 'Malaysian Ringgit (MYR)', value: 'MYR' },
  { label: 'Indonesian Rupiah (IDR)', value: 'IDR' },
  { label: 'Thai Baht (THB)', value: 'THB' },
  { label: 'Philippine Peso (PHP)', value: 'PHP' },
  { label: 'South Korean Won (KRW)', value: 'KRW' },
  { label: 'Swiss Franc (CHF)', value: 'CHF' },
  { label: 'Swedish Krona (SEK)', value: 'SEK' },
  { label: 'Norwegian Krone (NOK)', value: 'NOK' },
  { label: 'Danish Krone (DKK)', value: 'DKK' },
  { label: 'Polish Zloty (PLN)', value: 'PLN' },
  { label: 'Turkish Lira (TRY)', value: 'TRY' },
  { label: 'Russian Ruble (RUB)', value: 'RUB' },
  { label: 'UAE Dirham (AED)', value: 'AED' },
  { label: 'Saudi Riyal (SAR)', value: 'SAR' },
  { label: 'Qatari Riyal (QAR)', value: 'QAR' },
  { label: 'Kuwaiti Dinar (KWD)', value: 'KWD' },
  { label: 'Bahraini Dinar (BHD)', value: 'BHD' },
  { label: 'Omani Rial (OMR)', value: 'OMR' },
  { label: 'South African Rand (ZAR)', value: 'ZAR' },
  { label: 'Nigerian Naira (NGN)', value: 'NGN' },
  { label: 'Egyptian Pound (EGP)', value: 'EGP' },
  { label: 'Brazilian Real (BRL)', value: 'BRL' },
  { label: 'Mexican Peso (MXN)', value: 'MXN' },
  { label: 'Argentine Peso (ARS)', value: 'ARS' },
  { label: 'Afghan Afghani (AFN)', value: 'AFN' },
  { label: 'Nepalese Rupee (NPR)', value: 'NPR' },
  { label: 'Sri Lankan Rupee (LKR)', value: 'LKR' },
  { label: 'Vietnamese Dong (VND)', value: 'VND' },
  { label: 'Ukrainian Hryvnia (UAH)', value: 'UAH' },
];

export const getStatusColor = (status: LeadStatus) => {
  switch (status) {
    case 'NEW':
      return 'bg-blue-100 text-blue-800';
    case 'CONTACTED':
      return 'bg-green-100 text-green-800';
    case 'QUALIFIED':
      return 'bg-yellow-100 text-yellow-800';
    case 'PROPOSAL_SENT':
      return 'bg-purple-100 text-purple-800';
    case 'NEGOTIATION':
      return 'bg-orange-100 text-orange-800';
    case 'WON':
      return 'bg-green-100 text-green-800';
    case 'LOST':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}
export const getStatusBoxColor = (status: LeadStatus) => {
  switch (status) {
    case 'NEW':
      return 'bg-blue-800';
    case 'CONTACTED':
      return 'bg-green-800';
    case 'QUALIFIED':
      return 'bg-yellow-800';
    case 'PROPOSAL_SENT':
      return 'bg-purple-800';
    case 'NEGOTIATION':
      return 'bg-orange-800';
    case 'WON':
      return 'bg-green-800';
    case 'LOST':
      return 'bg-red-800';
    default:
      return 'bg-gray-800';
  }
}


