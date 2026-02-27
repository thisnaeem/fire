import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  value: number, 
  currency: string = 'PKR', 
  system: 'western' | 'southAsian' = 'southAsian'
) {
  const locales: Record<string, string> = {
    'PKR': 'en-PK',
    'USD': 'en-US',
    'EUR': 'de-DE',
    'GBP': 'en-GB',
    'INR': 'en-IN'
  };

  if (system === 'southAsian') {
    // Custom South Asian formatting
    if (value >= 1000000000) return `${(value / 1000000000).toFixed(2)} Arab`;
    if (value >= 10000000) return `${(value / 10000000).toFixed(2)} Crore`;
    if (value >= 100000) return `${(value / 100000).toFixed(2)} Lakh`;
    
    return new Intl.NumberFormat(locales[currency] || 'en-PK', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(value);
  } else {
    // Western formatting
    if (value >= 1000000000) return `${(value / 1000000000).toFixed(2)}B`;
    if (value >= 1000000) return `${(value / 1000000).toFixed(2)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(2)}K`;

    return new Intl.NumberFormat(locales[currency] || 'en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(value);
  }
}

export function formatCompact(value: number, system: 'western' | 'southAsian' = 'southAsian') {
  if (system === 'southAsian') {
    if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}A`;
    if (value >= 10000000) return `${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(1)}L`;
    if (value >= 1000) return `${(value / 1000).toFixed(1)}H`;
    return value.toString();
  } else {
    if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
    return value.toString();
  }
}
