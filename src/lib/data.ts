import { Transaction, Country, Processor, CardBrand, DailyMetrics, ProcessorMetrics, AnomalyDay, FilterState } from './types';
import { DECLINE_CODES } from './decline-codes';

// Seeded random number generator for reproducibility
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

const random = seededRandom(42);

function pick<T>(arr: T[]): T {
  return arr[Math.floor(random() * arr.length)];
}

function weightedPick<T>(items: T[], weights: number[]): T {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

const COUNTRIES: Country[] = ['Mexico', 'Colombia', 'Guatemala'];
const COUNTRY_WEIGHTS = [50, 30, 20]; // 50%, 30%, 20%

const PROCESSORS: Processor[] = ['Prosa', 'Credibanco', 'Visanet', 'Kushki'];
const PROCESSOR_WEIGHTS = [35, 25, 20, 20];

const CARD_BRANDS: CardBrand[] = ['Visa', 'Mastercard', 'Amex'];
const CARD_BRAND_WEIGHTS = [50, 35, 15];

const CURRENCIES: Record<Country, string> = {
  'Mexico': 'MXN',
  'Colombia': 'COP',
  'Guatemala': 'GTQ',
};

const MERCHANT_CATEGORIES = [
  'E-commerce', 'Retail', 'Subscription', 'Travel', 'Food & Beverage',
  'Digital Services', 'Utilities', 'Healthcare', 'Entertainment', 'Education'
];

// Country-processor mapping (realistic)
const COUNTRY_PROCESSORS: Record<Country, Processor[]> = {
  'Mexico': ['Prosa', 'Kushki'],
  'Colombia': ['Credibanco', 'Kushki'],
  'Guatemala': ['Visanet', 'Kushki'],
};

// Decline code weights (some codes are more common)
const DECLINE_CODE_WEIGHTS = [
  25, // D01 Insufficient Funds (most common)
  8,  // D02 Expired Card
  15, // D03 Do Not Honor
  5,  // D04 Invalid Card Number
  2,  // D05 Stolen Card
  10, // D06 Processor Decline
  8,  // D07 Exceeds Withdrawal Limit
  2,  // D08 Lost Card
  7,  // D09 CVV Mismatch
  4,  // D10 Restricted Card
  6,  // D11 Suspected Fraud
  3,  // D12 Authentication Required
  2,  // D13 Invalid Transaction
  2,  // D14 Network Unavailable
  1,  // D15 Currency Not Supported
];

function generateTransactions(): Transaction[] {
  const transactions: Transaction[] = [];
  const endDate = new Date('2026-02-22');
  const startDate = new Date('2026-01-24');
  const dayCount = 30;

  for (let day = 0; day < dayCount; day++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + day);
    const dateStr = date.toISOString().split('T')[0];

    // 15-25 transactions per day to get 500+ total
    const txPerDay = 17 + Math.floor(random() * 9);

    for (let i = 0; i < txPerDay; i++) {
      const country = weightedPick(COUNTRIES, COUNTRY_WEIGHTS);
      const processor = pick(COUNTRY_PROCESSORS[country]);
      const cardBrand = weightedPick(CARD_BRANDS, CARD_BRAND_WEIGHTS);
      const currency = CURRENCIES[country];

      // Amount ranges by currency
      let amount: number;
      switch (currency) {
        case 'MXN': amount = 50 + Math.floor(random() * 15000); break;
        case 'COP': amount = 10000 + Math.floor(random() * 2000000); break;
        case 'GTQ': amount = 25 + Math.floor(random() * 5000); break;
        default: amount = 10 + Math.floor(random() * 500);
      }

      // Approval rate: 65-75% overall, with some daily variance
      const dailyApprovalVariance = (random() - 0.5) * 0.1;
      const isApproved = random() < (0.70 + dailyApprovalVariance);

      // Add time component to date
      const hour = Math.floor(random() * 24);
      const minute = Math.floor(random() * 60);
      const second = Math.floor(random() * 60);
      const fullDate = `${dateStr}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`;

      let declineCode: string | null = null;
      let declineReason: string | null = null;

      if (!isApproved) {
        const codes = DECLINE_CODES.map(dc => dc.code);
        declineCode = weightedPick(codes, DECLINE_CODE_WEIGHTS);
        const codeInfo = DECLINE_CODES.find(dc => dc.code === declineCode);
        declineReason = codeInfo?.name ?? 'Unknown';
      }

      transactions.push({
        id: `TXN-${String(transactions.length + 1).padStart(6, '0')}`,
        date: fullDate,
        amount,
        currency,
        country,
        processor,
        cardBrand,
        cardLast4: String(1000 + Math.floor(random() * 9000)),
        status: isApproved ? 'approved' : 'declined',
        declineCode,
        declineReason,
        merchantCategory: pick(MERCHANT_CATEGORIES),
        isRecurring: random() < 0.15,
      });
    }
  }

  return transactions.sort((a, b) => b.date.localeCompare(a.date));
}

// Generate dataset once
export const transactions: Transaction[] = generateTransactions();

