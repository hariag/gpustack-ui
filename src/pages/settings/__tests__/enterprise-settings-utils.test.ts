import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildIpTestPayload,
  formatLeaseCountdown,
  parseAlertJson
} from '../enterprise-utils';

test('formatLeaseCountdown returns remaining whole seconds clamped at 0', () => {
  const base = Date.UTC(2027, 0, 1, 0, 0, 0);
  assert.equal(formatLeaseCountdown('2027-01-01T00:00:25Z', base), '25s');
  assert.equal(formatLeaseCountdown('2026-12-31T23:59:50Z', base), '0s');
  assert.equal(formatLeaseCountdown(null, base), '-');
  assert.equal(formatLeaseCountdown('invalid', base), '-');
});

test('buildIpTestPayload attaches only the relevant scope identifier', () => {
  assert.deepEqual(buildIpTestPayload('10.0.0.1', 'platform'), {
    ip: '10.0.0.1'
  });
  assert.deepEqual(buildIpTestPayload(' 10.0.0.1 ', 'organization', 4), {
    ip: '10.0.0.1',
    org_id: 4
  });
  assert.deepEqual(buildIpTestPayload('10.0.0.1', 'api_key', 9), {
    ip: '10.0.0.1',
    api_key_id: 9
  });
  assert.deepEqual(buildIpTestPayload('10.0.0.1', 'model_route', 12), {
    ip: '10.0.0.1',
    route_id: 12
  });
});

test('parseAlertJson validates JSON objects and distinguishes empty optional fields', () => {
  assert.deepEqual(parseAlertJson('', { allowEmpty: true }), {
    ok: true,
    value: undefined
  });
  assert.deepEqual(parseAlertJson('  ', { allowEmpty: false }), {
    ok: true,
    value: {}
  });
  assert.deepEqual(parseAlertJson('{"threshold": 90}'), {
    ok: true,
    value: { threshold: 90 }
  });
  assert.equal(parseAlertJson('[1,2,3]').ok, false);
  assert.equal(parseAlertJson('{bad').ok, false);
});
