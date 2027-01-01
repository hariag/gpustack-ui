import { InfoCircleOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Flex, Popover, Switch, Typography, message } from 'antd';
import styles from './catalog-sources.module.less';
import {
  PUBLIC_HF_ENDPOINT,
  setPublicHFEndpoint,
  usePublicHFEndpoint
} from './hf-endpoint';

export function HFEndpointButton({ expanded = false }: { expanded?: boolean }) {
  const intl = useIntl();
  const t = (id: string) => intl.formatMessage({ id });
  const endpoint = usePublicHFEndpoint();
  const toggle = (
    <Switch
      size="small"
      aria-label="HF_ENDPOINT"
      checked={!!endpoint}
      onChange={(enabled) => {
        if (!setPublicHFEndpoint(enabled))
          message.error(t('catalog.hub.hfMirrorWriteError'));
      }}
    />
  );
  const info = (
    <Flex vertical gap={6} className={styles.endpointInfo}>
      <Flex align="center" justify="space-between" gap={8}>
        <Typography.Text strong>{t('catalog.hub.hfMirror')}</Typography.Text>
        {expanded && toggle}
      </Flex>
      <Typography.Text code>HF_ENDPOINT={PUBLIC_HF_ENDPOINT}</Typography.Text>
      <Typography.Text>{t('catalog.hub.hfMirrorHint')}</Typography.Text>
      <Typography.Text type="secondary">
        {t('catalog.hub.hfMirrorScope')}
      </Typography.Text>
    </Flex>
  );
  if (expanded) return info;
  return (
    <Popover placement="bottom" content={info} trigger={['hover', 'focus']}>
      <span className={styles.endpointControl}>
        {toggle}
        <span className={styles.endpointLabel}>
          HF_ENDPOINT
          {endpoint && <span>{endpoint}</span>}
        </span>
        <InfoCircleOutlined />
      </span>
    </Popover>
  );
}

export default HFEndpointButton;
