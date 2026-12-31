import { tenantKey } from '@/pages/llmodels/detail/hooks/use-monitoring-data';
import { Alert, Button, Drawer, Form, InputNumber, Tag, message } from 'antd';
import { useState } from 'react';
import { saveThresholds } from './api';
import type { Kind, Snapshot, Thresholds, Translate } from './host';
import styles from './host.module.less';

type Props = {
  host: Snapshot;
  worker: string;
  tenant: string;
  t: Translate;
  close: () => void;
  refresh: () => void;
};
const kinds: Kind[] = ['cpu', 'network', 'storage'];
export default function AlertSettings({
  host,
  worker,
  tenant,
  t,
  close,
  refresh
}: Props) {
  const [form] = Form.useForm<Thresholds>();
  const [initial] = useState(host.thresholds);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const changed = host.thresholds.revision !== initial.revision;
  const submit = async (values: Thresholds) => {
    if (busy || changed || !host.can_edit || tenant !== tenantKey()) return;
    setBusy(true);
    try {
      await saveThresholds(host.worker_id, {
        ...values,
        revision: initial.revision
      });
      if (tenant !== tenantKey()) return;
      message.success(t('saved'));
      refresh();
      close();
    } catch (e) {
      const status = (e as { response?: { status?: number } })?.response
        ?.status;
      setError(status === 409 ? 'conflict' : 'failedSave');
      if (status === 409) refresh();
    } finally {
      setBusy(false);
    }
  };
  return (
    <Drawer
      title={t('alerts')}
      open
      onClose={close}
      size={468}
      footer={
        <div className={styles.actions}>
          <Button disabled={busy} onClick={close}>
            {t('close')}
          </Button>
          {host.can_edit && (
            <Button
              type="primary"
              loading={busy}
              disabled={changed}
              onClick={() => form.submit()}
            >
              {t('save')}
            </Button>
          )}
        </div>
      }
    >
      <div className={styles.drawer}>
        <div className={styles.panelTitle}>
          <h2>{worker}</h2>
          <Tag color={host.threshold_synced ? 'success' : 'warning'}>
            {t(host.threshold_synced ? 'synced' : 'unsynced')}
          </Tag>
        </div>
        <p>{t('summaryHint')}</p>
        <h3>{t('activeAlerts')}</h3>
        {host.alerts.length ? (
          host.alerts.map((a, i) => (
            <Alert
              key={i}
              showIcon
              type={a.severity === 'critical' ? 'error' : 'warning'}
              title={t(a.name)}
              description={[a.item, t(a.state)].filter(Boolean).join(' · ')}
            />
          ))
        ) : (
          <p>
            {t(
              host.status === 'online' && host.threshold_synced
                ? 'noAlerts'
                : 'unconfirmed'
            )}
          </p>
        )}
        <h3>{t('thresholds')}</h3>
        <p>{t('thresholdHint')}</p>
        <Form
          form={form}
          initialValues={initial}
          onFinish={submit}
          disabled={!host.can_edit || busy || changed}
        >
          {kinds.map((kind) => (
            <Form.Item
              key={kind}
              label={t(kind + 'Usage')}
              name={kind}
              colon={false}
              rules={[
                {
                  required: true,
                  type: 'integer',
                  min: 1,
                  max: 100,
                  message: t('invalid')
                }
              ]}
            >
              <InputNumber
                aria-label={t(kind + 'Usage')}
                min={1}
                max={100}
                precision={0}
                suffix="%"
              />
            </Form.Item>
          ))}
        </Form>
        {!host.can_edit && (
          <Alert type="info" showIcon title={t('readOnlyHint')} />
        )}
        {(error || changed) && (
          <Alert
            type="error"
            showIcon
            title={t(changed ? 'conflict' : error)}
          />
        )}
        <p>{t('alertsHint')}</p>
      </div>
    </Drawer>
  );
}
