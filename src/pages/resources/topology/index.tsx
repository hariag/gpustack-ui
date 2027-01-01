import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import PageBox, { HeaderRight } from '@/pages/_components/page-box';
import FilterBarCss from '@/pages/usage/styles/filter-bar.less';
import {
  queryTopologyGraph,
  type TopologyGraph,
  type TopologyNode
} from '@/services/enterprise/apis';
import { getTenantRequestHeaders } from '@/tenant/headers';
import {
  ReloadOutlined,
  WarningOutlined,
  ZoomInOutlined,
  ZoomOutOutlined
} from '@ant-design/icons';
import {
  CardWrapper,
  GSDrawer,
  StatusDot,
  ThemeTag
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Descriptions,
  Empty,
  Flex,
  Segmented,
  Space,
  Spin,
  Switch,
  Typography
} from 'antd';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import {
  TOPOLOGY_LAYOUT_METRICS,
  computeBlastRadius,
  computeLayeredLayout,
  groupNodesByLayer,
  parseSSEChunk,
  resolveTopologyHealthStyle
} from './graph-utils';

const ResourceTopologyPage: React.FC = () => {
  const intl = useIntl();
  const { message } = App.useApp();

  const [graph, setGraph] = useState<TopologyGraph | null>(null);
  const [loading, setLoading] = useState(false);
  const [onlyAnomalies, setOnlyAnomalies] = useState(false);
  const [aggregateLevel, setAggregateLevel] = useState<'full' | 'worker'>(
    'full'
  );
  const [includeRoutes, setIncludeRoutes] = useState(true);
  const [includeGpuInstances, setIncludeGpuInstances] = useState(true);
  const [live, setLive] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const sseAbortRef = useRef<AbortController | null>(null);

  const layerLabels: Record<string, string> = useMemo(
    () => ({
      cluster: intl.formatMessage({ id: 'enterprise.topology.layerCluster' }),
      worker: intl.formatMessage({ id: 'enterprise.topology.layerWorker' }),
      gpu_device: intl.formatMessage({ id: 'enterprise.topology.layerGpu' }),
      instance: intl.formatMessage({ id: 'enterprise.topology.layerInstance' }),
      model: intl.formatMessage({ id: 'enterprise.topology.layerModel' }),
      model_route: intl.formatMessage({ id: 'enterprise.topology.layerRoute' })
    }),
    [intl]
  );

  const loadGraph = useCallback(async () => {
    setLoading(true);
    try {
      const data = await queryTopologyGraph({
        only_anomalies: onlyAnomalies,
        include_routes: includeRoutes,
        include_gpu_instances: includeGpuInstances,
        aggregate_level: aggregateLevel
      });
      setGraph(data);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setLoading(false);
    }
  }, [
    onlyAnomalies,
    includeRoutes,
    includeGpuInstances,
    aggregateLevel,
    intl,
    message
  ]);

  useEffect(() => {
    void loadGraph();
  }, [loadGraph]);

  // Live SSE streaming via fetch + ReadableStream so tenant headers are sent.
  useEffect(() => {
    sseAbortRef.current?.abort();
    sseAbortRef.current = null;
    if (!live) return;

    const controller = new AbortController();
    sseAbortRef.current = controller;

    const params = new URLSearchParams({
      only_anomalies: String(onlyAnomalies),
      include_routes: String(includeRoutes),
      include_gpu_instances: String(includeGpuInstances),
      aggregate_level: aggregateLevel
    });

    const connect = async () => {
      try {
        const res = await fetch(
          `/v2/topology/graph/watch?${params.toString()}`,
          {
            method: 'GET',
            credentials: 'include',
            headers: {
              Accept: 'text/event-stream',
              ...getTenantRequestHeaders('GET')
            },
            signal: controller.signal
          }
        );
        if (!res.ok || !res.body) {
          throw new Error(`SSE failed (${res.status})`);
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        while (!controller.signal.aborted) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const parsed = parseSSEChunk(buffer);
          buffer = parsed.remainder;
          for (const evt of parsed.events) {
            if (evt.event === 'topology') {
              try {
                const payload = JSON.parse(evt.data) as TopologyGraph;
                setGraph(payload);
              } catch {
                // ignore malformed frame
              }
            }
          }
        }
      } catch (err: any) {
        if (!controller.signal.aborted) {
          message.warning(
            err?.message ||
              intl.formatMessage({ id: 'enterprise.topology.liveDisconnected' })
          );
          setLive(false);
        }
      }
    };

    void connect();
    return () => {
      controller.abort();
    };
  }, [
    live,
    onlyAnomalies,
    includeRoutes,
    includeGpuInstances,
    aggregateLevel,
    intl,
    message
  ]);

  const nodes = graph?.nodes || [];
  const edges = graph?.edges || [];

  const layers = useMemo(() => groupNodesByLayer(nodes), [nodes]);
  const nodeById = useMemo(
    () => new Map<string, TopologyNode>(nodes.map((n) => [n.id, n])),
    [nodes]
  );
  const selectedNode = selectedId ? nodeById.get(selectedId) || null : null;
  const blast = useMemo(
    () => computeBlastRadius(nodes, selectedId),
    [nodes, selectedId]
  );
  const layout = useMemo(() => computeLayeredLayout(layers), [layers]);

  const { colWidth, colGap, nodeHeight, headerHeight, padding } =
    TOPOLOGY_LAYOUT_METRICS;

  return (
    <PageBox total={graph?.summary?.nodes}>
      <HeaderRight>
        <Space wrap>
          <Space size={6}>
            <Typography.Text type="secondary">
              {intl.formatMessage({ id: 'enterprise.topology.live' })}
            </Typography.Text>
            <Switch checked={live} onChange={setLive} />
          </Space>
          <Button
            icon={<ZoomOutOutlined />}
            onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}
          />
          <Button onClick={() => setZoom(1)}>{Math.round(zoom * 100)}%</Button>
          <Button
            icon={<ZoomInOutlined />}
            onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))}
          />
          <Button
            icon={<ReloadOutlined />}
            loading={loading}
            onClick={() => void loadGraph()}
          />
        </Space>
      </HeaderRight>

      <Flex vertical gap={16}>
        <ToolbarConfigProvider>
          <div className={FilterBarCss.wrapper}>
            <div className={FilterBarCss.filters}>
              <Space wrap size={12}>
                <Space size={6}>
                  <Typography.Text type="secondary">
                    {intl.formatMessage({
                      id: 'enterprise.topology.anomaliesOnly'
                    })}
                  </Typography.Text>
                  <Switch checked={onlyAnomalies} onChange={setOnlyAnomalies} />
                </Space>
                <Segmented
                  value={aggregateLevel}
                  onChange={(v) => setAggregateLevel(v as 'full' | 'worker')}
                  options={[
                    {
                      value: 'full',
                      label: intl.formatMessage({
                        id: 'enterprise.topology.full'
                      })
                    },
                    {
                      value: 'worker',
                      label: intl.formatMessage({
                        id: 'enterprise.topology.workerLevel'
                      })
                    }
                  ]}
                />
                <Space size={6}>
                  <Typography.Text type="secondary">
                    {intl.formatMessage({ id: 'enterprise.topology.routes' })}
                  </Typography.Text>
                  <Switch checked={includeRoutes} onChange={setIncludeRoutes} />
                </Space>
                <Space size={6}>
                  <Typography.Text type="secondary">
                    {intl.formatMessage({
                      id: 'enterprise.topology.gpuInstances'
                    })}
                  </Typography.Text>
                  <Switch
                    checked={includeGpuInstances}
                    onChange={setIncludeGpuInstances}
                  />
                </Space>
              </Space>
            </div>
            {graph?.summary && (
              <div className={FilterBarCss.optionsWrapper}>
                <Space size={8} wrap>
                  <ThemeTag>
                    {intl.formatMessage({ id: 'enterprise.topology.edges' })}:{' '}
                    {graph.summary.edges}
                  </ThemeTag>
                  <StatusDot
                    statusValue={{
                      status: 'success',
                      text: `${intl.formatMessage({ id: 'enterprise.topology.healthy' })} ${graph.summary.healthy}`
                    }}
                  />
                  <StatusDot
                    statusValue={{
                      status: 'warning',
                      text: `${intl.formatMessage({ id: 'enterprise.topology.degraded' })} ${graph.summary.degraded}`
                    }}
                  />
                  <StatusDot
                    statusValue={{
                      status: 'error',
                      text: `${intl.formatMessage({ id: 'enterprise.topology.unhealthy' })} ${graph.summary.unhealthy}`
                    }}
                  />
                </Space>
              </div>
            )}
          </div>
        </ToolbarConfigProvider>

        <CardWrapper
          style={{
            padding: 12,
            overflow: 'auto',
            minHeight: 380
          }}
        >
          {loading && !graph ? (
            <Flex justify="center" align="center" style={{ height: 280 }}>
              <Spin />
            </Flex>
          ) : nodes.length === 0 ? (
            <Empty
              description={intl.formatMessage({
                id: 'enterprise.topology.empty'
              })}
            />
          ) : (
            <div
              style={{
                position: 'relative',
                width: layout.width,
                height: layout.height,
                transform: `scale(${zoom})`,
                transformOrigin: 'top left'
              }}
            >
              {layers.map((layer, colIdx) => (
                <div
                  key={layer.key}
                  style={{
                    position: 'absolute',
                    left: padding + colIdx * (colWidth + colGap),
                    top: padding,
                    width: colWidth,
                    height: headerHeight - 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid var(--ant-color-border-secondary)',
                    fontWeight: 'var(--font-weight-semibold)',
                    fontSize: 'var(--font-size-caption)',
                    color: 'var(--ant-color-text-secondary)'
                  }}
                >
                  <span>{layerLabels[layer.key] || layer.key}</span>
                  <ThemeTag style={{ margin: 0 }}>
                    {layer.nodes.length}
                  </ThemeTag>
                </div>
              ))}

              <svg
                width={layout.width}
                height={layout.height}
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
              >
                {edges.map((edge) => {
                  const src = layout.positions.get(edge.source);
                  const dst = layout.positions.get(edge.target);
                  if (!src || !dst) return null;
                  const active =
                    !selectedId ||
                    (blast.highlighted.has(edge.source) &&
                      blast.highlighted.has(edge.target));
                  const dx = Math.max(
                    24,
                    Math.abs(dst.cxLeft - src.cxRight) / 2
                  );
                  const d = `M ${src.cxRight} ${src.cy} C ${src.cxRight + dx} ${src.cy}, ${dst.cxLeft - dx} ${dst.cy}, ${dst.cxLeft} ${dst.cy}`;
                  return (
                    <path
                      key={edge.id}
                      d={d}
                      fill="none"
                      stroke={
                        active && selectedId
                          ? 'var(--ant-color-primary)'
                          : 'var(--ant-color-border)'
                      }
                      strokeWidth={active && selectedId ? 2.2 : 1.3}
                      opacity={selectedId ? (active ? 0.95 : 0.15) : 0.65}
                    />
                  );
                })}
              </svg>

              {nodes.map((node) => {
                const pos = layout.positions.get(node.id);
                if (!pos) return null;
                const isSelected = node.id === selectedId;
                const isDimmed =
                  !!selectedId && !blast.highlighted.has(node.id);
                const overloadReason = node.metadata?.overload_reason;
                const hs = resolveTopologyHealthStyle(node.health);
                return (
                  <button
                    type="button"
                    key={node.id}
                    onClick={() => setSelectedId(isSelected ? null : node.id)}
                    style={{
                      position: 'absolute',
                      left: pos.x,
                      top: pos.y,
                      width: colWidth,
                      height: nodeHeight,
                      padding: '8px 12px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: 'var(--border-radius-base)',
                      background: 'var(--ant-color-bg-container)',
                      border: `1.5px solid ${
                        isSelected
                          ? 'var(--ant-color-primary)'
                          : hs.borderVar
                      }`,
                      opacity: isDimmed ? 0.25 : 1,
                      boxShadow: isSelected ? 'var(--ais-shadow)' : undefined,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <Flex
                      justify="space-between"
                      align="center"
                      gap={4}
                      style={{ width: '100%' }}
                    >
                      <Typography.Text
                        strong
                        ellipsis
                        style={{
                          fontSize: 'var(--font-size-caption)',
                          maxWidth: 165
                        }}
                      >
                        {node.label}
                      </Typography.Text>
                      {overloadReason && (
                        <WarningOutlined
                          style={{
                            color: 'var(--color-status-warning-text)',
                            fontSize: 12
                          }}
                        />
                      )}
                    </Flex>
                    <Flex
                      justify="space-between"
                      align="center"
                      style={{ width: '100%' }}
                    >
                      <Typography.Text
                        type="secondary"
                        style={{ fontSize: 11 }}
                      >
                        {node.node_type}
                      </Typography.Text>
                      <StatusDot
                        statusValue={{
                          status: hs.dotStatus,
                          text: node.health
                        }}
                      />
                    </Flex>
                  </button>
                );
              })}
            </div>
          )}
        </CardWrapper>
      </Flex>

      <GSDrawer
        open={!!selectedNode}
        width={480}
        title={selectedNode?.label}
        onClose={() => setSelectedId(null)}
      >
        {selectedNode && (
          <div style={{ paddingInline: 24 }}>
            <Flex vertical gap={16}>
              {selectedNode.metadata?.overload_reason && (
                <Alert
                  type="warning"
                  showIcon
                  title={intl.formatMessage({
                    id: 'enterprise.topology.gpuOverload'
                  })}
                  description={String(selectedNode.metadata.overload_reason)}
                />
              )}
              <Descriptions size="small" column={1} bordered>
                <Descriptions.Item label="ID">
                  <Typography.Text code>{selectedNode.id}</Typography.Text>
                </Descriptions.Item>
                <Descriptions.Item label="Type">
                  {selectedNode.node_type}
                </Descriptions.Item>
                <Descriptions.Item label="Health">
                  <StatusDot
                    statusValue={{
                      status: resolveTopologyHealthStyle(selectedNode.health)
                        .dotStatus,
                      text: selectedNode.health
                    }}
                  />
                </Descriptions.Item>
                <Descriptions.Item
                  label={intl.formatMessage({
                    id: 'enterprise.topology.affectedBy'
                  })}
                >
                  {selectedNode.affected_by?.length
                    ? selectedNode.affected_by.map((id) => (
                        <ThemeTag
                          key={id}
                          style={{ cursor: 'pointer', marginBottom: 4 }}
                        >
                          <span onClick={() => setSelectedId(id)}>
                            {nodeById.get(id)?.label || id}
                          </span>
                        </ThemeTag>
                      ))
                    : '-'}
                </Descriptions.Item>
                <Descriptions.Item
                  label={intl.formatMessage({
                    id: 'enterprise.topology.impacts'
                  })}
                >
                  {selectedNode.impacts?.length
                    ? selectedNode.impacts.map((id) => (
                        <ThemeTag
                          key={id}
                          color="blue"
                          style={{ cursor: 'pointer', marginBottom: 4 }}
                        >
                          <span onClick={() => setSelectedId(id)}>
                            {nodeById.get(id)?.label || id}
                          </span>
                        </ThemeTag>
                      ))
                    : '-'}
                </Descriptions.Item>
              </Descriptions>
              <div>
                <Typography.Text strong>Metadata</Typography.Text>
                <pre
                  style={{
                    background: 'var(--ant-color-fill-alter)',
                    padding: 12,
                    borderRadius: 'var(--border-radius-base)',
                    maxHeight: 300,
                    overflow: 'auto',
                    fontSize: 'var(--font-size-code)'
                  }}
                >
                  {JSON.stringify(selectedNode.metadata || {}, null, 2)}
                </pre>
              </div>
            </Flex>
          </div>
        )}
      </GSDrawer>
    </PageBox>
  );
};

export default ResourceTopologyPage;
