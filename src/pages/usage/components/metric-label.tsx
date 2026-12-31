import { QuestionCircleOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
import React from 'react';
import css from './usage-metrics.module.less';

/**
 * KPI card caption with a trailing help icon. The metering metrics
 * (GPU-Hours vs Instance-Hours, GB-Days vs GB-Hours) aren't self-evident, so
 * each label carries a one-line explanation behind the standard question-mark.
 */
const MetricLabel: React.FC<{
  text: string;
  tooltip: React.ReactNode;
}> = ({ text, tooltip }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
    {text}
    <Tooltip
      trigger={['hover', 'focus']}
      title={tooltip}
      styles={{ root: { maxWidth: 320 } }}
    >
      <span
        role="img"
        onClick={(event) => event.stopPropagation()}
        tabIndex={0}
        aria-label={typeof tooltip === 'string' ? tooltip : text}
        className={css.help}
      >
        <QuestionCircleOutlined aria-hidden="true" />
      </span>
    </Tooltip>
  </span>
);

export default MetricLabel;
