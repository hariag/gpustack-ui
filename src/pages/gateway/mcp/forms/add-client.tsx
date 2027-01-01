import {
  CopyButton,
  Input as Field,
  FormDrawer,
  ModalFooter,
  Select,
  useSubmitLock
} from '@tokenflash/core-ui';
import { Alert, Flex, Form, message } from 'antd';
import { useState } from 'react';
import { createClient } from '../apis';
import { ClientSetup } from '../components/client-setup';
import { externalOrigin, externalTools, failureKey } from '../config/access';
import type {
  McpClientInput,
  McpIssuedClient,
  McpWorkspace
} from '../config/types';
import { useMcpText } from '../hooks/use-mcp';
import styles from '../index.module.less';

interface Props {
  data: McpWorkspace;
  onClose: () => void;
  onRefresh: () => void;
}

export default function AddClient({ data, onClose, onRefresh }: Props) {
  const { t } = useMcpText();
  const [form] = Form.useForm<McpClientInput>();
  const { loading, guard, run, release } = useSubmitLock();
  const [error, setError] = useState('');
  const [issued, setIssued] = useState<McpIssuedClient>();
  const tools = externalTools(data);
  const close = () => {
    if (loading) return;
    if (issued) onRefresh();
    onClose();
  };
  const submit = async ({ label, slugs, days }: McpClientInput) => {
    await run(async () => {
      setError('');
      if (window.location.protocol !== 'https:') {
        setError('https');
        return;
      }
      if (slugs.some((slug) => !tools.some((tool) => tool.slug === slug))) {
        setError('deniedHint');
        return;
      }
      try {
        const result = await createClient({
          label: label.trim(),
          slugs,
          days,
          scope_id: data.scope_id
        });
        setIssued(result);
        message.success(t('created'));
      } catch (err) {
        setError(failureKey(err, 'issueFailed'));
      }
    });
  };
  return (
    <FormDrawer
      open
      width={680}
      title={t(issued ? 'created' : 'newClient')}
      onCancel={close}
      footer={
        <Flex vertical gap={12}>
          {error && <Alert showIcon type="error" title={t(error)} />}
          <ModalFooter
            showCancelBtn={!issued}
            loading={loading}
            cancelBtnProps={{ disabled: loading }}
            okText={t(issued ? 'savedToken' : 'issue')}
            onCancel={close}
            onOk={() => (issued ? close() : guard(() => form.submit()))}
          />
        </Flex>
      }
    >
      {issued ? (
        <Flex vertical gap={16}>
          <Alert type="warning" showIcon title={t('tokenOnce')} />
          <Flex
            className={styles.panel}
            align="center"
            justify="space-between"
            gap={12}
          >
            <code>•••• •••• •••• ••••</code>
            <CopyButton
              type="primary"
              size="middle"
              text={issued.token}
              tips={t('copyToken')}
              btnText={t('copyToken')}
            />
          </Flex>
          <ClientSetup
            client={issued.client}
            origin={externalOrigin(
              data.external_origin,
              window.location.origin
            )}
          />
        </Flex>
      ) : (
        <Form
          form={form}
          initialValues={{ days: 7 }}
          layout="vertical"
          disabled={loading}
          onFinish={submit}
          onFinishFailed={release}
          scrollToFirstError={{ block: 'center', focus: true }}
          autoComplete="off"
        >
          <p className={styles.note}>{t('clientHint')}</p>
          <Form.Item
            name="label"
            rules={[
              {
                required: true,
                whitespace: true,
                max: 50,
                message: t('labelHint')
              }
            ]}
          >
            <Field.Input
              required
              aria-label={t('clientName')}
              label={t('clientName')}
              maxLength={50}
            />
          </Form.Item>
          <Form.Item
            name="slugs"
            rules={[
              {
                type: 'array',
                required: true,
                min: 1,
                message: t('chooseTools')
              }
            ]}
          >
            <Select
              mode="multiple"
              required
              aria-label={t('chooseTools')}
              label={t('chooseTools')}
              options={tools.map((tool) => ({
                value: tool.slug,
                label: tool.name
              }))}
            />
          </Form.Item>
          <Form.Item
            name="days"
            rules={[{ required: true, message: t('lifetime') }]}
          >
            <Select
              required
              aria-label={t('lifetime')}
              label={t('lifetime')}
              options={Array.from({ length: 30 }, (_, index) => ({
                value: index + 1,
                label: t('days', { count: index + 1 })
              }))}
            />
          </Form.Item>
          <Alert type="info" showIcon title={t('lifetimeHint')} />
        </Form>
      )}
    </FormDrawer>
  );
}
