import assert from 'node:assert/strict';
import test from 'node:test';
import { alertLabels } from '../presentation';

test('alert selectors display friendly labels without changing request values', () => {
  const keys = ['acknowledged', 'warning', 'worker_offline', 'wecom'];
  const options = alertLabels('zh-CN').options(keys);
  assert.deepEqual(
    options.map((item) => item.value),
    keys
  );
  assert.deepEqual(
    options.map((item) => item.label),
    ['已确认', '警告', '节点离线', '企业微信']
  );
  assert.equal(alertLabels('en-US').value('gpu_unhealthy'), 'GPU health');
  assert.equal(alertLabels('en-US').value('new_rule'), 'new rule');
});
