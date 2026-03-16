import { CURRENCY_SYMBOLS, type Currency } from '../types/crypto';

export function formatPrice(n: number | null | undefined, currency: Currency = 'usd', compact = false): string {
  if (n == null) return '—';
  const sym = CURRENCY_SYMBOLS[currency];

  if (compact) {
    const abs = Math.abs(n);
    if (abs >= 1e12) return `${sym}${(n / 1e12).toFixed(2)}T`;
    if (abs >= 1e9) return `${sym}${(n / 1e9).toFixed(2)}B`;
    if (abs >= 1e6) return `${sym}${(n / 1e6).toFixed(2)}M`;
    if (abs >= 1e3) return `${sym}${(n / 1e3).toFixed(1)}K`;
  }

  if (n > 0 && n < 0.01) return `${sym}${n.toFixed(6)}`;
  if (n > 0 && n < 1) return `${sym}${n.toFixed(4)}`;

  return `${sym}${n.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPercent(n: number | null | undefined): string {
  if (n == null) return '—';
  const sign = n >= 0 ? '+' : '';
  return `${sign}${n.toFixed(2)}%`;
}

export function downsampleArray(arr: number[], targetLen = 30): number[] {
  if (arr.length <= targetLen) return arr;
  const step = Math.max(1, Math.floor(arr.length / targetLen));
  return arr.filter((_, i) => i % step === 0);
}
