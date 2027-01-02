import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  computeBlastRadius,
  computeLayeredLayout,
  groupNodesByLayer,
  parseSSEChunk,
  resolveTopologyHealthStyle,
  topologyLinks,
  traceLinks,
  type TopologyGraphNode
} from '../graph-utils';
import {
  gpuTitle,
  instanceDevices,
  memoryPercent,
  overloadText,
  splitName,
  topologyText
} from '../presentation';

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
  assert.deepEqual([...radius.highlighted].sort(), [
    'gpu:1',
    'model_instance:1',
    'worker:1'
  ]);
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

test('all six lanes fit the desktop panel including a 16-route deployment', () => {
  const layers = groupNodesByLayer(sampleNodes);
  layers[5].nodes = Array.from({ length: 16 }, (_, i) => ({
    ...sampleNodes[6],
    id: 'route:' + i
  }));
  for (const width of [958, 1040, 1336, 1608]) {
    const layout = computeLayeredLayout(layers, { width, height: 878 });
    assert.equal(layout.width, width);
    assert.ok(layout.height <= 878);
    for (const pos of layout.positions.values()) {
      assert.ok(pos.x >= 0 && pos.x + pos.width <= width);
      assert.ok(pos.y + pos.height <= layout.height);
    }
    for (const [i, col] of layout.columns.entries()) {
      if (i)
        assert.ok(
          col.x > layout.columns[i - 1].x + layout.columns[i - 1].width
        );
    }
  }
});

test('GPU labels keep index zero and distinguish unknown memory from zero usage', () => {
  const gpu = {
    ...sampleNodes[2],
    label: 'long-worker-name:GPU0',
    metadata: {
      gpu_index: 0,
      worker_id: 1,
      name: 'NVIDIA A10',
      memory_utilization_pct: 0
    }
  };
  assert.equal(gpuTitle(gpu), 'GPU 0 · NVIDIA A10');
  assert.equal(memoryPercent(gpu), 0);
  assert.equal(memoryPercent(sampleNodes[2]), null);
  assert.equal(gpuTitle({ ...gpu, metadata: {} }), 'GPU 0');
  const name = 'qwen3-06b-published-lmcache-prefill-geru3';
  const parts = splitName({ ...sampleNodes[3], label: name });
  assert.equal(parts.join(''), name);
  assert.equal(parts[1], '-prefill-geru3');
  const devices = new Map([[gpu.id, gpu]]);
  assert.equal(instanceDevices(['worker:1', gpu.id], devices), 'GPU 0');
  assert.equal(instanceDevices(['worker:1'], devices), '');
  const t = topologyText('zh-CN');
  assert.equal(
    overloadText('worker_unhealthy,device_error', t),
    '节点异常 · 设备异常'
  );
});

test('actual links order child rows and tracing never spills into a sibling', () => {
  const edges = [
    ['worker:1', 'gpu:1'],
    ['worker:1', 'gpu:2'],
    ['gpu:1', 'instance:a'],
    ['gpu:2', 'instance:b'],
    ['instance:a', 'model:1']
  ].map(([source, target]) => ({
    id: source + target,
    source,
    target,
    relation: '',
    metadata: {}
  }));
  const links = topologyLinks(edges);
  const nodes = [
    sampleNodes[1],
    sampleNodes[2],
    { ...sampleNodes[2], id: 'gpu:2' },
    { ...sampleNodes[3], id: 'instance:b' },
    { ...sampleNodes[3], id: 'instance:a' }
  ];
  assert.deepEqual(
    groupNodesByLayer(nodes, links.incoming)[3].nodes.map((n) => n.id),
    ['instance:a', 'instance:b']
  );
  assert.equal(nodes[3].id, 'instance:b');
  assert.deepEqual([...traceLinks('instance:a', links)].sort(), [
    'gpu:1',
    'instance:a',
    'model:1',
    'worker:1'
  ]);
});

test('topology status details use Korean and Japanese copy', () => {
  assert.equal(topologyText('ko-KR')('worker_unhealthy'), '워커 노드 이상');
  assert.equal(topologyText('ja-JP')('worker_unhealthy'), 'ワーカーノード異常');
});
