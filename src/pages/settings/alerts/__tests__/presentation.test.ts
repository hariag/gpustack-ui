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

test('incident state and the affected resource are localized independently of the server locale', () => {
  assert.equal(alertLabels('ko-KR').value('acknowledged'), '확인됨');
  assert.equal(alertLabels('ja-JP').value('resolved'), '復旧済み');
  assert.equal(
    alertLabels('ko_KR').value('host_threshold'),
    '호스트 리소스 임계값'
  );
  assert.match(alertLabels('ja-JP').value('worker_offline'), /ワーカーノード/);
});
