import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildMeterChartData, formatCurrencyAmount } from '../billing-utils';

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
  assert.equal(formatCurrencyAmount(0, 'CNY'), 'CNY 0');
  assert.equal(formatCurrencyAmount('4.00', undefined), '4.00');
});
