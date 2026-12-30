import { AvailabilityNotice } from '@/pages/llmodels/detail/components/metric-state';
import { metricStateMessageId } from '@/pages/llmodels/detail/utils/metric-state';
import { samplingIsStale } from '@/pages/resources/detail/utils/metrics';
import { useIntl } from '@umijs/max';
import { Alert, Button } from 'antd';
import { useClusterDetailContext } from '../config/context';

export const isClusterHistoryMissing = (metrics: {
  error?: unknown;
  data?: unknown;
}) =>
  !metrics.data &&
  (metrics.error as { response?: { status?: number } } | null)?.response
    ?.status === 404;

export default function ClusterMonitoringNotice() {
  const { metrics, refresh } = useClusterDetailContext();
  const intl = useIntl();

  if (metrics.stale) {
    return (
      <Alert
        showIcon
        type="warning"
        title={intl.formatMessage({ id: 'modelMonitoring.stale' })}
      />
    );
  }

  if (metrics.error && !metrics.data) {
    if (isClusterHistoryMissing(metrics)) {
      return (
        <Alert
          showIcon
          type="info"
          title={intl.formatMessage({
            id: 'clusters.monitoring.historyMissing'
          })}
          action={
            <Button
              type="link"
              size="small"
              loading={metrics.loading}
              onClick={() => void refresh()}
            >
              {intl.formatMessage({ id: 'common.button.retry' })}
            </Button>
          }
        />
      );
    }
    const restricted = (metrics.error as any)?.response?.status === 403;
    return (
      <Alert
        showIcon
        type="warning"
        title={intl.formatMessage({
          id: restricted
            ? 'modelMonitoring.state.restricted'
            : 'clusters.monitoring.loadError'
        })}
      />
    );
  }

  const reason = metrics.data?.reason;
  const reasonMessageId = metricStateMessageId({ reason });
  const unavailable = Boolean(
    metrics.data &&
    !metrics.data.available &&
    reason &&
    reasonMessageId !== 'modelMonitoring.state.no_data' &&
    reasonMessageId !== 'modelMonitoring.state.no_samples'
  );
  const staleSampling = samplingIsStale(metrics.data?.metrics);

  if (!unavailable && !staleSampling) {
    return null;
  }

  return (
    <>
      {unavailable && metrics.data && (
        <AvailabilityNotice
          available={false}
          reason={metrics.data.reason}
          history
        />
      )}
      {staleSampling && (
        <Alert
          type="warning"
          showIcon
          title={intl.formatMessage({ id: 'resourceDetail.samplingStale' })}
        />
      )}
    </>
  );
}
