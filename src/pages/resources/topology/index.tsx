import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import PageBox, { HeaderRight } from '@/pages/_components/page-box';

import {
  queryTopologyGraph,
  type TopologyGraph,
  type TopologyNode
} from '@/services/enterprise/apis';
import { getTenantRequestHeaders } from '@/tenant/headers';
import {
  ReloadOutlined,
  ZoomInOutlined,
  ZoomOutOutlined
} from '@ant-design/icons';
import { GSDrawer, StatusDot } from '@tokenflash/core-ui';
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
  parseSSEChunk,
  resolveTopologyHealthStyle,
  topologyLinks
} from './graph-utils';
import { gpuTitle, overloadText, topologyText } from './presentation';
import GraphView from './topology-graph';
import css from './topology.module.less';

const ResourceTopologyPage: React.FC = () => {
  const intl = useIntl();
  const { message } = App.useApp();
  const t = useMemo(() => topologyText(intl.locale), [intl.locale]);
  const requestId = useRef(0);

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
      gpu_instance: intl.formatMessage({
        id: 'enterprise.topology.gpuInstances'
      }),
      model_instance: t('instance'),
      cluster: intl.formatMessage({ id: 'enterprise.topology.layerCluster' }),
      worker: intl.formatMessage({ id: 'enterprise.topology.layerWorker' }),
      gpu_device: intl.formatMessage({ id: 'enterprise.topology.layerGpu' }),
      instance: intl.formatMessage({ id: 'enterprise.topology.layerInstance' }),
      model: intl.formatMessage({ id: 'enterprise.topology.layerModel' }),
      model_route: intl.formatMessage({ id: 'enterprise.topology.layerRoute' })
    }),
    [intl, t]
  );
  const statusLabels: Record<string, string> = useMemo(
    () => ({
      healthy: intl.formatMessage({ id: 'enterprise.topology.healthy' }),
      degraded: intl.formatMessage({ id: 'enterprise.topology.degraded' }),
      unhealthy: intl.formatMessage({ id: 'enterprise.topology.unhealthy' })
    }),
    [intl]
  );

  const loadGraph = useCallback(async () => {
    const current = ++requestId.current;
    setLoading(true);
    try {
      const data = await queryTopologyGraph({
        only_anomalies: onlyAnomalies,
        include_routes: includeRoutes,
        include_gpu_instances: includeGpuInstances,
        aggregate_level: aggregateLevel
      });
      if (current === requestId.current) setGraph(data);
    } catch (err: any) {
      if (current !== requestId.current) return;
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      if (current === requestId.current) setLoading(false);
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
    return () => {
      requestId.current++;
    };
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
          if (controller.signal.aborted) return;
          if (done)
            throw new Error(
              intl.formatMessage({ id: 'enterprise.topology.liveDisconnected' })
            );
          buffer += decoder.decode(value, { stream: true });
          const parsed = parseSSEChunk(buffer);
          buffer = parsed.remainder;
          for (const evt of parsed.events) {
            if (evt.event === 'topology') {
              try {
                const payload = JSON.parse(evt.data) as TopologyGraph;
                if (
                  !Array.isArray(payload?.nodes) ||
                  !Array.isArray(payload?.edges)
                )
                  continue;
                requestId.current++;
                setLoading(false);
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

  const links = useMemo(() => topologyLinks(edges), [edges]);
  const nodeById = useMemo(
    () => new Map<string, TopologyNode>(nodes.map((n) => [n.id, n])),
    [nodes]
  );
  const selectedNode = selectedId ? nodeById.get(selectedId) || null : null;

  useEffect(() => {
    if (selectedId && !selectedNode) setSelectedId(null);
  }, [selectedId, selectedNode]);
  const related = (ids: string[] = []) =>
    ids.length ? (
      <div className={css.related}>
        {ids.map((id) => {
          const ref = nodeById.get(id);
          return ref ? (
            <button
              type="button"
              title={ref.label}
              key={id}
              onClick={() => setSelectedId(id)}
            >
              {ref.node_type === 'gpu_device' ? gpuTitle(ref) : ref.label}
            </button>
          ) : (
            <span key={id}>{id}</span>
          );
        })}
      </div>
    ) : (
      '—'
    );
  const controls = [
    {
      label: intl.formatMessage({ id: 'enterprise.topology.anomaliesOnly' }),
      checked: onlyAnomalies,
      change: setOnlyAnomalies
    },
    {
      label: intl.formatMessage({ id: 'enterprise.topology.routes' }),
      checked: includeRoutes,
      change: setIncludeRoutes
    },
    {
      label: intl.formatMessage({ id: 'enterprise.topology.gpuInstances' }),
      checked: includeGpuInstances,
      change: setIncludeGpuInstances
    }
  ];
  const liveLabel = intl.formatMessage({ id: 'enterprise.topology.live' });
  const refreshLabel = intl.formatMessage({ id: 'common.button.refresh' });
  return (
    <PageBox total={graph?.summary?.nodes}>
      <HeaderRight>
        <Space wrap size={12}>
          <span className={css.toggle}>
            {liveLabel}
            <Switch aria-label={liveLabel} checked={live} onChange={setLive} />
          </span>
          <Space.Compact>
            <Button
              aria-label={t('zoomOut')}
              title={t('zoomOut')}
              icon={<ZoomOutOutlined />}
              disabled={zoom <= 0.5}
              onClick={() =>
                setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))
              }
            />
            <Button
              title={t('fit')}
              style={{ minWidth: 68 }}
              onClick={() => setZoom(1)}
            >
              {Math.round(zoom * 100)}%
            </Button>
            <Button
              aria-label={t('zoomIn')}
              title={t('zoomIn')}
              icon={<ZoomInOutlined />}
              disabled={zoom >= 1.6}
              onClick={() =>
                setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))
              }
            />
          </Space.Compact>
          <Button
            aria-label={refreshLabel}
            title={refreshLabel}
            icon={<ReloadOutlined />}
            loading={loading}
            onClick={() => void loadGraph()}
          />
        </Space>
      </HeaderRight>
      <div className={css.root}>
        <ToolbarConfigProvider>
          <div className={css.toolbar}>
            <div className={css.filters}>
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
              {controls.map(({ label, checked, change }) => (
                <span className={css.toggle} key={label}>
                  {label}
                  <Switch
                    aria-label={label}
                    size="small"
                    checked={checked}
                    onChange={change}
                  />
                </span>
              ))}
            </div>
            {graph?.summary && (
              <div className={css.legend}>
                <span>
                  {t('links')} <strong>{graph.summary.edges}</strong>
                </span>
                {(['healthy', 'degraded', 'unhealthy'] as const).map((key) => (
                  <span key={key} data-health={key}>
                    <i />
                    {statusLabels[key]} <strong>{graph.summary[key]}</strong>
                  </span>
                ))}
              </div>
            )}
          </div>
        </ToolbarConfigProvider>
        {nodes.length === 0 ? (
          <div className={css.empty}>
            {loading ? (
              <Spin />
            ) : (
              <Empty
                description={
                  onlyAnomalies
                    ? t('noAnomalies')
                    : intl.formatMessage({ id: 'enterprise.topology.empty' })
                }
              />
            )}
          </div>
        ) : (
          <GraphView
            {...{
              nodes,
              edges,
              links,
              nodeById,
              layerLabels,
              statusLabels,
              zoom
            }}
            active={selectedNode?.id ?? null}
            select={setSelectedId}
            workersOnly={aggregateLevel === 'worker'}
            showRoutes={includeRoutes}
          />
        )}
      </div>
      <GSDrawer
        open={!!selectedNode}
        width={480}
        title={
          selectedNode && (
            <span className={css.drawerTitle} title={selectedNode.label}>
              {selectedNode.label}
            </span>
          )
        }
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
                  description={overloadText(
                    String(selectedNode.metadata.overload_reason),
                    t
                  )}
                />
              )}
              <Descriptions size="small" column={1} bordered>
                <Descriptions.Item label="ID">
                  <Typography.Text code>{selectedNode.id}</Typography.Text>
                </Descriptions.Item>
                <Descriptions.Item
                  label={intl.formatMessage({ id: 'common.table.type' })}
                >
                  {layerLabels[selectedNode.node_type]}
                </Descriptions.Item>
                <Descriptions.Item
                  label={intl.formatMessage({ id: 'common.table.status' })}
                >
                  <StatusDot
                    statusValue={{
                      status: resolveTopologyHealthStyle(selectedNode.health)
                        .dotStatus,
                      text: statusLabels[selectedNode.health]
                    }}
                  />
                </Descriptions.Item>

                <Descriptions.Item label={t('incoming')}>
                  {related(links.incoming.get(selectedNode.id))}
                </Descriptions.Item>
                <Descriptions.Item label={t('outgoing')}>
                  {related(links.outgoing.get(selectedNode.id))}
                </Descriptions.Item>
                {!!selectedNode.affected_by?.length && (
                  <Descriptions.Item
                    label={intl.formatMessage({
                      id: 'enterprise.topology.affectedBy'
                    })}
                  >
                    {related(selectedNode.affected_by)}
                  </Descriptions.Item>
                )}
                {!!selectedNode.impacts?.length && (
                  <Descriptions.Item
                    label={intl.formatMessage({
                      id: 'enterprise.topology.impacts'
                    })}
                  >
                    {related(selectedNode.impacts)}
                  </Descriptions.Item>
                )}
              </Descriptions>
              <details>
                <summary className={css.metadata}>
                  {intl.formatMessage({
                    id: 'benchmark.detail.summary.metadata'
                  })}
                </summary>
                <pre className={css.raw + ' ais-scroll-region'}>
                  {JSON.stringify(selectedNode.metadata || {}, null, 2)}
                </pre>
              </details>
            </Flex>
          </div>
        )}
      </GSDrawer>
    </PageBox>
  );
};

export default ResourceTopologyPage;
