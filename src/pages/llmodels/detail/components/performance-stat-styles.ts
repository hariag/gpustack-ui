import { createStyles } from 'antd-style';

// Deployment summaries share one visual scale, including wrapped explanations.
export default createStyles(({ css }) => ({
  card: css`
    height: 100%;
    min-width: 0;
    padding: var(--ant-padding) var(--ant-padding-lg);
    border: 1px solid var(--ant-color-border-secondary);
    border-radius: var(--ant-border-radius-lg);
    background:
      linear-gradient(
        230deg,
        color-mix(in srgb, var(--ant-color-primary) 6%, transparent),
        transparent 50%
      ),
      var(--ant-color-bg-container);
    font-size: var(--ant-font-size);
    line-height: var(--ant-line-height);
  `,
  labelRow: css`
    min-height: 28px;
    &::before {
      content: '';
      flex: none;
      width: 3px;
      height: 14px;
      border-radius: 2px;
      background-color: var(--ant-color-primary);
    }
  `,
  labelMain: css`
    min-width: 0;
    flex: 1;
  `,
  label: css`
    min-width: 0;
    color: var(--ant-color-text-secondary);
    overflow-wrap: anywhere;
  `,
  badge: css`
    margin-inline-start: 0;
    padding: 1px 8px;
    border-radius: var(--ant-border-radius);
    background: var(--ant-color-fill-secondary);
    color: var(--ant-color-text-secondary);
    font-size: var(--font-size-caption);
    font-weight: var(--font-weight-medium);
    line-height: 20px;
    flex-shrink: 0;
    white-space: nowrap;
  `,
  value: css`
    margin-block: var(--ant-margin-xs);
    font-size: 26px;
    font-weight: 600;
    line-height: 28px;
    font-variant-numeric: tabular-nums;

    [data-pd-performance] & {
      font-size: clamp(
        var(--ant-font-size-heading-4),
        1.5vw,
        var(--ant-font-size-heading-3)
      );
    }
  `,
  unit: css`
    margin-inline-start: var(--ant-margin-xxs);
    font-weight: 400;
    color: var(--ant-color-text-secondary);
    font-size: var(--ant-font-size);
  `,
  note: css`
    max-height: 2lh;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    color: var(--ant-color-text-secondary);
    overflow-wrap: anywhere;
  `
}));
