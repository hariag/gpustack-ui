import assert from 'node:assert/strict';
import test from 'node:test';
import type { ModelMetric, ModelMetrics } from '../../config/types';
import { runtimeQueryFailed } from '../runtime-query';

const failed = {
  available: false,
  reason: 'query_failed',
  metrics: {
    ttft: { status: 'query_error', series: [], summaries: [] },
    router: { status: 'unsupported', series: [], summaries: [] },
    encoder: { status: 'not_applicable', series: [], summaries: [] }
  }
} as unknown as ModelMetrics;
test('a failed engine query may include metrics that the model does not provide', () => {
  assert.equal(runtimeQueryFailed(failed), true);
  assert.equal(runtimeQueryFailed(undefined), false);
  assert.equal(runtimeQueryFailed({ ...failed, reason: 'restricted' }), false);
  assert.equal(runtimeQueryFailed({ ...failed, available: true }), false);
});
test('partial measurements, zeros, lower bounds and access restrictions are never hidden', () => {
  for (const data of [
    { series: [{ points: [[1, 0]] }] },
    { summaries: [{ value: 0 }] },
    { summaries: [{ value: null, lower_bound: 0.2 }] },
    { status: 'restricted' },
    { status: 'stale' },
    { status: 'available' }
  ]) {
    const metric = { ...failed.metrics.ttft, ...data } as ModelMetric;
    assert.equal(
      runtimeQueryFailed({ ...failed, metrics: { ttft: metric } }),
      false
    );
  }
});
