import PageBox, { HeaderRight } from '@/pages/_components/page-box';
import {
  AuditOutlined,
  BlockOutlined,
  CheckCircleFilled,
  ControlOutlined,
  DeleteRowOutlined,
  EyeInvisibleOutlined,
  FieldBinaryOutlined,
  FileProtectOutlined,
  FilterOutlined,
  LockOutlined,
  ReloadOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { request, useIntl } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Drawer,
  Empty,
  Flex,
  Form,
  Input,
  InputNumber,
  Popconfirm,
  Select,
  Skeleton,
  Space,
  Switch,
  Tabs,
  Tag,
  Typography
} from 'antd';
import { ThemeTag } from '@tokenflash/core-ui';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { resolveEnforcementBadge } from './enforcement';
import styles from './index.module.less';

type Config = Record<string, number | boolean | string[]>;
type Rule = {
  key: string;
  enabled: boolean;
  config: Config;
  defaults: Config;
  tools?: string[];
  revision: number;
  updated_at?: string;
};
type Snapshot = {
  revision: number;
  items: Rule[];
  history: {
    revision: number;
    changed: string;
    created_at: string;
    actor_id: number;
  }[];
  enforced_by?: 'server' | 'gateway_bypassed' | string;
};
type Effect = {
  blocked?: string;
  text: string;
  temperature: number;
  max_tokens: number;
  result_blocked: boolean;
  hidden: string[];
};
type Comparison = { before: Effect; after: Effect };
const url = '/gateway/plugins';
const change = <T,>(action: string, data: unknown) =>
  request<T>(url + '/' + action, {
    method: 'POST',
    headers: { 'X-TokenFlash-Action': '1' },
    data,
    skipErrorHandler: true
  });
const icons: Record<string, React.ReactNode> = {
  input_limit: <DeleteRowOutlined />,
  keyword_block: <FilterOutlined />,
  pii_mask: <EyeInvisibleOutlined />,
  output_limit: <FieldBinaryOutlined />,
  temperature: <ControlOutlined />,
  mcp_read_only: <FileProtectOutlined />,
  mcp_tool_block: <BlockOutlined />,
  mcp_result_limit: <ThunderboltOutlined />
};
const ranges: Record<string, number[]> = {
  tokens: [1, 1048576],
  characters: [1, 2000000],
  kilobytes: [1, 64],
  maximum: [0, 2]
};
function useText() {
  const intl = useIntl();
  return (id: string) => intl.formatMessage({ id: 'tf.policy.' + id });
}
const scopeOf = (key: string) =>
  key.startsWith('mcp_')
    ? 'mcp'
    : ['output_limit', 'temperature'].includes(key)
      ? 'model'
      : 'shared';
