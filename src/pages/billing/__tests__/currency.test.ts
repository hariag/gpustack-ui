import type {
  BillingSummary,
  BillingValuation
} from '@/services/enterprise/apis';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  amountLabel,
  convertTrial,
  currencyOf,
  localizedTotals,
  postedAmount,
  quoteAmount
} from '../currency';
import { demoScenario } from '../tariffs';

const v2 = {
  id: 2,
  effective_at: '2027-01-01T00:00:00Z',
  rates: { CNY: '1', USD: '7', EUR: '8', JPY: '0.05', KRW: '0.005' }
};
const v3 = { ...v2, id: 3, rates: { ...v2.rates, USD: '8' } };
const snap: BillingValuation = {
  versions: [2, 3],
  without_fx: 0,
  amounts: { USD: '15', CNY: '112', JPY: '2240', KRW: '22400', EUR: '14' }
};
const total: BillingSummary = {
  start_date: '2027-01-01',
  end_date: '2027-01-31',
  currency: 'CNY',
  total_amount: '112',
  by_meter_type: { model_request: '112' },
  by_currency: { CNY: '112' },
  fx_snapshot: snap,
  fx_by_meter: { model_request: snap },
  line_item_count: 2
};

test('locale selects the display currency with a fixed CNY fallback', () => {
  assert.deepEqual(
    ['zh-CN', 'en-US', 'ja-JP', 'ko_KR', 'invalid', ''].map(currencyOf),
    ['CNY', 'USD', 'JPY', 'KRW', 'CNY', 'CNY']
  );
  assert.deepEqual(
    ['zh-CN', 'en-US', 'ja-JP', 'ko-KR'].map((tag) =>
      amountLabel('1234.555', currencyOf(tag), tag)
    ),
    ['1,234.56元', 'USD 1,234.56', '1,235円', '1,235원']
  );
  assert.equal(amountLabel('990', 'CNY', 'ko-KR'), 'CNY 990.00');
  assert.equal(amountLabel('-0', 'USD', 'en-US'), 'USD 0.00');
  assert.equal(amountLabel('', 'CNY', 'zh-CN'), '—');
  assert.equal(amountLabel('NaN', 'CNY', 'zh-CN'), '—');
  assert.equal(amountLabel('1e999', 'USD', 'en-US'), '—');
});
test('no binary rounding of ledger values or loss of low-cost model calls', () => {
  assert.equal(
    amountLabel('1234567890123456789.125', 'USD', 'en-US'),
    'USD 1,234,567,890,123,456,789.13'
  );
  assert.equal(amountLabel('3e-8', 'CNY', 'zh-CN'), '0.00000003元');
  assert.equal(amountLabel('-0.00002', 'JPY', 'ja-JP'), '-0.00002円');
  assert.equal(amountLabel('3.00100001', 'KRW', 'ko-KR', true), '3.00100001원');
  assert.equal(amountLabel('0.492', 'JPY', 'ja-JP'), '0.492円');
});
test('one CNY-based cross conversion with no fabricated fallback', () => {
  assert.equal(quoteAmount('56', 'CNY', 'USD', v2), '8');
  assert.equal(quoteAmount('56', 'CNY', 'USD', v3), '7');
  assert.equal(quoteAmount('1', 'EUR', 'JPY', v2), '160');
  assert.equal(quoteAmount('1', 'JPY', 'KRW', v3), '10');
  assert.equal(quoteAmount('1', 'CNY', 'USD'), undefined);
  assert.equal(quoteAmount('1', 'GBP', 'USD', v3), undefined);
  assert.equal(
    quoteAmount('1', 'CNY', 'USD', { ...v3, rates: { ...v3.rates, USD: '0' } }),
    undefined
  );
  assert.equal(quoteAmount('1', 'USD', 'USD'), '1');
});
test('historical prices, invoices, chart and totals read settled values irrespective of current rates', () => {
  assert.deepEqual(postedAmount('112', 'CNY', 'en-US', snap), {
    code: 'USD',
    value: '15',
    missing: false
  });
  assert.deepEqual(postedAmount('112', 'CNY', 'en-US', null), {
    code: 'CNY',
    value: '112',
    missing: true
  });
  assert.deepEqual(postedAmount('112', 'CNY', 'en-US', snap, true), {
    code: 'CNY',
    value: '112',
    missing: true
  });
  assert.equal(
    postedAmount(
      '7',
      'CNY',
      'en-US',
      { ...snap, unit_prices: { USD: '1' } },
      true
    ).value,
    '1'
  );
  const us = localizedTotals(total, 'en-US');
  assert.equal(us.amount, '15.00');
  assert.equal(us.unit, 'USD');
  assert.deepEqual(us.meters, { model_request: '15' });
  assert.equal(localizedTotals(total, 'ko-KR').amount, '22,400');
  assert.equal(localizedTotals(total, 'ja-JP').unit, '円');
  assert.equal(localizedTotals(total, 'zh-CN').unit, '元');
  assert.equal(localizedTotals(null, 'en-US').amount, '—');
});
test('mixed currency never shows an incomplete equivalent as the total', () => {
  const mixed = {
    ...total,
    by_currency: { CNY: '56', USD: '7' },
    total_amount: '56'
  };
  const missing = localizedTotals({ ...mixed, fx_snapshot: null }, 'en-US');
  assert.equal(missing.missing, true);
  assert.equal(missing.unit, '');
  assert.equal(missing.meters, undefined);
  assert.equal(missing.incompleteMeters, true);
  const partial = localizedTotals(
    { ...mixed, fx_by_meter: { other: snap } },
    'en-US'
  );
  assert.equal(partial.meters, undefined);
  assert.equal(partial.incompleteMeters, true);
  assert.equal(missing.amount, '—');
  assert.equal(localizedTotals(mixed, 'en-US').amount, '15.00');
  const single = localizedTotals({ ...total, fx_snapshot: null }, 'ja-JP');
  assert.equal(single.unit, 'CNY');
  assert.equal(single.amount, '112.00');
  const empty = localizedTotals(
    {
      ...total,
      line_item_count: 0,
      total_amount: 0,
      by_currency: {},
      fx_snapshot: null
    },
    'ja-JP'
  );
  assert.equal(empty.amount, '0');
  assert.equal(empty.unit, '円');
});
test('preview conversions apply to monthly and peak rates without changing the usage, quotas or source', () => {
  const source = demoScenario('plan');
  const next = convertTrial(source, 'JPY', v2);
  assert.equal(next.currency, 'JPY');
  assert.equal(next.monthly_fee, '780');
  assert.equal(next.items[0].unit_price, '100');
  assert.equal(next.items[0].included_units, source.items[0].included_units);
  assert.equal(source.monthly_fee, 39);
  assert.deepEqual(next.events, source.events);
  const peak = convertTrial(demoScenario('peak'), 'KRW', v2);
  assert.equal(peak.items[1].peak?.unit_price, '8');
  assert.equal(peak.items[1].unit_price, '4');
  assert.equal(convertTrial(source, 'USD'), source);
  const tiny = {
    ...source,
    items: [{ ...source.items[0], unit_price: '0.00000001' }]
  };
  assert.equal(convertTrial(tiny, 'USD', v2), tiny);
});
