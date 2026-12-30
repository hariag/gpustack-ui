import { useIntl } from '@umijs/max';
import css from './usage-hint.module.less';

interface UsageHintProps {
  state:
    | 'empty'
    | 'unavailable'
    | 'noBreakdown'
    | 'noTrend'
    | 'events'
    | 'noPlots';
  height?: number;
  resource?: string;
}

export default function UsageHint({
  state,
  height = 84,
  resource
}: UsageHintProps) {
  const intl = useIntl();
  return (
    <div className={css.hint} style={{ minHeight: height }} role="status">
      <svg
        className={css.glyph}
        aria-hidden="true"
        viewBox="0 0 36 36"
        fill="none"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="10"
          fill="currentColor"
          opacity=".09"
        />
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M10 25h16M12 21v-5M18 21V11M24 21v-8" />
        </g>
      </svg>
      <span>
        {state === 'empty' && resource
          ? intl.formatMessage({ id: 'usage.hint.noUsage' }, { resource })
          : intl.formatMessage({ id: `usage.hint.${state}` })}
      </span>
    </div>
  );
}
