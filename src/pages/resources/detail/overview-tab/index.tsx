import { ChartInteractionHelp } from '@/pages/_components/monitoring';
import { scopeTimeLabel } from '@/pages/llmodels/detail/utils/time-range';
import { TextAttribute } from '@tokenflash/core-ui';
import { Button, Flex } from 'antd';
import CollectionNotice from '../components/collection-notice';
import CurrentResourceStats from '../components/current-stats';
import styles from '../components/detail.module.less';
import MetricGrid, { useHardwareCharts } from '../components/metric-grid';
import { useResource } from '../config/context';
import { useResourceIntl } from '../hooks/use-resource-intl';
import InstancesTab from '../instances-tab';
import { historyQueryFailed } from '../utils/metrics';
import GPUInventory from './components/gpu-inventory';

export default function OverviewTab() {
  const { detail, metrics, scope, target, setTab } = useResource();
  const t = useResourceIntl();
  const charts = useHardwareCharts();
  const data = detail.data!;
  const device = data.devices.find((d) => d.id === data.selected_device_id);
  return (
    <Flex vertical gap={16}>
      <CurrentResourceStats />
      {!device && <GPUInventory />}
      <Flex justify="space-between" align="center" gap={12}>
        <Flex gap={6} align="center">
          <h2 className={styles.sectionTitle}>{t('trends')}</h2>
          <span title={scopeTimeLabel(scope)}>
            <TextAttribute variant="filled" className={styles.statBadge}>
              {scope.start == null ? scope.window : t('custom')}
            </TextAttribute>
          </span>
          <ChartInteractionHelp contextNote={t('physicalHelp')} />
        </Flex>
        <Button
          type="link"
          size="small"
          style={{ paddingInline: 0 }}
          onClick={() => setTab('monitoring')}
        >
          {t('viewMonitoring')} →
        </Button>
      </Flex>
      <CollectionNotice />
      {(metrics.stale || !historyQueryFailed(metrics.data)) && (
        <MetricGrid
          charts={
            device
              ? charts.gpu.slice(0, 2)
              : [
                  charts.host[0],
                  data.devices.length ? charts.gpu[0] : charts.host[1]
                ]
          }
        />
      )}
      {target.kind === 'gpu' && (
        <>
          <Flex justify="space-between" align="center">
            <h2 className={styles.sectionTitle}>{t('relatedInstances')}</h2>
            <Button
              type="link"
              size="small"
              style={{ paddingInline: 0 }}
              onClick={() => setTab('instances')}
            >
              {t('viewAll')} →
            </Button>
          </Flex>
          <InstancesTab compact />
        </>
      )}
    </Flex>
  );
}
