import type { AccessAuditItem as Event } from '@/services/enterprise/apis';
import { getCurrentTenantScope } from '@/tenant/scope-store';
import { ArrowRightOutlined } from '@ant-design/icons';
import {
  AutoTooltip,
  GSDrawer,
  StatusDot,
  ThemeTag,
  type TableColumnProps
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Descriptions, Flex, Typography } from 'antd';
import dayjs from 'dayjs';
import {
  actorName,
  describe,
  describeChanges,
  targetName,
  unverified,
  type Translate
} from './events';
import css from './index.module.less';

const color = { login: 'blue', permission: 'purple', access: 'cyan' } as const;
const state = {
  success: 'success',
  denied: 'warning',
  error: 'error'
} as const;

function scopeName(row: Event, t: Translate) {
  if (row.tenant_principal_id == null)
    return t(row.category === 'login' || row.actor_id ? 'platform' : 'unknown');
  const scope = getCurrentTenantScope();
  return scope.kind === 'organization' && row.tenant_principal_id === scope.id
    ? scope.displayName || scope.name
    : row.tenant_name || '#' + row.tenant_principal_id;
}

function actor(row: Event, t: Translate, detail = false) {
  const name = actorName(row, t);
  return (
    <Flex align="center" gap={6} wrap style={{ minWidth: 0, maxWidth: '100%' }}>
      <AutoTooltip ghost title={name}>
        {name}
      </AutoTooltip>
      {detail && row.actor_name && row.actor_id != null && (
        <Typography.Text type="secondary">#{row.actor_id}</Typography.Text>
      )}
      {unverified(row) && <ThemeTag color="orange">{t('attempt')}</ThemeTag>}
    </Flex>
  );
}

function result(row: Event, t: Translate) {
  return (
    <Flex align="center" gap={9}>
      <StatusDot
        statusValue={{
          status: state[row.result],
          text: t('status.' + row.result)
        }}
      />
      <span className={css.code}>{row.status_code}</span>
    </Flex>
  );
}
function category(row: Event, t: Translate) {
  return <ThemeTag color={color[row.category]}>{t(row.category)}</ThemeTag>;
}

export function auditColumns(
  intl: ReturnType<typeof useIntl>,
  t: Translate,
  onDetail: (row: Event) => void
): TableColumnProps[] {
  const msg = (id: string) => intl.formatMessage({ id });
  return [
    {
      title: msg('usage.events.col.time'),
      dataIndex: 'created_at',
      key: 'created_at',
      hideable: false,
      minWidth: 116,
      span: 1.2,
      render: (date: string) => (
        <span className={css.time}>
          <span>{dayjs(date).format('YYYY-MM-DD')}</span>{' '}
          <span>{dayjs(date).format('HH:mm:ss')}</span>
        </span>
      )
    },
    {
      title: msg('enterprise.audit.category'),
      dataIndex: 'category',
      key: 'category',
      minWidth: 96,
      span: 0.84,
      render: (_: string, row: Event) => category(row, t)
    },
    {
      title: msg('enterprise.audit.action'),
      dataIndex: 'action',
      key: 'action',
      hideable: false,
      minWidth: 117,
      span: 1.03,
      render: (_: string, row: Event) => (
        <AutoTooltip ghost>{describe(row, t)}</AutoTooltip>
      )
    },
    {
      title: msg('enterprise.audit.actor'),
      dataIndex: 'actor_name',
      key: 'actor_name',
      minWidth: 122,
      span: 1.19,
      render: (_: unknown, row: Event) => actor(row, t)
    },
    {
      title: t('scope'),
      dataIndex: 'tenant_name',
      key: 'tenant_name',
      minWidth: 102,
      span: 1,
      render: (_: unknown, row: Event) => (
        <AutoTooltip ghost>{scopeName(row, t)}</AutoTooltip>
      )
    },
    {
      title: t('target'),
      dataIndex: 'resource_name',
      key: 'resource_name',
      minWidth: 113,
      span: 1.14,
      render: (_: unknown, row: Event) => (
        <AutoTooltip ghost>{targetName(row, t)}</AutoTooltip>
      )
    },
    {
      title: msg('enterprise.audit.actorIp'),
      dataIndex: 'actor_ip',
      key: 'actor_ip',
      minWidth: 118,
      span: 1,
      render: (v: string | null) => <AutoTooltip ghost>{v || '—'}</AutoTooltip>
    },
    {
      title: msg('enterprise.audit.result'),
      dataIndex: 'result',
      key: 'result',
      minWidth: 104,
      span: 0.85,
      render: (_: unknown, row: Event) => result(row, t)
    },
    {
      title: msg('common.button.detail'),
      dataIndex: 'operation',
      key: 'operation',
      minWidth: 76,
      width: 86,
      hideable: false,
      resizable: false,
      render: (_: unknown, row: Event) => (
        <Button
          type="link"
          size="small"
          className={css.link}
          onClick={() => onDetail(row)}
        >
          {msg('common.button.detail')}
        </Button>
      )
    }
  ];
}

