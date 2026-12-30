import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatUsageNumber } from '../format-usage-number';

test('usage readings keep real zeros and distinguish missing values', () => {
  assert.equal(formatUsageNumber(0, 'zh-CN', ' h'), '0 h');
  for (const n of [undefined, null, Infinity, NaN])
    assert.equal(formatUsageNumber(n, 'zh-CN', ' h'), '—');
});
test('labels retain exact token counts and flag tiny positive amounts', () => {
  assert.equal(formatUsageNumber(17107, 'zh-CN'), '17,107');
  assert.equal(formatUsageNumber(0.001, 'zh-CN', ' h'), '<0.01 h');
  assert.equal(formatUsageNumber(0.004, 'tr-TR'), '<0,01');
  assert.equal(formatUsageNumber(1.234, 'zh-CN'), '1.23');
});
