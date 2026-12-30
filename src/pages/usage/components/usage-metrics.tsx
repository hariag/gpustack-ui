import { useIntl } from '@umijs/max';
import { formatUsageNumber } from '../utils/format-usage-number';
import MetricLabel from './metric-label';
import css from './usage-metrics.module.less';

interface Metric {
  label: string;
  value?: number | null;
  unit?: string;
  help?: boolean;
}

export default function UsageMetrics({ items }: { items: Metric[] }) {
  const intl = useIntl();
  return (
    <dl className={css.metrics}>
      {items.map(({ label, value, unit, help }) => {
        const text = intl.formatMessage({ id: label });
        return (
          <div key={label} className={css.item}>
            <dt>
              {help ? (
                <MetricLabel
                  text={text}
                  tooltip={intl.formatMessage({ id: `${label}.tip` })}
                />
              ) : (
                text
              )}
            </dt>
            <dd>{formatUsageNumber(value, intl.locale, unit)}</dd>
          </div>
        );
      })}
    </dl>
  );
}
