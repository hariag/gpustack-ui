import { useIntl } from '@umijs/max';
import { Alert, Button } from 'antd';
import { useDetail } from '../config/context';

const RuntimeNotice = () => {
  const intl = useIntl();
  const { runtime, refresh } = useDetail();
  return (
    <Alert
      type="warning"
      showIcon
      title={intl.formatMessage({ id: 'modelMonitoring.runtime.unavailable' })}
      action={
        <Button size="small" loading={runtime.loading} onClick={refresh}>
          {intl.formatMessage({ id: 'common.button.retry' })}
        </Button>
      }
    />
  );
};
export default RuntimeNotice;
