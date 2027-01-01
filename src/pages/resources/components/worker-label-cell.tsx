import { AutoTooltip } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Flex } from 'antd';
import { isFilterableLabelKey } from '../utils/worker-labels';
import styles from './worker-label-cell.module.less';

interface WorkerLabelCellProps {
  labels: Record<string, string>;
  workerName?: string;
  onFilter: (label: string) => void;
}

export default function WorkerLabelCell({
  labels,
  workerName,
  onFilter
}: WorkerLabelCellProps) {
  const intl = useIntl();

  return (
    <Flex gap={5} wrap className={styles.group}>
      {Object.entries(labels || {}).map(([key, value]) => {
        const pair = `${key}=${value}`;
        const text = `${key}: ${value}`;
        const filterable = isFilterableLabelKey(key);
        // The adjacent identity column already spells this value out.
        const namesThisWorker =
          key === 'worker-name' && !!workerName && workerName === value;
        return (
          <AutoTooltip
            key={key}
            maxWidth="100%"
            tooltipProps={{ trigger: ['hover', 'focus'] }}
            title={text}
            showTitle={namesThisWorker}
            className={filterable ? styles.label : undefined}
            role={filterable ? 'button' : undefined}
            tabIndex={filterable ? 0 : undefined}
            aria-label={
              filterable
                ? intl.formatMessage(
                    { id: 'resources.filter.label.action' },
                    { label: text }
                  )
                : undefined
            }
            onClick={
              filterable
                ? (event) => {
                    event.stopPropagation();
                    onFilter(pair);
                  }
                : undefined
            }
            onKeyDown={
              filterable
                ? (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      event.stopPropagation();
                      onFilter(pair);
                    }
                  }
                : undefined
            }
          >
            {namesThisWorker ? key : text}
          </AutoTooltip>
        );
      })}
    </Flex>
  );
}
