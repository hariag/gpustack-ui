export type TopologyNodeType =
  | 'cluster'
  | 'worker'
  | 'gpu_device'
  | 'gpu_instance'
  | 'model_instance'
  | 'model'
  | 'model_route';

export interface TopologyGraphNode {
  id: string;
  node_type: TopologyNodeType;
  label: string;
  health: 'healthy' | 'degraded' | 'unhealthy';
  owner_principal_id?: number | null;
  cluster_id?: number | null;
  metadata: Record<string, any>;
  affected_by: string[];
  impacts: string[];
}

export interface TopologyGraphEdge {
  id: string;
  source: string;
  target: string;
  relation: string;
  metadata: Record<string, any>;
}

export const TOPOLOGY_LAYERS: Array<{
  key: string;
  types: TopologyNodeType[];
}> = [
  { key: 'cluster', types: ['cluster'] },
  { key: 'worker', types: ['worker'] },
  { key: 'gpu_device', types: ['gpu_device'] },
  { key: 'instance', types: ['gpu_instance', 'model_instance'] },
  { key: 'model', types: ['model'] },
  { key: 'model_route', types: ['model_route'] }
];

export const TOPOLOGY_LAYOUT_METRICS = {
  colWidth: 220,
  colGap: 40,
  nodeHeight: 44,
  rowGap: 5,
  headerHeight: 54,
  padding: 18
};

export function topologyLinks(edges: TopologyGraphEdge[]) {
  const incoming = new Map<string, string[]>();
  const outgoing = new Map<string, string[]>();
  for (const { source, target } of edges) {
    if (!incoming.has(target)) incoming.set(target, []);
    if (!outgoing.has(source)) outgoing.set(source, []);
    incoming.get(target)!.push(source);
    outgoing.get(source)!.push(target);
  }
  return { incoming, outgoing };
}

// Trace each direction independently. An instance's siblings share its
// worker, but are not themselves upstream or downstream of the instance.
export function traceLinks(
  id: string,
  links: ReturnType<typeof topologyLinks>
) {
  const related = new Set([id]);
  for (const index of [links.incoming, links.outgoing]) {
    const pending = [id];
    while (pending.length) {
      for (const other of index.get(pending.pop()!) || []) {
        if (related.has(other)) continue;
        related.add(other);
        pending.push(other);
      }
    }
  }
  return related;
}

export function groupNodesByLayer(
  nodes: TopologyGraphNode[],
  incoming = new Map<string, string[]>()
): Array<{ key: string; nodes: TopologyGraphNode[] }> {
  let previous = new Map<string, number>();
  return TOPOLOGY_LAYERS.map((layer) => {
    const items = nodes.filter((node) => layer.types.includes(node.node_type));
    // Keep children near the entries they actually depend on. Never infer
    // relationships from similar names or mutate the server's graph.
    const order = new Map<string, number>();
    for (const item of items) {
      const parents = (incoming.get(item.id) || []).filter((id) =>
        previous.has(id)
      );
      order.set(
        item.id,
        parents.length
          ? parents.reduce((sum, id) => sum + previous.get(id)!, 0) /
              parents.length
          : previous.size
      );
    }
    items.sort((a, b) => {
      const delta = order.get(a.id)! - order.get(b.id)!;
      if (delta || layer.key !== 'gpu_device') return delta;
      return (a.metadata.gpu_index ?? 0) - (b.metadata.gpu_index ?? 0);
    });
    if (items.length) {
      previous = new Map(items.map((node, idx) => [node.id, idx]));
    }
    return { key: layer.key, nodes: items };
  });
}

export interface BlastRadius {
  affectedBy: Set<string>;
  impacts: Set<string>;
  highlighted: Set<string>;
}

export function computeBlastRadius(
  nodes: TopologyGraphNode[],
  selectedId: string | null
): BlastRadius {
  const affectedBy = new Set<string>();
  const impacts = new Set<string>();
  const highlighted = new Set<string>();
  if (!selectedId) {
    return { affectedBy, impacts, highlighted };
  }
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const selected = byId.get(selectedId);
  if (!selected) {
    return { affectedBy, impacts, highlighted };
  }
  highlighted.add(selectedId);
  for (const id of selected.affected_by || []) {
    affectedBy.add(id);
    highlighted.add(id);
  }
  for (const id of selected.impacts || []) {
    impacts.add(id);
    highlighted.add(id);
  }
  return { affectedBy, impacts, highlighted };
}

