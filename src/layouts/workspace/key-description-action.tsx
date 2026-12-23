import { getNativeManagementFetch } from '@/utils/install-fetch';
import { FormDrawer } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Alert, Button, Form, Input, Typography } from 'antd';
import { useLayoutEffect, useRef, useState } from 'react';
import {
  updateOwnerKeyDescription,
  type OwnerActionResult,
  type OwnerScope
} from './owner-write';

export default function KeyDescriptionAction({
  scope,
  id,
  name,
  description,
  page,
  onSettled
}: {
  scope: OwnerScope;
  id: number;
  name: string;
  description: string | null;
  page: number;
  onSettled: () => void;
}) {
  const { formatMessage } = useIntl();
  const t = (key: string) =>
    formatMessage({ id: `workspace.ownerWrite.${key}` });
  const [form] = Form.useForm<{ description: string }>();
  const lifetime = useRef<AbortController>();
  const running = useRef(false);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<OwnerActionResult>();
  useLayoutEffect(() => {
    const controller = new AbortController();
    lifetime.current = controller;
    return () => controller.abort();
  }, [scope.actorId, scope.organizationId, id, page, description]);
  const show = () => {
    setResult(undefined);
    form.setFieldsValue({ description: description ?? '' });
    setOpen(true);
  };
  const save = async ({ description: value }: { description: string }) => {
    const controller = lifetime.current;
    if (!controller || controller.signal.aborted || running.current) return;
    if ((value || '') === (description || '')) {
      setOpen(false);
      return;
    }
    running.current = true;
    setBusy(true);
    setResult(undefined);
    try {
      const outcome = await updateOwnerKeyDescription(
        getNativeManagementFetch(),
        scope,
        id,
        page,
        description,
        value ?? '',
        controller.signal
      );
      if (!controller.signal.aborted) {
        if (outcome === 'ok') {
          setOpen(false);
          onSettled();
        } else setResult(outcome);
      }
    } catch {
      if (!controller.signal.aborted) setResult('failed');
    } finally {
      running.current = false;
      if (!controller.signal.aborted) setBusy(false);
    }
  };
  return (
    <>
      <Button
        size="small"
        onClick={show}
        aria-label={`${t('editDescription')}: ${name}`}
      >
        {t('editDescription')}
      </Button>
      <FormDrawer
        title={t('editDescription')}
        open={open}
        onCancel={() => !busy && setOpen(false)}
        onSubmit={() => form.submit()}
        loading={busy}
      >
        <Typography.Paragraph strong>{name}</Typography.Paragraph>
        <Typography.Paragraph type="secondary">
          {t('descriptionOnly')}
        </Typography.Paragraph>
        <Form form={form} layout="vertical" preserve={false} onFinish={save}>
          <Form.Item
            name="description"
            label={t('descriptionField')}
            rules={[{ max: 512, message: t('descriptionLimit') }]}
          >
            <Input.TextArea rows={4} showCount />
          </Form.Item>
        </Form>
        {result && (
          <Alert
            showIcon
            type={result === 'conflict' ? 'warning' : 'error'}
            title={t(result === 'conflict' ? 'descriptionChanged' : result)}
            action={
              result === 'conflict' ? (
                <Button
                  onClick={() => {
                    setOpen(false);
                    onSettled();
                  }}
                >
                  {formatMessage({ id: 'common.button.refresh' })}
                </Button>
              ) : undefined
            }
          />
        )}
      </FormDrawer>
    </>
  );
}
