import { IconFont } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Flex } from 'antd';
import styles from './resource-summary.module.less';

type Metric = [icon: string, zh: string, en: string, value: number | string];

interface Props<T> {
  source: { dataList: T[]; total: number; loadend: boolean };
  heading: [string, string, string];
  metrics: (items: T[]) => Metric[];
}

// Only the API's total is scoped to the full result. Inventory statistics
// summarize the displayed records, including any live watch updates.
export default function ResourceSummary<T>({
  source,
  heading,
  metrics
}: Props<T>) {
  const intl = useIntl();
  const zh = intl.locale?.startsWith('zh');
  const { dataList, total } = source;
  if (!dataList?.length) return null;
  const prefix = total > dataList.length ? (zh ? '本页 · ' : 'Page · ') : '';
  const items: Metric[] = [[...heading, total], ...metrics(dataList)];
  return (
    <div className={styles.summary}>
      {items.map(([icon, cn, en, value], index) => (
        <Flex key={en} align="center" gap={14} className={styles.metric}>
          <span className={styles.symbol} aria-hidden>
            <IconFont type={icon} />
          </span>
          <Flex gap={3} vertical>
            <span className={styles.label}>
              {index ? prefix : ''}
              {zh ? cn : en}
            </span>
            <strong className={styles.value}>
              {typeof value === 'number'
                ? value.toLocaleString(intl.locale)
                : value}
            </strong>
          </Flex>
        </Flex>
      ))}
    </div>
  );
}
