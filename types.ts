
export type Sector = 'Manufaktur' | 'Kontraktor' | 'Distributor' | 'Retail' | 'Jasa' | 'Agrikultur' | 'Logistik' | 'Teknologi';

export interface Company {
  id: string;
  name: string;
  fullAddress: string;
  city: string;
  phone: string;
  email: string;
  sector: Sector;
  picName: string;
  picPhone: string;
  isUnlocked: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  subscriptionEnd?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  recommended?: boolean;
}
