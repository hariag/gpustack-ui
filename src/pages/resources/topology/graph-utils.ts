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
  colGap: 56,
  nodeHeight: 68,
  rowGap: 14,
  headerHeight: 36,
  padding: 20
};

export function groupNodesByLayer(
  nodes: TopologyGraphNode[]
): Array<{ key: string; nodes: TopologyGraphNode[] }> {
  return TOPOLOGY_LAYERS.map((layer) => ({
    key: layer.key,
    nodes: nodes.filter((node) => layer.types.includes(node.node_type))
  }));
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
  cxLeft: number;
  cxRight: number;
  cy: number;
}

export function computeLayeredLayout(
  layers: Array<{ key: string; nodes: TopologyGraphNode[] }>
): {
  positions: Map<string, LayeredNodePosition>;
  width: number;
  height: number;
} {
  const { colWidth, colGap, nodeHeight, rowGap, headerHeight, padding } =
    TOPOLOGY_LAYOUT_METRICS;
  const positions = new Map<string, LayeredNodePosition>();
  let maxRows = 1;
  layers.forEach((layer, colIdx) => {
    if (layer.nodes.length > maxRows) {
      maxRows = layer.nodes.length;
    }
    const x = padding + colIdx * (colWidth + colGap);
    layer.nodes.forEach((node, rowIdx) => {
      const y = padding + headerHeight + rowIdx * (nodeHeight + rowGap);
      positions.set(node.id, {
        x,
        y,
        cxLeft: x,
        cxRight: x + colWidth,
        cy: y + nodeHeight / 2
      });
    });
  });
  const width =
    padding * 2 +
    layers.length * colWidth +
    Math.max(0, layers.length - 1) * colGap;
  const height =
    padding * 2 + headerHeight + maxRows * (nodeHeight + rowGap);
  return { positions, width, height };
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
