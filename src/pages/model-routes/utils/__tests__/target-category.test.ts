import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isDecisionOnlyRoute,
  providerTargetCategoryIssue
} from '../target-category';

const sources = [
  { value: 'deployments', providerType: 'deployments' },
  { value: 12, providerType: 'tokenflash-lb-typesafe' },
  { value: 13, providerType: 'openai' }
];
const decisionTarget = { provider_id: 12, weight: 100 };
const ordinaryTarget = { provider_id: 13, weight: 50 };

test('decision-only to combined category transition rejects a retained decision target without mutating it', () => {
  const rows = [decisionTarget];
  const before = structuredClone(rows);
  assert.equal(isDecisionOnlyRoute(['decision']), true);
  assert.equal(
    providerTargetCategoryIssue(['decision'], sources, rows),
    undefined
  );
  for (const categories of [
    ['decision', 'llm'],
    ['llm', 'decision'],
    ['llm'],
    []
  ]) {
    assert.equal(
      providerTargetCategoryIssue(categories, sources, rows),
      'incompatible'
    );
  }
  assert.deepEqual(rows, before);
  assert.equal(
    providerTargetCategoryIssue(['decision'], sources, rows),
    undefined
  );
});

test('compatible replacement and model-backed target clear the provider issue', () => {
  assert.equal(
    providerTargetCategoryIssue(['llm', 'decision'], sources, [ordinaryTarget]),
    undefined
  );
  const nativeTarget = { model_id: 12, provider_id: undefined };
  assert.equal(
    providerTargetCategoryIssue(['llm', 'decision'], sources, [nativeTarget]),
    undefined
  );
  assert.equal(
    providerTargetCategoryIssue(['llm', 'decision'], sources, []),
    undefined
  );
});

test('fallback pointers and unresolved providers cannot bypass the compatibility check', () => {
  assert.equal(
    providerTargetCategoryIssue(
      ['llm', 'decision'],
      sources,
      [ordinaryTarget],
      decisionTarget
    ),
    'incompatible'
  );
  assert.equal(
    providerTargetCategoryIssue(['llm'], [], [ordinaryTarget]),
    'unresolved'
  );
  assert.equal(
    providerTargetCategoryIssue(['llm'], [{ value: 13 }], [ordinaryTarget]),
    'unresolved'
  );
  assert.equal(
    providerTargetCategoryIssue(['llm'], sources, [], { provider_id: 99 }),
    'unresolved'
  );
  assert.equal(
    providerTargetCategoryIssue(['llm'], sources, [
      { provider_id: 99 },
      decisionTarget
    ]),
    'incompatible'
  );
  assert.equal(
    providerTargetCategoryIssue(['decision'], [], [decisionTarget]),
    undefined
  );
});

test('stored mixed categories cannot retain a decision service as a target or fallback', () => {
  // A saved route can contain combinations not offered by the picker.
  for (const categories of [
    ['decision', 'embedding'],
    ['video', 'decision'],
    ['decision', 'unknown']
  ]) {
    assert.equal(isDecisionOnlyRoute(categories), false);
    assert.equal(
      providerTargetCategoryIssue(categories, sources, [decisionTarget]),
      'incompatible'
    );
    assert.equal(
      providerTargetCategoryIssue(
        categories,
        sources,
        [ordinaryTarget],
        decisionTarget
      ),
      'incompatible'
    );
    assert.equal(
      providerTargetCategoryIssue(categories, [], [ordinaryTarget]),
      'unresolved'
    );
    assert.equal(
      providerTargetCategoryIssue(categories, sources, [ordinaryTarget]),
      undefined
    );
  }
});
