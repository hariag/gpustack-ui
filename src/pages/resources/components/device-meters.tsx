import { DownOutlined } from '@ant-design/icons';
import { InfoColumn } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Flex, Popover } from 'antd';
import _ from 'lodash';
import { useState } from 'react';
import { memoryFields } from '../config/memory-fields';
import type { GPUDeviceItem } from '../config/types';
import { gpuDeviceId } from '../utils/gpu-device-id';
import {
  calcMemoryAllocation,
  calcMemoryUtilization,
  formatUtilizationPercent
} from '../utils/utilization';
import GPUAllocationCell from './gpu-allocation-cell';
import ResourceMeter from './resource-meter';
import css from './resource-meter.module.less';

type Metric = 'compute' | 'memory' | 'allocated';

function reading(gpu: GPUDeviceItem, metric: Metric) {
  if (metric === 'compute')
    return formatUtilizationPercent(gpu.core?.utilization_rate, 2);
  if (metric === 'memory') return calcMemoryUtilization(gpu.memory);
  return calcMemoryAllocation(gpu.memory);
}

const metricTitles = {
  compute: 'resources.table.utilization',
  memory: 'resources.table.vramutilization',
  allocated: 'resources.table.vramallocated'
};

export default function DeviceMeters({
  devices,
  metric,
  workerName
}: {
  devices?: (GPUDeviceItem | null)[] | null;
  metric: Metric;
  workerName: string;
}) {
  const intl = useIntl();
  const [open, setOpen] = useState(false);
  const cards: GPUDeviceItem[] = _.sortBy(_.compact(devices), ['index']);
  if (!cards.length) return <>—</>;
  const grouped = cards.length > 3;
  function detail() {
    return (
      <Flex
        vertical
        gap={grouped ? 0 : 6}
        className={grouped ? css.detail : undefined}
        style={grouped ? undefined : { width: '100%' }}
      >
        {cards.map((gpu, i) => {
          const percent = reading(gpu, metric);
          return (
            <span
              className={css.device}
              key={gpu.id || gpuDeviceId(workerName, gpu) || i}
            >
              <span className={css.indicator}>[{gpu.index ?? '–'}]</span>
              {grouped && <span className={css.deviceName}>{gpu.name}</span>}
              {metric === 'allocated' ? (
                <GPUAllocationCell
                  gpuId={gpu.id || gpuDeviceId(workerName, gpu)}
                  index={gpu.index}
                  memory={gpu.memory}
                />
              ) : percent === null ? (
                '-'
              ) : (
                <ResourceMeter
                  percent={percent}
                  tone={metric}
                  label={
                    metric === 'memory' && gpu.memory ? (
                      <InfoColumn
                        fieldList={memoryFields(gpu.memory)}
                        data={gpu.memory}
                      />
                    ) : undefined
                  }
                />
              )}
            </span>
          );
        })}
      </Flex>
    );
  }
  if (!grouped) return detail();
  const samples = cards
    .map((gpu) => reading(gpu, metric))
    .filter((v): v is number => v !== null);
  const avg = samples.length ? _.round(_.mean(samples), 1) : null;
  const label = intl.formatMessage({ id: metricTitles[metric] });
  const summary = intl.formatMessage({ id: 'resources.table.deviceAverage' });
  const suffix = (
    <span className={css.indicator}>
      {summary} <DownOutlined aria-hidden style={{ fontSize: 9 }} />
    </span>
  );
  return (
    <Popover
      trigger="click"
      placement="bottom"
      open={open}
      onOpenChange={setOpen}
      title={label}
      content={detail}
      destroyOnHidden
    >
      <button
        className={css.rollup}
        type="button"
        aria-expanded={open}
        aria-label={`${workerName} · ${label} · ${summary} ${avg === null ? '—' : avg + '%'} · ${cards.length} GPU`}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
        onClick={(event) => event.stopPropagation()}
      >
        {avg === null ? (
          <span className={css.figure}>—{suffix}</span>
        ) : (
          <ResourceMeter percent={avg} tone={metric} suffix={suffix} />
        )}
      </button>
    </Popover>
  );
}
