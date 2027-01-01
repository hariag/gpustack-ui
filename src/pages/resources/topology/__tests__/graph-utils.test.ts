import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  computeBlastRadius,
  computeLayeredLayout,
  groupNodesByLayer,
  parseSSEChunk,
  resolveTopologyHealthStyle,
  type TopologyGraphNode
} from '../graph-utils';

const sampleNodes: TopologyGraphNode[] = [
  {
    id: 'cluster:1',
    node_type: 'cluster',
    label: 'prod',
    health: 'healthy',
    metadata: {},
    affected_by: [],
    impacts: ['worker:1']
  },
  {
    id: 'worker:1',
    node_type: 'worker',
    label: 'node-a',
    health: 'degraded',
    metadata: {},
    affected_by: ['cluster:1'],
    impacts: ['gpu:1', 'model:1']
  },
  {
    id: 'gpu:1',
    node_type: 'gpu_device',
    label: 'H100-0',
    health: 'degraded',
    metadata: { overload_reason: 'vram >= 95%' },
    affected_by: ['worker:1'],
    impacts: ['model_instance:1']
  },
  {
    id: 'model_instance:1',
    node_type: 'model_instance',
    label: 'qwen-0',
    health: 'healthy',
    metadata: {},
    affected_by: ['gpu:1'],
    impacts: ['model:1']
  },
  {
    id: 'gpu_instance:1',
    node_type: 'gpu_instance',
    label: 'dev-box',
    health: 'healthy',
    metadata: {},
    affected_by: ['gpu:1'],
    impacts: []
  },
  {
    id: 'model:1',
    node_type: 'model',
    label: 'qwen',
    health: 'healthy',
    metadata: {},
    affected_by: ['model_instance:1'],
    impacts: ['route:1']
  },
  {
    id: 'route:1',
    node_type: 'model_route',
    label: 'qwen-route',
    health: 'healthy',
    metadata: {},
    affected_by: ['model:1'],
    impacts: []
  }
];

test('groupNodesByLayer places all 7 node types into the 6 swimlanes', () => {
  const layers = groupNodesByLayer(sampleNodes);
  assert.deepEqual(
    layers.map((l) => [l.key, l.nodes.length]),
    [
      ['cluster', 1],
      ['worker', 1],
      ['gpu_device', 1],
      ['instance', 2],
      ['model', 1],
      ['model_route', 1]
    ]
  );
});

test('computeBlastRadius highlights selected node, upstream causes, and downstream impacts', () => {
  const empty = computeBlastRadius(sampleNodes, null);
  assert.equal(empty.highlighted.size, 0);

  const missing = computeBlastRadius(sampleNodes, 'does-not-exist');
  assert.equal(missing.highlighted.size, 0);

  const radius = computeBlastRadius(sampleNodes, 'gpu:1');
  assert.deepEqual([...radius.affectedBy], ['worker:1']);
  assert.deepEqual([...radius.impacts], ['model_instance:1']);
  assert.deepEqual(
    [...radius.highlighted].sort(),
    ['gpu:1', 'model_instance:1', 'worker:1']
  );
});

test('parseSSEChunk parses complete topology events and preserves trailing remainder', () => {
  const chunk =
    ': keepalive\n\nevent: topology\ndata: {"nodes":[],"edges":[]}\n\nevent: topology\ndata: {"partial":';
  const parsed = parseSSEChunk(chunk);
  assert.deepEqual(parsed.events, [
    { event: 'topology', data: '{"nodes":[],"edges":[]}' }
  ]);
  assert.equal(parsed.remainder, 'event: topology\ndata: {"partial":');
});

test('resolveTopologyHealthStyle uses semantic CSS variables without hardcoded hex', () => {
  for (const health of ['healthy', 'degraded', 'unhealthy'] as const) {
    const style = resolveTopologyHealthStyle(health);
    assert.ok(style.borderVar.startsWith('var(--'), style.borderVar);
    assert.ok(style.bgVar.startsWith('var(--'), style.bgVar);
    assert.ok(!style.borderVar.includes('#'));
    assert.ok(!style.bgVar.includes('#'));
  }
  assert.equal(resolveTopologyHealthStyle('unhealthy').dotStatus, 'error');
  assert.equal(resolveTopologyHealthStyle('degraded').dotStatus, 'warning');
  assert.equal(resolveTopologyHealthStyle('healthy').dotStatus, 'success');
});

test('computeLayeredLayout returns non-overlapping coordinates and canvas bounds', () => {
  const layers = groupNodesByLayer(sampleNodes);
  const layout = computeLayeredLayout(layers);
  assert.equal(layout.positions.size, sampleNodes.length);
  const instA = layout.positions.get('model_instance:1')!;
  const instB = layout.positions.get('gpu_instance:1')!;
  assert.equal(instA.x, instB.x);
  assert.ok(instB.y > instA.y);
  assert.ok(layout.width > instA.cxRight);
  assert.ok(layout.height > instB.cy);
});
