import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  approximateVideoQuantity,
  videoQuantitySource
} from '../video-quantity-source';

const reported = {
  count_basis: 'upstream_reported',
  duration_basis: 'upstream_reported',
  resolution_basis: 'upstream_reported',
  count_at_limit: false,
  duration_at_limit: false
} as const;

test('historical/no-output and explicit unknown are distinct', () => {
  assert.equal(videoQuantitySource(null, true)?.summary, 'unrecorded');
  assert.equal(videoQuantitySource(undefined, false), null);
  assert.equal(
    videoQuantitySource({ ...reported, duration_basis: 'unknown' }, true)
      ?.summary,
    'incomplete'
  );
});
test('reported and distinct mixed estimates have explicit sources', () => {
  assert.equal(videoQuantitySource(reported, true)?.summary, 'reported');
  for (const basis of [
    'reported_duration_request_count',
    'request_duration_reported_count',
    'request_fallback'
  ] as const) {
    const result = videoQuantitySource(
      { ...reported, duration_basis: basis },
      true
    );
    assert.equal(result?.summary, 'estimated');
    assert.equal(result?.fields[1].basis, basis);
  }
});
test('storage limit is not a physical measurement or a changed source', () => {
  const x = videoQuantitySource({ ...reported, count_at_limit: true }, true);
  assert.equal(x?.summary, 'reported');
  assert.deepEqual(x?.limits, ['countLimit']);
});

test('incomplete legacy payload must not be displayed as reported', () => {
  const malformed = {
    ...reported,
    duration_basis: undefined
  } as unknown as typeof reported;
  assert.equal(videoQuantitySource(malformed, true)?.summary, 'unrecorded');
});

test('large quantities never imply exact digits beyond browser precision', () => {
  const approx = approximateVideoQuantity;
  assert.equal(approx(2, 'count'), undefined);
  assert.equal(approx(12.34, 'seconds'), undefined);
  assert.equal(approx(null, 'seconds'), undefined);
  assert.equal(approx(Number.MAX_SAFE_INTEGER, 'count'), undefined);
  assert.equal(approx(2 ** 63, 'count'), '≈9.22e18');
  assert.equal(approx(2 ** 63 / 1000, 'seconds'), '≈9.22e15');
});
