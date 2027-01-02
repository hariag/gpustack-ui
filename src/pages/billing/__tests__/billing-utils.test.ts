import assert from 'node:assert/strict';
import { test } from 'node:test';
import { billingLabel, reportLabel } from '../billing-labels';
import {
  billingTotals,
  buildMeterChartData,
  displayAmount,
  formatCurrencyAmount
} from '../billing-utils';

test('buildMeterChartData converts summary map to PieChart and BarChart structures', () => {
  const result = buildMeterChartData({
    prompt_token: '12.50',
    completion_token: '7.25',
    gpu_instance_hour: '0'
  });
  assert.deepEqual(result.pieData, [
    { name: 'prompt_token', value: 12.5 },
    { name: 'completion_token', value: 7.25 }
  ]);
  assert.deepEqual(result.xAxisData, [
    'prompt_token',
    'completion_token',
    'gpu_instance_hour'
  ]);
  assert.deepEqual(result.barValues, [12.5, 7.25, 0]);
});

test('formatCurrencyAmount formats with optional currency prefix cleanly', () => {
  assert.equal(formatCurrencyAmount('12.50', 'USD'), 'USD 12.50');
  assert.equal(formatCurrencyAmount(0, 'CNY'), 'CNY 0.00');
  assert.equal(formatCurrencyAmount('120.25000000', 'CNY'), 'CNY 120.25');
  assert.equal(formatCurrencyAmount('0.00000001', 'CNY'), 'CNY 0.00000001');
  assert.equal(
    formatCurrencyAmount('100000.01700000', 'EUR'),
    'EUR 100,000.017'
  );
  assert.equal(formatCurrencyAmount('4.00', undefined), '4.00');
});

test('meter labels, grouping controls and reserved values are localized without altering names', () => {
  assert.equal(billingLabel('zh-CN')('meter_type'), '计费项');
  assert.equal(billingLabel('en-US')('api_key'), 'API key');
  assert.equal(
    reportLabel('meter_type', 'token_cached_prompt', 'zh-CN'),
    '缓存输入词元'
  );
  assert.equal(reportLabel('api_key', 'session', 'zh-CN'), '会话访问');
  assert.equal(reportLabel('model', 'some_model_1b', 'zh-CN'), 'some_model_1b');
  assert.equal(reportLabel('model', 'session', 'zh-CN'), 'session');
});

test('amounts retain sub-cent and large exact values, and missing data is distinct from zero', () => {
  assert.equal(displayAmount('0E-12'), '0.00');
  assert.equal(displayAmount('9.12E-7'), '0.000000912');
  assert.equal(
    displayAmount('1234567891234567890.0100040000'),
    '1,234,567,891,234,567,890.010004'
  );
  assert.equal(displayAmount('-5.5'), '-5.50');
  assert.equal(displayAmount(undefined), '—');
  assert.equal(displayAmount(0), '0.00');
});

test('the primary spend and meter series never absorb other currencies', () => {
  const data = billingTotals({
    start_date: '2027-01-01',
    end_date: '2027-01-03',
    currency: 'EUR',
    total_amount: '0.123456',
    by_meter_type: { token_prompt: '0.123456' },
    by_currency: { EUR: '0.123456', USD: '720.00' },
    line_item_count: 10
  });
  assert.equal(data.amount, '0.123456');
  assert.equal(data.count, 10);
  assert.equal(data.currency, 'EUR');
  assert.equal(data.mixed, true);
  assert.deepEqual(data.amounts, [
    ['EUR', '0.123456'],
    ['USD', '720.00']
  ]);
  assert.equal(billingTotals(null).amount, '—');
});

test('billing detail headings distinguish cached inputs, requests, and settlement in Japanese and Korean', () => {
  const ja = billingLabel('ja-JP');
  const ko = billingLabel('ko-KR');
  assert.equal(ja('token_cached_prompt'), 'キャッシュヒットした入力トークン');
  assert.equal(ko('token_cached_prompt'), '캐시 적중 입력 토큰');
  assert.equal(ko('token_prompt'), '캐시 미적중 입력 토큰');
  assert.equal(ja('model_request'), '成功したリクエスト');
  assert.equal(ko('issued'), '발행됨');
  assert.equal(reportLabel('user', 'my-project', 'ko-KR'), 'my-project');
});
