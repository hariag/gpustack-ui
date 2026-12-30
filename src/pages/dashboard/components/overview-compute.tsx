import { queryWorkersList } from '@/pages/resources/apis';
import WorkerMap from '@/pages/resources/components/worker-map';
import type { ListItem } from '@/pages/resources/config/types';
import { useIntl } from '@umijs/max';
import { Alert, Button, Empty, Spin } from 'antd';
import { useEffect, useState } from 'react';

export default function OverviewCompute({ clusterId }: { clusterId?: number }) {
  const intl = useIntl();
  const [attempt, setAttempt] = useState(0);
  const [workers, setWorkers] = useState<ListItem[]>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    queryWorkersList(
      { page: -1, cluster_id: clusterId },
      { signal: controller.signal, skipErrorHandler: true }
    )
      .then((res) => {
        if (!controller.signal.aborted) setWorkers(res.items);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [attempt, clusterId]);
  if (failed)
    return (
      <Alert
        type="error"
        showIcon
        title={intl.formatMessage({ id: 'dashboard.overview.loadError' })}
        action={
          <Button
            onClick={() => {
              setFailed(false);
              setAttempt((v) => v + 1);
            }}
          >
            {intl.formatMessage({ id: 'dashboard.overview.retry' })}
          </Button>
        }
      />
    );
  if (!workers) return <Spin />;
  return workers.length ? <WorkerMap workers={workers} /> : <Empty />;
}
