import { RequestNotice } from '@/pages/_components/monitoring';
import { AvailabilityNotice } from '@/pages/llmodels/detail/components/metric-state';
import { metricStateMessageId } from '@/pages/llmodels/detail/utils/metric-state';
import { useIntl } from '@umijs/max';
import { Alert, Button } from 'antd';
import { useResource } from '../config/context';
import { useResourceIntl } from '../hooks/use-resource-intl';
import { historyQueryFailed, samplingIsStale } from '../utils/metrics';

export default function CollectionNotice() {
  const { metrics, changeScope } = useResource();
  const intl = useIntl();
  const t = useResourceIntl();
  if (!metrics.stale && historyQueryFailed(metrics.data)) {
    return (
      <Alert
        type="warning"
        showIcon
        title={t('historyQueryFailed')}
        action={
          <Button
            size="small"
            loading={metrics.loading}
            onClick={() => changeScope({})}
          >
            {intl.formatMessage({ id: 'common.button.retry' })}
          </Button>
        }
      />
    );
  }
  const reason = metrics.data?.reason;
  const reasonMessageId = metricStateMessageId({ reason });
  const showAvailabilityNotice = Boolean(
    !metrics.stale &&
    metrics.data &&
    !metrics.data.available &&
    reason &&
    reasonMessageId !== 'modelMonitoring.state.no_data' &&
    reasonMessageId !== 'modelMonitoring.state.no_samples'
  );
  return (
    <>
      <RequestNotice state={metrics} showLoading={false} />
      {showAvailabilityNotice && metrics.data && (
        <AvailabilityNotice
          available={false}
          reason={metrics.data.reason}
          history
        />
      )}
      {!metrics.stale && samplingIsStale(metrics.data?.metrics) && (
        <Alert type="warning" showIcon title={t('samplingStale')} />
      )}
    </>
  );
}
