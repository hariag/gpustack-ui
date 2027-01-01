import {
  ApartmentOutlined,
  CloudServerOutlined,
  CodeSandboxOutlined,
  DeploymentUnitOutlined,
  GlobalOutlined,
  HddOutlined,
  WarningOutlined
} from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Tooltip } from 'antd';
import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  computeBlastRadius,
  computeLayeredLayout,
  groupNodesByLayer,
  traceLinks,
  type TopologyGraphEdge,
  type TopologyGraphNode,
  type topologyLinks
} from './graph-utils';
import {
  gpuTitle,
  instanceDevices,
  memoryPercent,
  overloadText,
  splitName,
  topologyText
} from './presentation';
import css from './topology.module.less';

const icons: Record<string, React.ReactNode> = {
  cluster: <ApartmentOutlined />,
  worker: <CloudServerOutlined />,
  gpu_device: <HddOutlined />,
  instance: <DeploymentUnitOutlined />,
  model: <CodeSandboxOutlined />,
  model_route: <GlobalOutlined />
};

function useViewport() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const host = el.closest('.ais-workspace');
    function resize() {
      if (!el) return;
      const bottom = Math.min(
        window.innerHeight,
        host?.getBoundingClientRect().bottom ?? window.innerHeight
      );
      const height = Math.max(
        340,
        Math.floor(bottom - el.getBoundingClientRect().top - 12)
      );
      const width = el.clientWidth;
      setSize((prev) =>
        prev.width === width && prev.height === height
          ? prev
          : { width, height }
      );
    }
    resize();
    window.addEventListener('resize', resize);
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(resize);
    observer?.observe(el);
    if (host) observer?.observe(host);
    if (el.previousElementSibling) observer?.observe(el.previousElementSibling);
    return () => {
      window.removeEventListener('resize', resize);
      observer?.disconnect();
    };
  }, []);
  return { ref, size };
}

interface GraphProps {
  nodes: TopologyGraphNode[];
  edges: TopologyGraphEdge[];
  nodeById: Map<string, TopologyGraphNode>;
  links: ReturnType<typeof topologyLinks>;
  layerLabels: Record<string, string>;
  statusLabels: Record<string, string>;
  active: string | null;
  select: (id: string | null) => void;
  zoom: number;
  workersOnly: boolean;
  showRoutes: boolean;
}

