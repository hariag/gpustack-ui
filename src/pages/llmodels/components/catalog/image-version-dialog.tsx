import { useIntl } from '@umijs/max';
import { Flex, Input, Modal, Typography } from 'antd';
import { useState } from 'react';
import {
  pinCatalogImage,
  type DeploymentTarget,
  type VersionRequest
} from './external-catalog';

interface Props {
  target: VersionRequest;
  onCancel: () => void;
  onConfirm: (target: Extract<DeploymentTarget, { kind: 'nim' }>) => void;
}

// Never substitute a different repository or a guessed release for "latest".
export default function ImageVersionDialog({
  target,
  onCancel,
  onConfirm
}: Props) {
  const intl = useIntl();
  const t = (id: string) => intl.formatMessage({ id });
  const [value, setValue] = useState('');
  const next = pinCatalogImage(target, value);
  const invalid = !!value && !next;
  const confirm = () => {
    if (next) onConfirm(next);
  };
  return (
    <Modal
      open
      title={t('catalog.hub.chooseVersion')}
      onCancel={onCancel}
      onOk={confirm}
      okText={t('common.button.continue')}
      cancelText={t('common.button.cancel')}
      okButtonProps={{ disabled: !next }}
    >
      <Flex vertical gap={12}>
        <Typography.Text type="secondary">
          {t('catalog.hub.versionHint')}
        </Typography.Text>
        <Typography.Text code style={{ overflowWrap: 'anywhere' }}>
          {next?.image.image || target.repository}
        </Typography.Text>
        <Input
          autoFocus
          value={value}
          placeholder={t('catalog.hub.versionInput')}
          aria-label={t('catalog.hub.versionInput')}
          aria-invalid={invalid}
          status={invalid ? 'error' : undefined}
          onChange={(event) => setValue(event.target.value)}
          onPressEnter={confirm}
        />
        {invalid && (
          <Typography.Text role="alert" type="danger">
            {t('catalog.hub.badVersion')}
          </Typography.Text>
        )}
      </Flex>
    </Modal>
  );
}
