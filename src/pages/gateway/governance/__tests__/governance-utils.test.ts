import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  parseGovernanceScopeParams,
  resolveQuotaHealth
} from '../governance-utils';

test('resolveQuotaHealth classifies utilization against warn and critical thresholds', () => {
  assert.equal(resolveQuotaHealth(40, 80, 95), 'normal');
  assert.equal(resolveQuotaHealth(80, 80, 95), 'warning');
  assert.equal(resolveQuotaHealth(95, 80, 95), 'critical');
  assert.equal(resolveQuotaHealth(120, 80, 95), 'critical');
});

test('parseGovernanceScopeParams parses valid scope_type and positive integer scope_id', () => {
  assert.deepEqual(
    parseGovernanceScopeParams('api_key', '42'),
    { scopeType: 'api_key', scopeId: 42 }
  );
  assert.deepEqual(
    parseGovernanceScopeParams('organization', 'abc'),
    { scopeType: 'organization', scopeId: undefined }
  );
  assert.deepEqual(
    parseGovernanceScopeParams(null, '0'),
    { scopeType: undefined, scopeId: undefined }
  );
});
