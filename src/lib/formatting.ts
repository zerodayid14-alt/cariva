// Formatting utilities - no dependencies on other modules

export type NumericLike = number | string;

export function toNumber(value?: NumericLike | null): number {
  if (value === null || value === undefined) return 0;
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

/**
 * Format price to Indonesian Rupiah format
 */
export function formatPrice(amount: NumericLike): string {
  const num = toNumber(amount);
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
}

/**
 * Format number with Indonesian locale
 */
export function formatNumber(amount: NumericLike): string {
  const num = toNumber(amount);
  return new Intl.NumberFormat('id-ID').format(num);
}

/**
 * Format mileage with KM suffix
 */
export function formatMileage(mileage?: NumericLike | null): string {
  if (!mileage) return 'Baru';
  return `${formatNumber(mileage)} KM`;
}
