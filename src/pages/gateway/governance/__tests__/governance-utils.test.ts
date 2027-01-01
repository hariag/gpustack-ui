import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  canWritePolicy,
  compactPolicyColumns,
  parseGovernanceScopeParams,
  policyUsage,
  quotaSummary,
  resolveQuotaHealth
} from '../governance-utils';

test('resolveQuotaHealth classifies utilization against warn and critical thresholds', () => {
  assert.equal(resolveQuotaHealth(40, 80, 95), 'normal');
  assert.equal(resolveQuotaHealth(80, 80, 95), 'warning');
  assert.equal(resolveQuotaHealth(95, 80, 95), 'critical');
  assert.equal(resolveQuotaHealth(120, 80, 95), 'critical');
});

test('parseGovernanceScopeParams parses valid scope_type and positive integer scope_id', () => {
  assert.deepEqual(parseGovernanceScopeParams('api_key', '42'), {
    scopeType: 'api_key',
    scopeId: 42
  });
  assert.deepEqual(parseGovernanceScopeParams('organization', 'abc'), {
    scopeType: 'organization',
    scopeId: undefined
  });
  assert.deepEqual(parseGovernanceScopeParams(null, '0'), {
    scopeType: undefined,
    scopeId: undefined
  });
});

test('summary includes every enabled policy and uses policy-specific thresholds', () => {
  const values = [0, 2, 3, 67, 91, 101].map((utilization_pct) => ({
    utilization_pct,
    warn_threshold_pct: 60,
    critical_threshold_pct: 90
  }));
  assert.deepEqual(quotaSummary(values), {
    enabled: 6,
    normal: 3,
    warning: 1,
    critical: 2
  });
});
test('usage includes reservations and caps only the rendered bar', () => {
  const values = {
    used_value: 1100,
    reserved_value: 125,
    limit_value: 1000,
    utilization_pct: 122.5
  };
  assert.deepEqual(policyUsage(values), {
    occupied: 1225,
    percent: 100,
    health: 'critical'
  });
  assert.equal(values.utilization_pct, 122.5);
});
test('org owners can edit child policies but not the platform ceiling', () => {
  assert.equal(canWritePolicy(false, 'organization'), false);
  assert.equal(canWritePolicy(true, 'organization'), true);
  assert.equal(canWritePolicy(false, 'user'), true);
});

test('group secondary policy fields only when the visible table needs it', () => {
  assert.equal(compactPolicyColumns(undefined), false);
  assert.equal(compactPolicyColumns(0), false);
  assert.equal(compactPolicyColumns(810), true);
  assert.equal(compactPolicyColumns(959), true);
  assert.equal(compactPolicyColumns(960), false);
  assert.equal(compactPolicyColumns(970), false);
  assert.equal(compactPolicyColumns(1610), false);
});
