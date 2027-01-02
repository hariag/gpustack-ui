import type { HAStatus, ServerReplicaInfo } from '@/services/enterprise/apis';
import assert from 'node:assert/strict';
import test from 'node:test';
import { describeHA, haLabels } from '../presentation';

function replica(instance_id: string, status: string): ServerReplicaInfo {
  return {
    instance_id,
    status,
    hostname: 'node-1',
    coordinator: 'local',
    role: 'leader',
    db_ready: true,
    started_at: '',
    version: '1.0.0',
    last_heartbeat_at: ''
  };
}

const local: HAStatus = {
  mode: 'local',
  coordinator: 'local',
  is_distributed: false,
  instance_id: 'current',
  role: 'leader',
  replicas: [replica('old', 'stale'), replica('current', 'online')]
};

test('local HA separates stale records from the current replica without reordering API data', () => {
  const summary = describeHA(local, haLabels('zh-CN'));
  assert.equal(summary.mode, '单机模式');
  assert.equal(summary.coordinator, '本地协调');
  assert.equal(summary.primary, 'node-1');
  assert.deepEqual([summary.online, summary.stale], [1, 1]);
  assert.equal(summary.replicas[0].instance_id, 'current');
  assert.equal(local.replicas[0].instance_id, 'old');
});

test('a distributed standby uses the lease and never promotes itself when the lease is missing', () => {
  const status = {
    ...local,
    is_distributed: true,
    mode: 'active-passive',
    role: 'standby',
    coordinator: 'postgres'
  };
  const en = haLabels('en-US');
  const summary = describeHA(status, en);
  assert.equal(summary.primary, undefined);
  assert.equal(summary.coordinator, 'PostgreSQL');
  assert.equal(summary.mode, 'Active–passive');
  const leader = {
    name: 'lease',
    leader_id: 'other',
    hostname: 'node-2',
    term: 11,
    acquired_at: '',
    expires_at: ''
  };
  assert.equal(describeHA({ ...status, leader }, en).primary, 'node-2');
});

test('lease and heartbeat labels distinguish primary and standby in both languages', () => {
  assert.equal(haLabels('ko-KR').primary, '기본 복제본');
  assert.equal(haLabels('ko-KR').standby, '대기 복제본');
  assert.equal(haLabels('ja-JP').stale, 'ハートビートのタイムアウト');
  assert.match(haLabels('ja-JP').confirm, /リース/);
});
