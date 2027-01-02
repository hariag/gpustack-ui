import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { InstanceTypeItem } from '../config/types';
import { quoteSet, quoteTarget } from '../utils/quote-target';

function row(ids: string[], acceleratable = true) {
  return {
    name: 'spec-a',
    spec: { acceleratable },
    status: { tiers: [{ candidates: ids.map((cluster) => ({ cluster })) }] }
  } as InstanceTypeItem;
}
test('pricing preserves all possible placements and deduplicates tiers', () => {
  const a = row(['3', '2', '3']);
  const b = row(['2', '3']);
  const c = row(['3', '2'], false);
  assert.deepEqual(quoteTarget(a), {
    name: 'spec-a',
    clusters: [2, 3],
    accelerated: true
  });
  assert.equal(quoteSet([a, b, c]).length, 2);
  assert.deepEqual(quoteSet([a, b, c]), quoteSet([c, b, a]));
  assert.notDeepEqual(quoteTarget(a), quoteTarget(row(['2'])));
});
test('a missing or malformed candidate never produces a partial price', () => {
  for (const ids of [
    [],
    [''],
    ['2', '0'],
    ['-1'],
    ['3', 'nan'],
    ['1.4'],
    ['2', '9007199254740993'],
    Array.from({ length: 129 }, (_, i) => String(i + 1))
  ]) {
    assert.deepEqual(quoteSet([row(ids)]), []);
  }
});
