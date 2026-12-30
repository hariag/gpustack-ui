// A missing reading is distinct from a measured zero. Keep very short runs visible.
export function formatUsageNumber(
  n: number | null | undefined,
  locale: string,
  unit = ''
) {
  if (n == null || !Number.isFinite(n)) return '—';
  const precise = (value: number) =>
    value.toLocaleString(locale, { maximumFractionDigits: 2 });
  return `${n > 0 && n < 0.01 ? '<' + precise(0.01) : precise(n)}${unit}`;
}
