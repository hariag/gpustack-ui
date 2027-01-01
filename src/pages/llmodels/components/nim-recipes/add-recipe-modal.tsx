import {
  FormDrawer,
  Input,
  ModalFooter,
  SectionTitle,
  Select,
  useAppUtils,
  useSubmitLock
} from '@tokenflash/core-ui';
import { Alert, Col, Flex, Form, Row, Typography } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { publishRecipe, validateRecipe } from '../../apis/nim-recipes';
import StaleDraft from '../deployment/stale-draft';
import { useDraftTenant } from '../deployment/use-draft-tenant';
import { engineOptions, RecipeInput, showError, useNimText } from './shared';
import type { RecipeDocument, RecipeDraft } from './types';

export function RecipeEditor({
  initial,
  onCancel,
  onPublished
}: {
  initial?: RecipeDocument;
  onCancel: () => void;
  onPublished: (record: RecipeDocument) => void;
}) {
  const t = useNimText();
  const tenant = useDraftTenant();
  const { getRuleMessage } = useAppUtils();
  const [form] = Form.useForm<RecipeDraft>();
  const [error, setError] = useState('');
  const [reading, setReading] = useState(false);
  const [checked, setChecked] = useState<{
    data: RecipeDraft;
    digest: string;
  }>();
  const { guard, run, release, loading } = useSubmitLock();
  const session = useRef(0);
  useEffect(
    () => () => {
      session.current++;
    },
    []
  );
  const submit = (values: RecipeDraft) =>
    run(async () => {
      if (!tenant.current()) return;
      const id = ++session.current;
      setError('');
      try {
        const data = {
          ...values,
          name: values.name.trim(),
          version: values.version.trim(),
          temporary: false
        };
        if (checked && JSON.stringify(checked.data) === JSON.stringify(data)) {
          const result = await publishRecipe(checked.data);
          if (id === session.current && tenant.current()) onPublished(result);
          return;
        }
        const result = await validateRecipe(data);
        if (id !== session.current || !tenant.current()) return;
        const owner = initial?.owner_principal_id ?? tenant.orgId;
        if (owner != null && owner !== result.owner_principal_id) {
          setError(t('stale'));
          return;
        }
        setChecked({ data, digest: result.digest });
      } catch (err) {
        const reason = await showError(err, t);
        if (id === session.current) setError(reason);
      }
    });
  const close = () => {
    if (!loading) {
      session.current++;
      onCancel();
    }
  };
  if (tenant.stale) return <StaleDraft onCancel={onCancel} />;
  return (
    <FormDrawer
      title={initial ? t('newVersion') : t('add')}
      open
      width={720}
      onCancel={close}
      footer={
        <ModalFooter
          onCancel={close}
          cancelBtnProps={{ disabled: loading }}
          loading={loading}
          okText={checked ? t('publish') : t('check')}
          onOk={() => tenant.current() && guard(form.submit)}
          okBtnProps={{ disabled: reading }}
        />
      }
    >
      <Form
        form={form}
        layout="vertical"
        disabled={loading}
        scrollToFirstError
        initialValues={{
          name: initial?.name,
          engine: initial?.engine,
          description: initial?.description,
          content: initial?.content
        }}
        onValuesChange={() => {
          session.current++;
          setChecked(undefined);
          setError('');
        }}
        onFinishFailed={release}
        onFinish={submit}
      >
        <SectionTitle>{t('versionInfo')}</SectionTitle>
        <Row gutter={12}>
          <Col span={14}>
            <Form.Item
              name="name"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: getRuleMessage('input', 'common.table.name')
                }
              ]}
            >
              <Input.Input
                label={t('common.table.name')}
                maxLength={128}
                required
              />
            </Form.Item>
          </Col>
          <Col span={10}>
            <Form.Item
              name="version"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: getRuleMessage('input', 'nim.version')
                }
              ]}
            >
              <Input.Input label={t('version')} maxLength={64} required />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item
          name="engine"
          rules={[
            { required: true, message: getRuleMessage('select', 'nim.engine') }
          ]}
        >
          <Select options={engineOptions} label={t('engine')} required />
        </Form.Item>
        <Form.Item name="description">
          <Input.Input label={t('description')} maxLength={512} />
        </Form.Item>
        <SectionTitle>{t('yaml')}</SectionTitle>
        <Form.Item
          name="content"
          rules={[
            { required: true, whitespace: true, message: t('invalidFile') }
          ]}
        >
          <RecipeInput
            disabled={loading}
            sameTenant={tenant.current}
            onBusy={setReading}
          />
        </Form.Item>
        <Flex vertical gap={12}>
          {checked && (
            <Alert
              showIcon
              type="success"
              title={t('validated')}
              description={
                <Typography.Text className="font-mono" copyable>
                  {checked.digest}
                </Typography.Text>
              }
            />
          )}
          {error && <Alert type="error" title={error} showIcon />}
        </Flex>
      </Form>
    </FormDrawer>
  );
}
