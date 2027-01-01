import type { BillingSummary } from '@/services/enterprise/apis';

export interface MeterChartData {
  pieData: Array<{ name: string; value: number }>;
  xAxisData: string[];
  barValues: number[];
}

export function buildMeterChartData(
  byMeterType: Record<string, string | number> | null | undefined
): MeterChartData {
  const entries = Object.entries(byMeterType || {});
  const xAxisData = entries.map(([key]) => key);
  const barValues = entries.map(([, val]) => Number(val) || 0);
  const pieData = entries
    .map(([name, val]) => ({ name, value: Number(val) || 0 }))
    .filter((item) => item.value > 0);
  return { pieData, xAxisData, barValues };
}

export function formatCurrencyAmount(
  amount: string | number | null | undefined,
  currency?: string | null
): string {
  if (amount == null) return '—';
  const value = displayAmount(amount);
  return currency ? `${currency} ${value}` : value;
}

// Preserve sub-cent charges and decimal strings beyond Number.MAX_SAFE_INTEGER.
export function displayAmount(amount: string | number | null | undefined) {
  if (amount == null || amount === '') return '—';
  const raw = String(amount);
  const parts = /^([+-]?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(raw);
  if (!parts) return raw;
  const exponent = Number(parts[4] || 0);
  if (Math.abs(exponent) > 100) return raw;
  const digits = parts[2] + (parts[3] || '');
  const point = parts[2].length + exponent;
  const integer = (point <= 0 ? '0' : digits.slice(0, point).padEnd(point, '0'))
    .replace(/^0+(?=\d)/, '')
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const fraction = (
    '0'.repeat(Math.max(0, -point)) + digits.slice(Math.max(0, point))
  )
    .replace(/0+$/, '')
    .padEnd(2, '0');
  return `${parts[1]}${integer}.${fraction}`;
}

// The API groups all line items, but limits the total and meter series to
// summary.currency. No implicit conversion or addition across currencies.
export function billingTotals(summary: BillingSummary | null) {
  const amounts = Object.entries(summary?.by_currency || {});
  const currency = summary?.currency;
  return {
    amounts,
    currency,
    amount: displayAmount(summary?.total_amount),
    count: summary?.line_item_count,
    mixed: amounts.length > 1
  };
}