export default function TopologyGraph({
  nodes,
  edges,
  nodeById,
  links,
  layerLabels,
  statusLabels,
  active,
  select,
  zoom,
  workersOnly,
  showRoutes
}: GraphProps) {
  const intl = useIntl();
  const t = topologyText(intl.locale);
  const { ref, size } = useViewport();
  const [hover, setHover] = useState<string | null>(null);
  const layers = useMemo(
    () =>
      groupNodesByLayer(nodes, links.incoming).filter(
        (layer) =>
          layer.nodes.length ||
          !(
            (workersOnly && layer.key === 'gpu_device') ||
            (!showRoutes && layer.key === 'model_route')
          )
      ),
    [nodes, links, workersOnly, showRoutes]
  );
  const layout = useMemo(
    () => computeLayeredLayout(layers, size),
    [layers, size]
  );
  const focus = active || (hover && nodeById.has(hover) ? hover : null);
  const highlighted = useMemo(() => {
    if (!focus) return null;
    const blast = computeBlastRadius(nodes, focus);
    return blast.highlighted.size > 1
      ? blast.highlighted
      : traceLinks(focus, links);
  }, [nodes, focus, links]);

  const detail = (node: TopologyGraphNode) => {
    const m = node.metadata;
    const id = (value: unknown) => (value == null ? '' : 'ID ' + String(value));
    switch (node.node_type) {
      case 'cluster':
        return id(m.cluster_id);
      case 'worker':
        return [m.ip, m.gpu_count == null ? '' : m.gpu_count + ' GPU']
          .filter(Boolean)
          .join(' · ');
      case 'gpu_device': {
        const pct = memoryPercent(node);
        const worker =
          m.worker_id != null &&
          (layers.find((layer) => layer.key === 'worker')?.nodes.length ?? 0) >
            1
            ? layerLabels.worker + ' ' + m.worker_id
            : '';
        return [
          worker,
          pct == null ? '' : t('memory') + ' ' + intl.formatNumber(pct) + '%'
        ]
          .filter(Boolean)
          .join(' · ');
      }
      case 'gpu_instance':
      case 'model_instance':
        return [
          instanceDevices(links.incoming.get(node.id) || [], nodeById),
          node.node_type === 'gpu_instance'
            ? layerLabels.gpu_instance
            : id(m.model_instance_id)
        ]
          .filter(Boolean)
          .join(' · ');
      case 'model':
        if (m.replicas == null || m.ready_replicas == null)
          return id(m.model_id);
        if (!m.replicas && !m.ready_replicas)
          return intl.formatMessage({ id: 'models.form.replicas' }) + ' 0';
        return (
          intl.formatMessage({ id: 'models.form.replicas' }) +
          ' ' +
          m.replicas +
          ' · ' +
          intl.formatMessage({ id: 'modelMonitoring.ready' }) +
          ' ' +
          m.ready_replicas
        );
      case 'model_route':
        return id(m.model_route_id);
    }
  };

  return (
    <div
      className={css.panel + ' ais-scroll-region'}
      ref={ref}
      style={{ height: size.height || undefined }}
    >
      <div
        className={css.canvas}
        style={{ width: layout.width, height: layout.height, zoom }}
      >
        <div className={css.headings}>
          {layers.map(({ key, nodes: items }, idx) => (
            <div
              key={key}
              className={css.heading}
              style={{
                left: layout.columns[idx].x,
                width: layout.columns[idx].width
              }}
            >
              {icons[key]}
              <span className={css.headingText} title={layerLabels[key]}>
                {layerLabels[key]}
              </span>
              <span className={css.count}>{items.length}</span>
            </div>
          ))}
        </div>
        <svg
          className={css.links}
          width={layout.width}
          height={layout.height}
          aria-hidden="true"
        >
          {edges.map((edge) => {
            const a = layout.positions.get(edge.source);
            const b = layout.positions.get(edge.target);
            if (!a || !b) return null;
            const selected =
              highlighted?.has(edge.source) && highlighted.has(edge.target);
            const dx = Math.max(8, (b.cxLeft - a.cxRight) / 2);
            // The worker-to-instance links cross the GPU lane. Keep these
            // distinct from explicit GPU allocations without losing either.
            const spansLane = dx > 60;
            return (
              <path
                key={edge.id}
                d={
                  'M ' +
                  a.cxRight +
                  ' ' +
                  a.cy +
                  ' C ' +
                  (a.cxRight + dx) +
                  ' ' +
                  a.cy +
                  ' ' +
                  (b.cxLeft - dx) +
                  ' ' +
                  b.cy +
                  ' ' +
                  b.cxLeft +
                  ' ' +
                  b.cy
                }
                stroke={
                  selected ? 'var(--ant-color-primary)' : 'var(--topology-link)'
                }
                strokeWidth={selected ? 2 : 1.3}
                strokeDasharray={spansLane ? '3 4' : undefined}
                opacity={
                  highlighted ? (selected ? 0.95 : 0.1) : spansLane ? 0.42 : 0.9
                }
              />
            );
          })}
        </svg>
        {layers.map((layer) =>
          layer.nodes.map((node) => {
            const pos = layout.positions.get(node.id);
            if (!pos) return null;
            const isGpu = node.node_type === 'gpu_device';
            const name = isGpu ? gpuTitle(node) : node.label;
            const [prefix, suffix] = isGpu ? [name, ''] : splitName(node);
            const secondary = detail(node);
            const pct = isGpu ? memoryPercent(node) : null;
            const status = statusLabels[node.health];
            const warning = node.metadata.overload_reason;
            const hint = [
              node.label,
              isGpu && name !== node.label ? name : '',
              secondary,
              status,
              warning ? overloadText(String(warning), t) : ''
            ].filter(Boolean);
            return (
              <Tooltip
                key={node.id}
                mouseEnterDelay={0.6}
                title={
                  <>
                    {hint.map((text, i) => (
                      <div key={i}>{text}</div>
                    ))}
                  </>
                }
              >
                <button
                  type="button"
                  className={css.node}
                  style={{
                    left: pos.x,
                    top: pos.y,
                    width: pos.width,
                    height: pos.height
                  }}
                  data-health={node.health}
                  data-kind={node.node_type}
                  data-dim={!!highlighted && !highlighted.has(node.id)}
                  data-highlight={focus === node.id}
                  aria-label={hint.join(' · ')}
                  aria-haspopup="dialog"
                  onClick={() => {
                    setHover(null);
                    select(active === node.id ? null : node.id);
                  }}
                  onMouseEnter={() => setHover(node.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(node.id)}
                  onBlur={() => setHover(null)}
                >
                  <span className={css.name}>
                    <span className={css.truncate}>{prefix}</span>
                    {suffix && <span>{suffix}</span>}
                  </span>
                  <span className={css.status} aria-label={status}>
                    {node.health === 'healthy' ? <i /> : <WarningOutlined />}
                  </span>
                  <span className={css.details}>
                    <span className={css.truncate}>{secondary}</span>
                    {pct !== null && (
                      <span className={css.track}>
                        <i
                          style={{
                            width: Math.min(100, Math.max(0, pct)) + '%'
                          }}
                        />
                      </span>
                    )}
                    {node.health !== 'healthy' && (
                      <span className={css.abnormal}>{status}</span>
                    )}
                  </span>
                </button>
              </Tooltip>
            );
          })
        )}
      </div>
    </div>
  );
}
