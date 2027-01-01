import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveEnforcementBadge } from '../enforcement';

test('returns null when enforced_by is absent', () => {
  assert.equal(resolveEnforcementBadge(undefined), null);
  assert.equal(resolveEnforcementBadge(''), null);
});

test('maps server enforcement to success semantic state and locale key', () => {
  assert.deepEqual(resolveEnforcementBadge('server'), {
    color: 'success',
    labelId: 'enterprise.plugins.enforcedServer',
    hintId: null
  });
});

test('maps gateway_bypassed to warning semantic state with bypassed hint', () => {
  assert.deepEqual(resolveEnforcementBadge('gateway_bypassed'), {
    color: 'warning',
    labelId: 'enterprise.plugins.enforcedBypassed',
    hintId: 'enterprise.plugins.bypassedHint'
  });
});
