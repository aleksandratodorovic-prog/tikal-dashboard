export type Country = 'Mexico' | 'Colombia' | 'Guatemala';
export type Processor = 'Prosa' | 'Credibanco' | 'Visanet' | 'Kushki';
export type CardBrand = 'Visa' | 'Mastercard' | 'Amex';
export type TransactionStatus = 'approved' | 'declined';
export type DeclineCategory = 'issuer' | 'network' | 'processor' | 'fraud' | 'cardholder';
export type Severity = 'low' | 'medium' | 'high' | 'critical';

export interface Transaction {
  id: string;
  date: string; // ISO date string
  amount: number;
  currency: string;
  country: Country;
  processor: Processor;
  cardBrand: CardBrand;
  cardLast4: string;
  status: TransactionStatus;
  declineCode: string | null;
  declineReason: string | null;
  merchantCategory: string;
  isRecurring: boolean;
}

export interface DeclineCode {
  code: string;
  name: string;
  description: string;
  category: DeclineCategory;
  severity: Severity;
  resolutionSteps: string[];
  commonCauses: string[];
  frequency?: number; // computed from dataset
}

export interface FilterState {
  countries: Country[];
  processors: Processor[];
  cardBrands: CardBrand[];
  dateRange: { start: string; end: string } | null;
  status: TransactionStatus | 'all';
}

export interface DailyMetrics {
  date: string;
  total: number;
  approved: number;
  declined: number;
  approvalRate: number;
  declineRate: number;
}

export interface ProcessorMetrics {
  processor: Processor;
  total: number;
  approved: number;
  declined: number;
  approvalRate: number;
  avgAmount: number;
  topDeclineCodes: { code: string; count: number }[];
}

export interface AnomalyDay {
  date: string;
  declineRate: number;
  expectedRate: number;
  deviation: number;
  isAnomaly: boolean;
}