function RuleConfig({ item }: { item: Rule }) {
  const t = useText();
  return (
    <>
      {Object.entries(item.defaults).map(([key, value]) => {
        const limits = ranges[key];
        if (typeof value === 'boolean')
          return (
            <Form.Item
              key={key}
              name={['config', key]}
              valuePropName="checked"
              label={t(key)}
            >
              <Switch />
            </Form.Item>
          );
        if (Array.isArray(value))
          return (
            <Form.Item key={key} label={t(key)} name={['config', key]}>
              <Select
                mode={item.key === 'mcp_tool_block' ? 'multiple' : 'tags'}
                maxCount={80}
                tokenSeparators={[',', '，']}
                options={
                  item.key === 'mcp_tool_block'
                    ? (item.tools || []).map((value) => ({
                        label: value,
                        value
                      }))
                    : []
                }
              />
            </Form.Item>
          );
        return (
          <Form.Item
            key={key}
            label={t(key) + '  (' + limits.join(' – ') + ')'}
            name={['config', key]}
            rules={[{ required: true }]}
          >
            <InputNumber
              min={limits[0]}
              max={limits[1]}
              precision={key === 'maximum' ? 2 : 0}
              step={key === 'maximum' ? 0.1 : 1}
              style={{ width: '100%' }}
            />
          </Form.Item>
        );
      })}
    </>
  );
}
function EffectView({ result, title }: { result: Effect; title: string }) {
  const t = useText();
  return (
    <div className={styles.sample}>
      <Flex align="center" justify="space-between">
        <strong>{title}</strong>
        <Tag
          color={result.blocked || result.result_blocked ? 'error' : 'success'}
        >
          {result.blocked
            ? t(result.blocked)
            : result.result_blocked
              ? t('mcp_result_limit')
              : t('allow')}
        </Tag>
      </Flex>
      <Typography.Paragraph ellipsis={{ rows: 3, expandable: true }}>
        {result.text || '—'}
      </Typography.Paragraph>
      <span>
        {t('tokens')} {result.max_tokens} {t('maximum')} {result.temperature}
      </span>
      <div>
        {t('denyTools')} {result.hidden.join(', ') || '—'}
      </div>
    </div>
  );
}
function Editor({
  item,
  revision,
  close,
  refresh
}: {
  item: Rule;
  revision: number;
  close: () => void;
  refresh: () => void;
}) {
  const intl = useIntl();
  const t = useText();
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const [preview, setPreview] = useState<Comparison>();
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState('');
  const seq = useRef(0);
  const run = async (publish: boolean) => {
    const updated = await form.validateFields().catch(() => null);
    if (!updated) return;
    if (publish && !preview) return;
    const marker = ++seq.current;
    const payload = {
      enabled: updated.enabled,
      config: updated.config || {},
      revision: item.revision,
      base_revision: revision
    };
    setWaiting(true);
    setError('');
    try {
      if (publish) {
        await change(item.key + '/publish', payload);
        message.success(t('published'));
        close();
        refresh();
      } else {
        const data = await change<Comparison>(item.key + '/preview', {
          ...payload,
          text: updated.text || '',
          temperature: 1.2,
          max_tokens: 8192
        });
        if (marker === seq.current) setPreview(data);
      }
    } catch {
      setError(t('invalid'));
      setPreview(undefined);
    } finally {
      setWaiting(false);
    }
  };
  return (
    <Drawer
      title={t(item.key)}
      open
      size={540}
      onClose={close}
      mask={{ closable: !waiting }}
      footer={
        <Flex gap="small" justify="end">
          <Button onClick={close} disabled={waiting}>
            {t('cancel')}
          </Button>
          <Button loading={waiting} onClick={() => void run(false)}>
            {t('preview')}
          </Button>
          <Popconfirm
            title={t('confirm')}
            disabled={!preview || waiting}
            onConfirm={() => run(true)}
          >
            <Button type="primary" loading={waiting} disabled={!preview}>
              {t('publish')}
            </Button>
          </Popconfirm>
        </Flex>
      }
    >
      <Alert
        type="info"
        showIcon
        title={t(scopeOf(item.key)) + ' · ' + t('platform')}
        description={t(item.key + '.hint')}
      />
      <Form
        form={form}
        layout="vertical"
        style={{ marginTop: 20 }}
        initialValues={{
          ...item,
          text: 'Python API reference · demo@example.com'
        }}
        onValuesChange={() => {
          seq.current++;
          setPreview(undefined);
          setError('');
        }}
        disabled={waiting}
      >
        <Form.Item label={t('enabled')} name="enabled" valuePropName="checked">
          <Switch />
        </Form.Item>
        <RuleConfig item={item} />
        {item.key === 'mcp_read_only' && (
          <Alert type="warning" title={t('floor')} />
        )}
        <Form.Item label={t('synthetic')} name="text" extra={t('safeSample')}>
          <Input.TextArea maxLength={1024} rows={3} />
        </Form.Item>
      </Form>
      {error && <Alert type="error" title={error} />}
      {preview && (
        <Space direction="vertical" style={{ width: '100%' }}>
          <EffectView title={t('before')} result={preview.before} />
          <EffectView title={t('after')} result={preview.after} />
        </Space>
      )}
    </Drawer>
  );
}
export default function Plugins() {
  const intl = useIntl();
  const t = useText();
  const { message } = App.useApp();
  const [scope, setScope] = useState('all');
  const [data, setData] = useState<Snapshot>();
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Rule>();
  const seq = useRef(0);
  const refresh = useCallback(async () => {
    const version = ++seq.current;
    setLoading(true);
    try {
      const next = await request<Snapshot>(url, { skipErrorHandler: true });
      if (!Array.isArray(next?.items))
        throw new Error('Invalid policy version');
      if (seq.current === version) {
        setData(next);
        setError(false);
      }
    } catch {
      if (seq.current === version) setError(true);
    } finally {
      if (seq.current === version) setLoading(false);
    }
  }, []);
  useEffect(() => {
    void refresh();
    return () => {
      seq.current++;
    };
  }, [refresh]);
  const restore = async (target: number) => {
    try {
      await change('rollback', { target, base_revision: data?.revision });
      message.success(t('published'));
      await refresh();
    } catch {
      message.error(t('invalid'));
    }
  };
  const enforcement = resolveEnforcementBadge(data?.enforced_by);
  const items = data?.items || [];
  const selected = items.filter(
    (rule) =>
      scope === 'all' ||
      scopeOf(rule.key) === scope ||
      scopeOf(rule.key) === 'shared'
  );
  return (
    <PageBox>
      <HeaderRight>
        <Button
          icon={<ReloadOutlined />}
          loading={loading}
          onClick={() => void refresh()}
        >
          {t('refresh')}
        </Button>
      </HeaderRight>
      {error ? (
        <Alert showIcon type="error" title={t('failed')} />
      ) : !data ? (
        <Skeleton active />
      ) : (
        <>
          <div className={styles.overview}>
            <span className={styles.shield}>
              <SafetyCertificateOutlined />
            </span>
            <div className={styles.main}>
              <strong>{t('guard')}</strong>
              <div>{t('guardHint')}</div>
            </div>
            <div className={styles.metric}>
              <strong>
                {items.filter((i) => i.enabled).length} / {items.length}
              </strong>
              <div>{t('active')}</div>
            </div>
            <div className={styles.metric}>
              <strong>V{data.revision}</strong>
              <div>{t('version')}</div>
            </div>
            {enforcement && (
              <div className={styles.metric}>
                <ThemeTag color={enforcement.color} opacity={1}>
                  {intl.formatMessage({ id: enforcement.labelId })}
                </ThemeTag>
              </div>
            )}
          </div>
          <Tabs
            activeKey={scope}
            onChange={setScope}
            items={['all', 'model', 'mcp', 'history'].map((key) => ({
              key,
              label: t(key)
            }))}
          />
          {scope === 'history' ? (
            <div className={styles.history}>
              {!data.history.length && <Empty description={t('noHistory')} />}
              {data.history.map((row) => (
                <div key={row.revision} className={styles.row}>
                  <Tag
                    color={row.revision === data.revision ? 'blue' : 'default'}
                  >
                    V{row.revision}
                  </Tag>
                  <b>
                    {row.changed.startsWith('rollback-')
                      ? t('restore') + ' V' + row.changed.slice(9)
                      : t(row.changed)}
                  </b>
                  <span>
                    {t('actor')} #{row.actor_id}
                  </span>
                  <span>{new Date(row.created_at).toLocaleString()}</span>
                  {row.revision === data.revision ? (
                    <Tag color="success">{t('current')}</Tag>
                  ) : (
                    <Popconfirm
                      title={t('confirmRestore')}
                      onConfirm={() => restore(row.revision)}
                    >
                      <Button type="link">{t('restore')}</Button>
                    </Popconfirm>
                  )}
                </div>
              ))}
              {!!data.history.length && (
                <Popconfirm
                  title={t('confirmRestore')}
                  onConfirm={() => restore(0)}
                >
                  <Button icon={<AuditOutlined />}>{t('reset')}</Button>
                </Popconfirm>
              )}
            </div>
          ) : (
            <>
              <div className={styles.grid}>
                {selected.map((item) => (
                  <div className={styles.card} key={item.key}>
                    <Flex align="center" gap="middle">
                      <span className={styles.icon}>{icons[item.key]}</span>
                      <div className={styles.main}>
                        <strong>{t(item.key)}</strong>
                        <div>{t(scopeOf(item.key))}</div>
                      </div>
                      <Tag
                        variant="filled"
                        color={item.enabled ? 'success' : 'default'}
                      >
                        {item.enabled ? (
                          <>
                            <CheckCircleFilled /> {t('on')}
                          </>
                        ) : (
                          t('off')
                        )}
                      </Tag>
                    </Flex>
                    <p>{t(item.key + '.hint')}</p>
                    <div className={styles.foot}>
                      <span>
                        {item.revision
                          ? 'v' +
                            item.revision +
                            ' · ' +
                            new Date(item.updated_at!).toLocaleString()
                          : t('template')}
                      </span>
                      <Button
                        type="link"
                        icon={<SettingOutlined />}
                        onClick={() => setEditing(item)}
                      >
                        {t('configure')}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.note}>
                <LockOutlined /> {t('coverage')}
                {enforcement?.hintId && (
                  <div style={{ color: 'var(--color-status-warning-text)', marginTop: 6 }}>
                    {intl.formatMessage({ id: enforcement.hintId })}
                  </div>
                )}
              </div>
            </>
          )}
          {editing && (
            <Editor
              key={editing.key}
              item={editing}
              revision={data.revision}
              close={() => setEditing(undefined)}
              refresh={() => void refresh()}
            />
          )}
        </>
      )}
    </PageBox>
  );
}
