import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateFull(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function severityColor(severity: string): string {
  switch (severity) {
    case 'critical': return 'text-red-400 bg-red-400/10 border-red-400/20';
    case 'high': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
    case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    case 'low': return 'text-green-400 bg-green-400/10 border-green-400/20';
    default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
  }
}

export function categoryColor(category: string): string {
  switch (category) {
    case 'issuer': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    case 'network': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
    case 'processor': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
    case 'fraud': return 'text-red-400 bg-red-400/10 border-red-400/20';
    case 'cardholder': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
  }
}

export function statusColor(status: string): string {
  return status === 'approved'
    ? 'text-emerald-400 bg-emerald-400/10'
    : 'text-red-400 bg-red-400/10';
}

export function countryFlag(country: string): string {
  switch (country) {
    case 'Mexico': return '🇲🇽';
    case 'Colombia': return '🇨🇴';
    case 'Guatemala': return '🇬🇹';
    default: return '🌎';
  }
}
