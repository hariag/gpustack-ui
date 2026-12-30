import { convertFileSize } from '@/utils';
import {
  AutoTooltip,
  CardWrapper,
  IconFont,
  SectionTitle
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Col, Flex, Pagination, Row, Tooltip } from 'antd';
import { useState } from 'react';
import type { ListItem } from '../config/types';
import { resourceHref } from '../detail/utils/navigation';
import css from './worker-map.module.less';

const percent = (value?: number | null) =>
  typeof value === 'number' && Number.isFinite(value)
    ? Math.round(value) + '%'
    : '—';

export default function WorkerMap({
  workers,
  inList = false
}: {
  workers: ListItem[];
  inList?: boolean;
}) {
  const intl = useIntl(),
    zh = intl.locale?.startsWith('zh');
  const [page, setPage] = useState(1);
  const pageSize = inList ? Math.max(1, workers.length) : 6;
  const current = Math.min(
    page,
    Math.max(1, Math.ceil(workers.length / pageSize))
  );
  return (
    <Flex vertical gap={16}>
      <Flex justify="space-between" align="center" gap={12} wrap>
        <SectionTitle>
          {zh ? '节点与 GPU 拓扑' : 'Worker and GPU topology'}
        </SectionTitle>
        <Flex align="center" gap={12}>
          {workers.length > pageSize && (
            <Pagination
              size="small"
              total={workers.length}
              current={current}
              pageSize={pageSize}
              showSizeChanger={false}
              onChange={setPage}
            />
          )}
          {!inList && (
            <Button type="link" href="#/resources/workers">
              {intl.formatMessage({ id: 'resources.nodes' })} →
            </Button>
          )}
        </Flex>
      </Flex>
      <Row gutter={[20, 20]}>
        {workers
          .slice((current - 1) * pageSize, current * pageSize)
          .map((worker) => {
            const devices = worker.status?.gpu_devices || [];
            const samples = devices
              .map((d) => d.core?.utilization_rate)
              .filter(
                (n): n is number => typeof n === 'number' && Number.isFinite(n)
              );
            const avg = samples.length
              ? samples.reduce((sum, n) => sum + n, 0) / samples.length
              : null;
            const target = { kind: 'worker' as const, id: String(worker.id) };
            return (
              <Col key={worker.id} xs={24} lg={12} xxl={8}>
                <CardWrapper
                  style={{ height: '100%', padding: 22, borderRadius: 18 }}
                >
                  <Flex vertical gap={14}>
                    <Flex align="center" justify="space-between" gap={8}>
                      <AutoTooltip ghost>
                        <a className={css.name} href={resourceHref(target)}>
                          {worker.name}
                        </a>
                      </AutoTooltip>
                      <span className={css.state} data-state={worker.state}>
                        {intl.formatMessage({
                          id:
                            'dashboard.overview.resourceState.' + worker.state,
                          defaultMessage: worker.state
                        })}
                      </span>
                    </Flex>
                    <Flex justify="space-evenly" align="center" gap={12}>
                      <div aria-hidden className={css.server} />
                      <Flex vertical gap={6}>
                        <span className={css.muted}>
                          {intl.formatMessage({
                            id: 'dashboard.gpuutilization'
                          })}
                        </span>
                        <strong className={css.figure}>{percent(avg)}</strong>
                        <span className={css.muted}>
                          CPU {percent(worker.status?.cpu?.utilization_rate)}
                          　·　GPU × {devices.length}
                        </span>
                      </Flex>
                    </Flex>
                    {!!devices.length && (
                      <div className={css.slots}>
                        {devices.map((gpu, i) => {
                          const load = gpu.core?.utilization_rate;
                          const deviceId = gpu.id;
                          const title = [
                            gpu.name,
                            percent(load),
                            gpu.memory?.total
                              ? convertFileSize(gpu.memory.total)
                              : null,
                            gpu.temperature != null
                              ? gpu.temperature + ' °C'
                              : null
                          ]
                            .filter(Boolean)
                            .join(' · ');
                          const href = deviceId
                            ? resourceHref({
                                kind: 'gpu',
                                id: String(worker.id),
                                deviceId
                              })
                            : resourceHref(target);
                          return (
                            <Tooltip key={deviceId || i} title={title}>
                              <a
                                href={href}
                                className={css.chip}
                                aria-label={
                                  worker.name +
                                  ' GPU ' +
                                  gpu.index +
                                  ' ' +
                                  title
                                }
                                style={{
                                  background: `color-mix(in srgb, var(--ant-color-primary) ${Math.min(30, Math.max(4, (load || 0) * 0.28))}%, var(--ant-color-bg-container))`
                                }}
                              >
                                <span>#{gpu.index}</span>
                                <b>{percent(load)}</b>
                              </a>
                            </Tooltip>
                          );
                        })}
                      </div>
                    )}
                    <Flex justify="space-between" align="center" wrap>
                      <Button
                        type="link"
                        size="small"
                        href={resourceHref(target, undefined, 'topology')}
                        icon={<IconFont type="icon-cluster-outline" />}
                      >
                        {zh ? '互联拓扑' : 'Topology'}
                      </Button>
                      <Button
                        type="link"
                        size="small"
                        href={resourceHref(target, undefined, 'monitoring')}
                      >
                        {intl.formatMessage({
                          id: 'resources.metrics.details'
                        })}{' '}
                        →
                      </Button>
                    </Flex>
                  </Flex>
                </CardWrapper>
              </Col>
            );
          })}
      </Row>
    </Flex>
  );
}
