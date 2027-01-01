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
  const value = amount == null ? '0' : String(amount);
  return currency ? `${currency} ${value}` : value;
}
