import { ProgressBar } from '@tokenflash/core-ui';
import { Tooltip } from 'antd';
import type { ReactNode } from 'react';
import css from './resource-meter.module.less';

type MeterProps = {
  percent: number;
  label?: ReactNode;
  tone?: 'compute' | 'memory' | 'allocated' | 'disk';
  suffix?: ReactNode;
};

export default function ResourceMeter({
  percent,
  label,
  tone = 'compute',
  suffix
}: MeterProps) {
  if (!Number.isFinite(percent)) return <>—</>;
  const meter = (
    <span
      className={css.meter}
      data-tone={tone}
      data-capacity={tone === 'disk' && percent >= 90 ? 'high' : undefined}
      tabIndex={label ? 0 : undefined}
    >
      <span className={css.figure}>
        <span>{percent}%</span>
        {suffix}
      </span>
      <span className={css.track} aria-hidden>
        <ProgressBar percent={Math.max(0, Math.min(100, percent))} download />
      </span>
    </span>
  );
  return label ? (
    <Tooltip trigger={['hover', 'focus']} title={label}>
      {meter}
    </Tooltip>
  ) : (
    meter
  );
}
