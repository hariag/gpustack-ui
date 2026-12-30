import { HelpTooltip } from '@/pages/_components/monitoring';
import { displayValue, finite } from '@/pages/llmodels/detail/utils/metrics';
import { ReloadOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, Col, Flex, Row, Typography } from 'antd';
import { useResource } from '../config/context';
import type { ResourceTab } from '../config/types';
import {
  resourceSampleCopy,
  useResourceIntl
} from '../hooks/use-resource-intl';
import overviewStyles from '../overview-tab/index.module.less';
import { reportedGPUCount, smallMemorySample } from '../utils/metrics';
import styles from './detail.module.less';

export default function CurrentResourceStats() {
  const { detail, setTab, refresh } = useResource();
  const intl = useIntl();
  const t = useResourceIntl();
  const data = detail.data!,
    worker = data.worker;
  const sample = resourceSampleCopy(worker.state, t);
  const device = data.devices.find((d) => d.id === data.selected_device_id);
  const stats: {
    label: string;
    value?: number | null;
    unit: string;
    bytes?: boolean;
    total?: number | null;
    tab?: ResourceTab;
  }[] = device
    ? [
        {
          label: t('gpuUtilization'),
          value: device.current?.gpu_utilization,
          unit: '%'
        },
        {
          label: t('gpuMemory'),
          value: device.current?.gpu_memory_used,
          unit: 'GiB',
          bytes: true,
          total: device.current?.gpu_memory_total
        },
        { label: t('gpuPower'), value: device.current?.gpu_power, unit: 'W' },
        {
          label: t('gpuTemperature'),
          value: device.current?.gpu_temperature,
          unit: '°C'
        }
      ]
    : [
        {
          label: t('cpu'),
          value: worker.status?.cpu?.utilization_rate,
          unit: '%'
        },
        {
          label: t('hostMemory'),
          value: worker.status?.memory?.used,
          unit: 'GiB',
          bytes: true,
          total: worker.status?.memory?.total
        },
        {
          label: intl.formatMessage({ id: 'resources.table.gpu' }),
          value: reportedGPUCount(
            worker.status?.gpu_devices,
            data.devices.length
          ),
          unit: ''
        },
        {
          label: t('relatedInstances'),
          value: data.instances.length,
          unit: '',
          tab: 'instances' as const
        }
      ];
  return (
    <Flex vertical gap={16}>
      <Flex gap={6} align="center" justify="space-between">
        <Flex align="center" gap={4}>
          <Typography.Text type="secondary">{sample.label}</Typography.Text>
          <HelpTooltip label={sample.label} content={sample.help} />
        </Flex>
        <Button
          type="text"
          size="small"
          icon={<ReloadOutlined />}
          aria-label={t('refresh')}
          onClick={() => void refresh()}
          loading={detail.loading}
        />
      </Flex>
      <Row gutter={[16, 16]}>
        {stats.map((s) => {
          const precise = s.bytes ? smallMemorySample(s.value) : null;
          return (
            <Col xs={12} lg={6} key={s.label}>
              <div className={styles.stat}>
                <span className={styles.statLabel}>{s.label}</span>
                <div className={styles.statValue}>
                  {s.tab ? (
                    <Button
                      type="link"
                      className={overviewStyles.tabAction}
                      onClick={() => setTab(s.tab!)}
                    >
                      {s.value ?? '—'}
                    </Button>
                  ) : precise ? (
                    <>
                      {displayValue(precise.value, undefined, intl.locale)}
                      <span className={styles.statUnit}>{precise.unit}</span>
                    </>
                  ) : (
                    displayValue(
                      s.value,
                      s.bytes ? 'bytes' : undefined,
                      intl.locale
                    )
                  )}
                  {finite(s.total) != null ? (
                    <span className={styles.statUnit}>
                      / {displayValue(s.total, 'bytes', intl.locale)}{' '}
                      {s.unit || 'GiB'}
                    </span>
                  ) : (
                    !precise &&
                    s.unit &&
                    finite(s.value) != null && (
                      <span className={styles.statUnit}>{s.unit}</span>
                    )
                  )}
                </div>
              </div>
            </Col>
          );
        })}
      </Row>
    </Flex>
  );
}