export interface TopologyHealthStyle {
  dotStatus: 'success' | 'warning' | 'error';
  borderVar: string;
  bgVar: string;
  textVar: string;
}

export function resolveTopologyHealthStyle(
  health: 'healthy' | 'degraded' | 'unhealthy' | string
): TopologyHealthStyle {
  if (health === 'unhealthy') {
    return {
      dotStatus: 'error',
      borderVar: 'var(--color-status-error-text)',
      bgVar: 'var(--color-status-error-bg)',
      textVar: 'var(--color-status-error-text)'
    };
  }
  if (health === 'degraded') {
    return {
      dotStatus: 'warning',
      borderVar: 'var(--color-status-warning-text)',
      bgVar: 'var(--color-status-warning-bg)',
      textVar: 'var(--color-status-warning-text)'
    };
  }
  return {
    dotStatus: 'success',
    borderVar: 'var(--color-status-success-text)',
    bgVar: 'var(--color-status-success-bg)',
    textVar: 'var(--color-status-success-text)'
  };
}

export interface LayeredNodePosition {
  x: number;
  y: number;
  width: number;
  height: number;
  cxLeft: number;
  cxRight: number;
  cy: number;
}

export function computeLayeredLayout(
  layers: Array<{ key: string; nodes: TopologyGraphNode[] }>,
  viewport = { width: 0, height: 0 }
) {
  const { colWidth, nodeHeight, rowGap, headerHeight, padding } =
    TOPOLOGY_LAYOUT_METRICS;
  const positions = new Map<string, LayeredNodePosition>();
  const gaps = Math.max(0, layers.length - 1);
  const colGap = Math.min(50, Math.max(20, Math.floor(viewport.width / 40)));
  const space = padding * 2 + gaps * colGap;
  const width = Math.max(
    space + layers.length * 132,
    viewport.width || space + layers.length * colWidth
  );
  // Give the longer model and instance names a little more room.
  const weights: Record<string, number> = {
    cluster: 0.82,
    worker: 1.05,
    gpu_device: 0.83,
    instance: 1.16,
    model: 1.07,
    model_route: 1.07
  };
  const totalWeight = layers.reduce(
    (sum, layer) => sum + (weights[layer.key] || 1),
    0
  );
  let x = padding;
  const columns = layers.map((layer) => {
    const w = ((width - space) * (weights[layer.key] || 1)) / totalWeight;
    const sparse = layer.nodes.length <= 8;
    const isSource = layer.key === 'cluster' || layer.key === 'worker';
    const h =
      sparse && isSource
        ? 68
        : sparse && layer.key === 'gpu_device'
          ? 60
          : nodeHeight;
    const gap = h > nodeHeight ? 14 : rowGap;
    const span = Math.max(0, layer.nodes.length * (h + gap) - gap);
    const column = { x, width: w, height: h, gap, span };
    x += w + colGap;
    return column;
  });
  const bodyHeight = Math.max(
    ...columns.map((column) => column.span),
    nodeHeight
  );
  // Centre small lanes within the first screen even when a large graph scrolls.
  const visibleHeight = Math.min(
    bodyHeight,
    Math.max(250, (viewport.height || 870) - headerHeight - 22)
  );
  layers.forEach((layer, colIdx) => {
    const { x, width, height, gap, span } = columns[colIdx];
    const offset = Math.max(0, (visibleHeight - span) / 2);
    layer.nodes.forEach((node, rowIdx) => {
      const y = headerHeight + 8 + offset + rowIdx * (height + gap);
      positions.set(node.id, {
        x,
        y,
        width,
        height,
        cxLeft: x,
        cxRight: x + width,
        cy: y + height / 2
      });
    });
  });
  return { positions, columns, width, height: headerHeight + 22 + bodyHeight };
}

export function parseSSEChunk(buffer: string): {
  events: Array<{ event: string; data: string }>;
  remainder: string;
} {
  const blocks = buffer.split(/\r?\n\r?\n/);
  const remainder = blocks.pop() ?? '';
  const events: Array<{ event: string; data: string }> = [];
  for (const block of blocks) {
    let event = 'message';
    const dataLines: string[] = [];
    for (const line of block.split(/\r?\n/)) {
      if (!line || line.startsWith(':')) continue;
      if (line.startsWith('event:')) {
        event = line.slice(6).trim();
      } else if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).trim());
      }
    }
    if (dataLines.length > 0) {
      events.push({ event, data: dataLines.join('\n') });
    }
  }
  return { events, remainder };
}
