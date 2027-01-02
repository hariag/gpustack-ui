import { convertFileSize } from '@/utils';
import { HistoryOutlined } from '@ant-design/icons';
import {
  AutoTooltip,
  CardWrapper,
  IconFont,
  StatusDot
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Col, Flex, Pagination, Row, Tooltip } from 'antd';
import { useState } from 'react';
import { status, WorkerStatusMapValue } from '../config';
import type { ListItem } from '../config/types';
import { resourceHref } from '../detail/utils/navigation';
import { gpuDeviceId } from '../utils/gpu-device-id';
import css from './worker-map.module.less';

const percent = (value?: number | null) =>
  typeof value === 'number' && Number.isFinite(value)
    ? Math.round(value) + '%'
    : '—';

function WorkerLinks({ workerId }: { workerId: string }) {
  const intl = useIntl();
  const target = { kind: 'worker' as const, id: workerId };
  return (
    <Flex justify="space-between" align="center" wrap>
      <Button
        type="link"
        size="small"
        href={resourceHref(target, undefined, 'topology')}
        icon={<IconFont type="icon-cluster-outline" />}
      >
        {intl.formatMessage({ id: 'resources.worker.interconnect' })}
      </Button>
      <Button
        type="link"
        size="small"
        href={resourceHref(target, undefined, 'monitoring')}
      >
        {intl.formatMessage({ id: 'resources.metrics.details' })} →
      </Button>
    </Flex>
  );
}

export default function WorkerMap({
  workers,
  onViewGpus,
  inList = false
}: {
  workers: Pick<ListItem, 'id' | 'name' | 'state' | 'status'>[];
  onViewGpus?: () => void;
  inList?: boolean;
}) {
  const intl = useIntl();
  const [page, setPage] = useState(1);
  const expanded = inList && workers.length === 1;
  const pageSize = inList ? Math.max(1, workers.length) : 6;
  const current = Math.min(
    page,
    Math.max(1, Math.ceil(workers.length / pageSize))
  );
  const visibleWorkers = workers.slice(
    (current - 1) * pageSize,
    current * pageSize
  );
  const hasLastReport = visibleWorkers.some(
    (worker) =>
      worker.state !== 'ready' &&
      (worker.status?.cpu ||
        worker.status?.memory ||
        worker.status?.gpu_devices?.length)
  );
  return (
    <Flex vertical gap={16}>
      <Flex justify="space-between" align="center" gap={12} wrap>
        <Flex align="center" gap={12} wrap>
          <h2 className={css.heading}>
            {intl.formatMessage({ id: 'resources.worker.topology' })}
          </h2>
          {hasLastReport && (
            <Flex align="center" gap={6} className={css.muted}>
              <HistoryOutlined aria-hidden />
              {intl.formatMessage({ id: 'resourceDetail.lastReportedHint' })}
            </Flex>
          )}
        </Flex>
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
          {(inList || !!onViewGpus) && (
            <Button
              size="small"
              type="link"
              href={onViewGpus ? undefined : '#/resources/gpus'}
              onClick={onViewGpus}
            >
              {intl.formatMessage({ id: 'resources.gpu.all' })} →
            </Button>
          )}
          {!inList && !onViewGpus && (
            <Button type="link" href="#/resources/workers">
              {intl.formatMessage({ id: 'resources.nodes' })} →
            </Button>
          )}
        </Flex>
      </Flex>
      <Row gutter={[20, 20]}>
        {visibleWorkers.map((worker) => {
          const devices = (worker.status?.gpu_devices || [])
            .filter(Boolean)
            .sort((a, b) => a.index - b.index);
          const wide = expanded && devices.length > 0;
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
            <Col
              key={worker.id}
              xs={24}
              lg={expanded ? 24 : 12}
              xxl={expanded ? 24 : workers.length === 2 ? 12 : 8}
            >
              <CardWrapper
                style={{ height: '100%', padding: 22, borderRadius: 18 }}
              >
                <div className={wide ? css.overview : css.compact}>
                  <Flex vertical gap={14}>
                    <Flex align="center" justify="space-between" gap={8}>
                      <AutoTooltip ghost>
                        <a className={css.name} href={resourceHref(target)}>
                          {worker.name}
                        </a>
                      </AutoTooltip>
                      <span className={css.state} data-state={worker.state}>
                        <StatusDot
                          statusValue={{
                            status: status[worker.state] || status.not_ready,
                            text: intl.formatMessage({
                              id:
                                'dashboard.overview.resourceState.' +
                                worker.state,
                              defaultMessage:
                                WorkerStatusMapValue[worker.state] ||
                                worker.state
                            })
                          }}
                        />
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
                          {'\u3000·\u3000'}GPU × {devices.length}
                        </span>
                      </Flex>
                    </Flex>
                    {wide && <WorkerLinks workerId={target.id} />}
                  </Flex>
                  {!!devices.length && (
                    <div className={wide ? css.rack : css.slots}>
                      {devices.map((gpu, i) => {
                        const load = gpu.core?.utilization_rate;
                        const deviceId =
                          gpu.id || gpuDeviceId(worker.name, gpu);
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
                          ? resourceHref({ kind: 'gpu', id: deviceId })
                          : resourceHref(target);
                        return (
                          <Tooltip key={deviceId || i} title={title}>
                            <a
                              href={href}
                              className={wide ? css.slot : css.chip}
                              aria-label={
                                worker.name + ' GPU ' + gpu.index + ' ' + title
                              }
                              style={
                                wide
                                  ? undefined
                                  : {
                                      background: `color-mix(in srgb, var(--ant-color-primary) ${Math.min(30, Math.max(4, (load || 0) * 0.28))}%, var(--ant-color-bg-container))`
                                    }
                              }
                            >
                              {wide ? (
                                <>
                                  <Flex
                                    justify="space-between"
                                    align="center"
                                    gap={8}
                                  >
                                    <span className={css.ordinal}>
                                      GPU {gpu.index}
                                    </span>
                                    <span className={css.model}>
                                      {gpu.name}
                                    </span>
                                  </Flex>
                                  <Flex
                                    justify="space-between"
                                    gap={6}
                                    align="center"
                                  >
                                    <span className={css.muted}>
                                      {intl.formatMessage({
                                        id: 'resources.table.utilization'
                                      })}{' '}
                                      <b>{percent(load)}</b>
                                    </span>
                                    <span className={css.muted}>
                                      {gpu.temperature != null
                                        ? gpu.temperature + ' °C'
                                        : '—'}
                                    </span>
                                  </Flex>
                                  <span className={css.memory}>
                                    {intl.formatMessage({
                                      id: 'resources.table.vram'
                                    })}
                                    {'\u3000'}
                                    {typeof gpu.memory?.used === 'number'
                                      ? convertFileSize(gpu.memory.used)
                                      : '—'}{' '}
                                    /{' '}
                                    {gpu.memory?.total
                                      ? convertFileSize(gpu.memory.total)
                                      : '—'}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span>#{gpu.index}</span>
                                  <b>{percent(load)}</b>
                                </>
                              )}
                            </a>
                          </Tooltip>
                        );
                      })}
                    </div>
                  )}
                  {!wide && <WorkerLinks workerId={target.id} />}
                </div>
              </CardWrapper>
            </Col>
          );
        })}
      </Row>
    </Flex>
  );
}
