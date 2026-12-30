import { ExportOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { useAccess, useIntl } from '@umijs/max';
import { Button, Flex, Typography } from 'antd';
import { useModelAvailability } from '../config/model-availability';
import styles from '../style/params-container.module.less';

export default function ModelAvailabilityHint({ empty }: { empty: boolean }) {
  const state = useModelAvailability();
  const access = useAccess();
  const intl = useIntl();
  if (!state || state.loading || (!state.failed && !empty)) return null;
  const type = intl.formatMessage({
    id: 'models.category.' + state.category,
    defaultMessage: state.category
  });
  const canDeploy = access.canSeeOrgAdmin;
  return (
    <Flex vertical gap={8} role="status" className={styles.modelHint}>
      <Flex align="baseline" gap={8}>
        <InfoCircleOutlined aria-hidden />
        <Typography.Text>
          {intl.formatMessage(
            {
              id: state.failed
                ? 'playground.availability.error'
                : 'playground.availability.empty'
            },
            { type }
          )}
        </Typography.Text>
      </Flex>
      <Typography.Text type="secondary">
        {intl.formatMessage({
          id: state.failed
            ? 'playground.availability.retry'
            : canDeploy
              ? 'playground.availability.deploy'
              : 'playground.availability.access'
        })}
      </Typography.Text>
      <Flex gap={8} wrap align="center">
        {!state.failed && canDeploy && (
          <Button
            size="small"
            href={
              '#/models/catalog?category=' + encodeURIComponent(state.category)
            }
            target="_blank"
            rel="noopener noreferrer"
            icon={<ExportOutlined />}
          >
            {intl.formatMessage({ id: 'menu.models.catalog' })}
          </Button>
        )}
        <Button size="small" type="link" onClick={() => state.refresh()}>
          {intl.formatMessage({
            id: state.failed ? 'common.button.retry' : 'common.button.refresh'
          })}
        </Button>
      </Flex>
    </Flex>
  );
}