// Filter transactions
export function filterTransactions(txns: Transaction[], filters: FilterState): Transaction[] {
  return txns.filter(tx => {
    if (filters.countries.length > 0 && !filters.countries.includes(tx.country)) return false;
    if (filters.processors.length > 0 && !filters.processors.includes(tx.processor)) return false;
    if (filters.cardBrands.length > 0 && !filters.cardBrands.includes(tx.cardBrand)) return false;
    if (filters.status !== 'all' && tx.status !== filters.status) return false;
    if (filters.dateRange) {
      const txDate = tx.date.split('T')[0];
      if (txDate < filters.dateRange.start || txDate > filters.dateRange.end) return false;
    }
    return true;
  });
}

// Compute daily metrics
export function computeDailyMetrics(txns: Transaction[]): DailyMetrics[] {
  const byDay = new Map<string, Transaction[]>();

  txns.forEach(tx => {
    const day = tx.date.split('T')[0];
    if (!byDay.has(day)) byDay.set(day, []);
    byDay.get(day)!.push(tx);
  });

  return Array.from(byDay.entries())
    .map(([date, dayTxns]) => {
      const approved = dayTxns.filter(t => t.status === 'approved').length;
      const declined = dayTxns.filter(t => t.status === 'declined').length;
      const total = dayTxns.length;
      return {
        date,
        total,
        approved,
        declined,
        approvalRate: total > 0 ? (approved / total) * 100 : 0,
        declineRate: total > 0 ? (declined / total) * 100 : 0,
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

// Compute decline code distribution
export function computeDeclineDistribution(txns: Transaction[]): { code: string; name: string; count: number; percentage: number }[] {
  const declined = txns.filter(t => t.status === 'declined');
  const codeMap = new Map<string, number>();

  declined.forEach(tx => {
    if (tx.declineCode) {
      codeMap.set(tx.declineCode, (codeMap.get(tx.declineCode) || 0) + 1);
    }
  });

  const total = declined.length;
  return Array.from(codeMap.entries())
    .map(([code, count]) => {
      const codeInfo = DECLINE_CODES.find(dc => dc.code === code);
      return {
        code,
        name: codeInfo?.name ?? 'Unknown',
        count,
        percentage: total > 0 ? (count / total) * 100 : 0,
      };
    })
    .sort((a, b) => b.count - a.count);
}

// Compute country breakdown
export function computeCountryBreakdown(txns: Transaction[]) {
  const countries: Country[] = ['Mexico', 'Colombia', 'Guatemala'];
  return countries.map(country => {
    const countryTxns = txns.filter(t => t.country === country);
    const approved = countryTxns.filter(t => t.status === 'approved').length;
    const declined = countryTxns.filter(t => t.status === 'declined').length;
    return {
      country,
      total: countryTxns.length,
      approved,
      declined,
      approvalRate: countryTxns.length > 0 ? (approved / countryTxns.length) * 100 : 0,
    };
  });
}

// Compute processor metrics
export function computeProcessorMetrics(txns: Transaction[]): ProcessorMetrics[] {
  const processors: Processor[] = ['Prosa', 'Credibanco', 'Visanet', 'Kushki'];
  return processors.map(processor => {
    const pTxns = txns.filter(t => t.processor === processor);
    const approved = pTxns.filter(t => t.status === 'approved').length;
    const declined = pTxns.filter(t => t.status === 'declined').length;
    const total = pTxns.length;
    const avgAmount = total > 0 ? pTxns.reduce((s, t) => s + t.amount, 0) / total : 0;

    // Top decline codes for this processor
    const declineCodes = new Map<string, number>();
    pTxns.filter(t => t.status === 'declined').forEach(t => {
      if (t.declineCode) {
        declineCodes.set(t.declineCode, (declineCodes.get(t.declineCode) || 0) + 1);
      }
    });

    const topDeclineCodes = Array.from(declineCodes.entries())
      .map(([code, count]) => ({ code, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      processor,
      total,
      approved,
      declined,
      approvalRate: total > 0 ? (approved / total) * 100 : 0,
      avgAmount,
      topDeclineCodes,
    };
  }).filter(p => p.total > 0);
}

// Anomaly detection
export function detectAnomalies(dailyMetrics: DailyMetrics[]): AnomalyDay[] {
  const rates = dailyMetrics.map(d => d.declineRate);
  const mean = rates.reduce((a, b) => a + b, 0) / rates.length;
  const stdDev = Math.sqrt(rates.reduce((s, r) => s + (r - mean) ** 2, 0) / rates.length);

  return dailyMetrics.map(d => ({
    date: d.date,
    declineRate: d.declineRate,
    expectedRate: mean,
    deviation: stdDev > 0 ? (d.declineRate - mean) / stdDev : 0,
    isAnomaly: Math.abs(d.declineRate - mean) > 2 * stdDev,
  }));
}

// Summary stats
export function computeSummary(txns: Transaction[]) {
  const total = txns.length;
  const approved = txns.filter(t => t.status === 'approved').length;
  const declined = txns.filter(t => t.status === 'declined').length;
  const approvalRate = total > 0 ? (approved / total) * 100 : 0;

  // Top decline reason
  const distribution = computeDeclineDistribution(txns);
  const topDecline = distribution[0] || { name: 'N/A', count: 0, percentage: 0 };

  // Total volume
  const totalVolume = txns.reduce((s, t) => s + t.amount, 0);

  return {
    total,
    approved,
    declined,
    approvalRate,
    topDecline,
    totalVolume,
  };
}
