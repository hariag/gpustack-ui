import type {
  BillingExchangeRate,
  BillingSummary,
  BillingValuation,
  BillingValue,
  QuoteCode,
  TrialRequest
} from '@/services/enterprise/apis';
import Decimal from 'decimal.js';

export const quoteCodes: QuoteCode[] = ['USD', 'JPY', 'KRW', 'EUR'];
export const currencies = ['CNY', ...quoteCodes] as const;
type Currency = (typeof currencies)[number];
type Value = BillingValue | null | undefined;

const DecimalMoney = Decimal.clone({
  precision: 64,
  rounding: Decimal.ROUND_HALF_UP
});
const byLanguage = new Map<string, Currency>([
  ['zh', 'CNY'],
  ['en', 'USD'],
  ['ja', 'JPY'],
  ['ko', 'KRW']
]);
export const currencyOf = (locale: string): Currency =>
  byLanguage.get(locale.trim().toLowerCase().split(/[-_]/)[0]) ?? 'CNY';

const localeOf = {
  CNY: 'zh-CN',
  USD: 'en-US',
  JPY: 'ja-JP',
  KRW: 'ko-KR',
  EUR: 'en-US'
};
const names = { CNY: '元', USD: 'USD', JPY: '円', KRW: '원', EUR: 'EUR' };
export function unitOf(currency: string, locale: string): string {
  const home = currencyOf(locale);
  return currency === home ? names[home] : currency;
}

function decimal(value: Value) {
  if (
    value == null ||
    !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d{1,3})?$/.test(String(value))
  )
    return null;
  const n = new DecimalMoney(value);
  return n.isFinite() && Math.abs(n.e) <= 100 ? n : null;
}

const digits = new Map<string, number>();
const separators = new Map<string, Intl.NumberFormat>();
function minorDigits(code: string) {
  if (!/^[A-Z]{3}$/.test(code)) return 2;
  if (!digits.has(code))
    digits.set(
      code,
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: code
      }).resolvedOptions().minimumFractionDigits ?? 2
    );
  return digits.get(code) ?? 2;
}

// Apply ISO minor units to totals. Keep fractional unit prices and tiny
// nonzero inference charges visible. Never convert a ledger string to Number.
export function numericAmount(
  amount: Value,
  code: string,
  locale: string,
  unit = false
) {
  const v = decimal(amount);
  if (!v) return '—';
  const min = minorDigits(code);
  let places = min;
  if (unit) places = Math.max(min, Math.min(12, v.decimalPlaces()));
  if (!v.isZero() && v.e < -min) {
    places = Math.max(places, Math.min(v.decimalPlaces(), 3 - v.e));
  }
  const [integer, fraction] = v.abs().toFixed(places).split('.');
  const tag = localeOf[currencyOf(locale)];
  if (!separators.has(tag))
    separators.set(
      tag,
      new Intl.NumberFormat(tag, { maximumFractionDigits: 0 })
    );
  const grouped = separators.get(tag)!.format(BigInt(integer));
  return (v.lt(0) ? '-' : '') + grouped + (fraction ? '.' + fraction : '');
}
export function amountLabel(
  value: Value,
  code: string,
  locale: string,
  unit = false
): string {
  const number = numericAmount(value, code, locale, unit);
  if (number === '—') return number;
  const name = unitOf(code, locale);
  return name === code
    ? [code, number].filter(Boolean).join(' ')
    : number + name;
}

export function quoteAmount(
  value: Value,
  from: string,
  to: string,
  revision?: BillingExchangeRate
): string | undefined {
  const n = decimal(value);
  if (!n) return;
  if (from === to || n.isZero()) return n.toFixed();
  const a = decimal(revision?.rates?.[from as Currency]);
  const b = decimal(revision?.rates?.[to as Currency]);
  if (!a?.gt(0) || !b?.gt(0)) return;
  return n.times(a).div(b).toDecimalPlaces(20).toFixed();
}

// This function deliberately has no way to obtain a live quote. A historical
// amount is read from its own snapshot, or stays in the contract currency.
export function postedAmount(
  value: Value,
  source: string,
  locale: string,
  snapshot?: BillingValuation | null,
  unit = false
) {
  const target = currencyOf(locale);
  const equivalent = (unit ? snapshot?.unit_prices : snapshot?.amounts)?.[
    target
  ];
  const available = source === target || decimal(equivalent) != null;
  return {
    value: available && target !== source ? equivalent : value,
    code: available ? target : source,
    missing: !snapshot || Boolean(snapshot.without_fx) || !available
  };
}

export function localizedTotals(
  summary: BillingSummary | null,
  locale: string
) {
  const amounts = Object.entries(summary?.by_currency ?? {});
  const target = currencyOf(locale);
  const value = summary?.fx_snapshot?.amounts?.[target];
  const empty = summary?.line_item_count === 0;
  const mixed = amounts.length > 1;
  const original = summary?.currency || target;
  const converted = decimal(value) != null;
  const missing = Boolean(
    summary &&
    !empty &&
    (!summary.fx_snapshot || summary.fx_snapshot.without_fx || !converted)
  );
  const currency = converted || empty ? target : original;
  const total = converted ? value : mixed ? undefined : summary?.total_amount;
  const series = Object.entries(summary?.fx_by_meter ?? {});
  const useSeries =
    converted &&
    series.length > 0 &&
    Object.keys(summary?.by_meter_type ?? {}).every((key) =>
      Object.prototype.hasOwnProperty.call(summary?.fx_by_meter ?? {}, key)
    ) &&
    series.every(([, v]) => decimal(v?.amounts?.[target]) != null);
  return {
    amounts,
    mixed,
    missing,
    currency,
    count: summary?.line_item_count,
    amount: numericAmount(total, currency, locale),
    unit: mixed && !converted ? '' : unitOf(currency, locale),
    incompleteMeters: mixed && !useSeries,
    meterCurrency: useSeries || empty ? target : original,
    meters: useSeries
      ? Object.fromEntries(series.map(([key, fx]) => [key, fx.amounts[target]]))
      : mixed
        ? undefined
        : summary?.by_meter_type
  };
}

// User-selected preview prices have an 8-place input limit on the server.
// If any price would be lost or overflow, keep the complete original quote.
export function convertTrial(
  request: TrialRequest,
  to: string,
  rate?: BillingExchangeRate
): TrialRequest {
  if (request.currency === to || !rate) return request;
  let valid = true;
  function converted(v: BillingValue): BillingValue {
    const n = decimal(quoteAmount(v, request.currency, to, rate));
    const rounded = n?.toDecimalPlaces(8);
    if (
      !rounded ||
      rounded.abs().gte('1e12') ||
      (rounded.isZero() && !decimal(v)?.isZero())
    ) {
      valid = false;
      return v;
    }
    return rounded.toFixed();
  }
  const result = {
    ...request,
    currency: to,
    monthly_fee:
      request.monthly_fee == null
        ? request.monthly_fee
        : converted(request.monthly_fee),
    items: request.items.map((item) => ({
      ...item,
      unit_price: converted(item.unit_price),
      peak: item.peak
        ? { ...item.peak, unit_price: converted(item.peak.unit_price) }
        : item.peak
    }))
  };
  return valid ? result : request;
}