export function EventDrawer({
  item: row,
  t,
  onClose
}: {
  item: Event | null;
  t: Translate;
  onClose: () => void;
}) {
  const intl = useIntl();
  const msg = (id: string) => intl.formatMessage({ id });
  const before = describeChanges(row?.before_redacted, t);
  const after = describeChanges(row?.after_redacted, t);
  return (
    <GSDrawer
      title={msg('enterprise.audit.detail')}
      open={!!row}
      onClose={onClose}
      destroyOnHidden
      width={580}
    >
      {row && (
        <div className={css.drawer}>
          <Flex align="center" gap={10} wrap>
            {category(row, t)}
            <Typography.Text strong>{describe(row, t)}</Typography.Text>
            <span className={css.trailing}>{result(row, t)}</span>
          </Flex>
          <Descriptions
            column={1}
            size="middle"
            className={css.details}
            colon={false}
          >
            <Descriptions.Item label={t('eventId')}>
              #{row.id}
            </Descriptions.Item>
            <Descriptions.Item label={msg('usage.events.col.time')}>
              {dayjs(row.created_at).format('YYYY-MM-DD HH:mm:ss Z')}
            </Descriptions.Item>
            <Descriptions.Item label={msg('enterprise.audit.actor')}>
              {actor(row, t, true)}
            </Descriptions.Item>
            <Descriptions.Item label={t('scope')}>
              {scopeName(row, t)}
            </Descriptions.Item>
            {row.category !== 'login' && (
              <Descriptions.Item label={t('target')}>
                {targetName(row, t)}
                {row.resource_name && row.resource_id
                  ? ' · #' + row.resource_id
                  : ''}
              </Descriptions.Item>
            )}
            <Descriptions.Item label={msg('enterprise.audit.actorIp')}>
              {row.actor_ip || '—'}
            </Descriptions.Item>
          </Descriptions>
          {(before.length > 0 || after.length > 0) && (
            <div className={css.change}>
              <div>
                <span>{t('before')}</span>
                {before.join(' · ') || '—'}
              </div>
              <ArrowRightOutlined />
              <div>
                <span>{t('after')}</span>
                {after.join(' · ') || '—'}
              </div>
            </div>
          )}
          <Descriptions
            column={1}
            size="middle"
            className={css.details}
            colon={false}
          >
            <Descriptions.Item label={msg('enterprise.audit.path')}>
              <Typography.Text code>
                {row.http_method} {row.request_path}
              </Typography.Text>
            </Descriptions.Item>
            {row.request_id && (
              <Descriptions.Item label={t('requestId')}>
                <Typography.Text copyable>{row.request_id}</Typography.Text>
              </Descriptions.Item>
            )}
          </Descriptions>
          {unverified(row) && (
            <Typography.Text type="secondary">
              {t('attemptHelp')}
            </Typography.Text>
          )}
        </div>
      )}
    </GSDrawer>
  );
}
