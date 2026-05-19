/**
 * Format a numeric price as GBP per month.
 * Falls back to a dash when missing.
 */
export function formatCurrency(value: number | null | undefined, opts: { suffix?: string } = {}): string {
  if (value == null || Number.isNaN(value)) return '—';
  try {
    const formatted = new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      maximumFractionDigits: 0,
    }).format(value);
    return opts.suffix ? `${formatted} ${opts.suffix}` : formatted;
  } catch {
    return `£${Math.round(value).toLocaleString()}`;
  }
}

export function formatDate(value: string | undefined | null): string {
  if (!value) return '—';
  try {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '—';
    return new Intl.DateTimeFormat('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(d);
  } catch {
    return '—';
  }
}
