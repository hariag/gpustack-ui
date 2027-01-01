import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import { PaginationKey } from '@/config/settings';
import { usePaginationStatus } from '@/hooks/use-pagination-status';
import FilterBarCss from '@/pages/usage/styles/filter-bar.less';
import {
  exportManagementAudit,
  queryManagementAuditLogs,
  queryManagementAuditMeta,
  verifyManagementAudit,
  type ManagementAuditLogItem,
  type ManagementAuditVerifyResult
} from '@/services/enterprise/apis';
import { getCurrentTenantScope } from '@/tenant/scope-store';
import {
  DownloadOutlined,
  EyeOutlined,
  ReloadOutlined,
  SafetyCertificateOutlined
} from '@ant-design/icons';
import {
  AutoTooltip,
  BaseSelect,
  GSDrawer,
  Table as SealTable,
  StatusDot,
  ThemeTag
} from '@tokenflash/core-ui';
import { useAccess, useIntl } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  DatePicker,
  Descriptions,
  Dropdown,
  Flex,
  Input,
  Space,
  Typography
} from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import React, { useCallback, useEffect, useRef, useState } from 'react';

const ManagementAuditTab: React.FC = () => {
  const intl = useIntl();
  const t = (id: string) => intl.formatMessage({ id });
  const status = (outcome: string) =>
    t('enterprise.accessAudit.status.' + outcome);
  const access = useAccess();
  const canVerify =
    access.canSeeAdmin && getCurrentTenantScope().kind === 'platform_all';
  const { pagination, setPagination } = usePaginationStatus(
    PaginationKey.OperationsAudit
  );
  const serial = useRef(0);
  const { message } = App.useApp();
  const [items, setItems] = useState<ManagementAuditLogItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState<number>(pagination.perPage || 20);
  const [loading, setLoading] = useState(false);

  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs] | null>([
    dayjs().subtract(6, 'day'),
    dayjs()
  ]);
  const [category, setCategory] = useState<string | undefined>();
  const [action, setAction] = useState<string | undefined>();
  const [result, setResult] = useState<string | undefined>();
  const [actorIp, setActorIp] = useState('');

  const [meta, setMeta] = useState<{ categories: string[]; actions: string[] }>(
    { categories: [], actions: [] }
  );
  const [verifying, setVerifying] = useState(false);
  const [verifyResult, setVerifyResult] =
    useState<ManagementAuditVerifyResult | null>(null);
  const [exporting, setExporting] = useState(false);
  const [selected, setSelected] = useState<ManagementAuditLogItem | null>(null);

  useEffect(() => {
    void queryManagementAuditMeta()
      .then((res) => {
        if (res) {
          setMeta({
            categories: res.categories || [],
            actions: res.actions || []
          });
        }
      })
      .catch(() => {});
  }, []);

  const loadLogs = useCallback(
    async (targetPage = page, targetPerPage = perPage) => {
      const ticket = ++serial.current;
      setLoading(true);
      try {
        const res = await queryManagementAuditLogs({
          page: targetPage,
          perPage: targetPerPage,
          ...(dateRange
            ? {
                start: dateRange[0].startOf('day').toISOString(),
                end: dateRange[1].endOf('day').toISOString()
              }
            : {}),
          ...(category ? { category } : {}),
          ...(action ? { action } : {}),
          ...(result ? { result } : {}),
          ...(actorIp.trim() ? { actor_ip: actorIp.trim() } : {})
        });
        if (ticket !== serial.current) return;
        setItems(res?.items || []);
        setTotal(res?.pagination?.total || 0);
      } catch (err: any) {
        if (ticket !== serial.current) return;
        setItems([]);
        setTotal(0);
        message.error(
          err?.message || intl.formatMessage({ id: 'common.message.failed' })
        );
      } finally {
        if (ticket === serial.current) setLoading(false);
      }
    },
    [page, perPage, dateRange, category, action, result, actorIp, intl, message]
  );

  useEffect(() => {
    void loadLogs(page, perPage);
    return () => {
      serial.current++;
    };
  }, [page, perPage, loadLogs]);

  const handleVerify = async () => {
    setVerifying(true);
    try {
      const res = await verifyManagementAudit();
      setVerifyResult(res);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setVerifying(false);
    }
  };

  const handleExport = async (format: 'csv' | 'xlsx') => {
    setExporting(true);
    try {
      await exportManagementAudit({
        format,
        ...(dateRange
          ? {
              start: dateRange[0].startOf('day').toISOString(),
              end: dateRange[1].endOf('day').toISOString()
            }
          : {}),
        ...(category ? { category } : {}),
        ...(action ? { action } : {}),
        ...(result ? { result } : {}),
        ...(actorIp.trim() ? { actor_ip: actorIp.trim() } : {})
      });
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <Flex vertical gap={16}>
      <ToolbarConfigProvider>
        <div className={FilterBarCss.wrapper}>
          <div className={FilterBarCss.filters}>
            <DatePicker.RangePicker
              value={dateRange}
              onChange={(val) => {
                setDateRange(val as [Dayjs, Dayjs] | null);
                setPage(1);
              }}
            />
            <BaseSelect
              allowClear
              style={{ width: 150 }}
              placeholder={intl.formatMessage({
                id: 'enterprise.audit.category'
              })}
              value={category}
              onChange={(v) => {
                setCategory(v);
                setPage(1);
              }}
              options={meta.categories.map((c) => ({ value: c, label: c }))}
            />
            <BaseSelect
              allowClear
              showSearch
              style={{ width: 180 }}
              placeholder={intl.formatMessage({
                id: 'enterprise.audit.action'
              })}
              value={action}
              onChange={(v) => {
                setAction(v);
                setPage(1);
              }}
              options={meta.actions.map((a) => ({ value: a, label: a }))}
            />
            <BaseSelect
              allowClear
              style={{ width: 130 }}
              placeholder={intl.formatMessage({
                id: 'enterprise.audit.result'
              })}
              value={result}
              onChange={(v) => {
                setResult(v);
                setPage(1);
              }}
              options={[
                { value: 'success', label: status('success') },
                { value: 'denied', label: status('denied') },
                { value: 'error', label: status('error') }
              ]}
            />
            <Input
              allowClear
              style={{ width: 150 }}
              placeholder={intl.formatMessage({
                id: 'enterprise.audit.actorIp'
              })}
              value={actorIp}
              onChange={(e) => {
                setActorIp(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <div className={FilterBarCss.optionsWrapper}>
            <Space size={8}>
              {canVerify && (
                <Button
                  icon={<SafetyCertificateOutlined />}
                  loading={verifying}
                  onClick={() => void handleVerify()}
                >
                  {intl.formatMessage({ id: 'enterprise.audit.verifyChain' })}
                </Button>
              )}
              <Button
                type="text"
                icon={<ReloadOutlined />}
                onClick={() => void loadLogs(page, perPage)}
              />
              <Dropdown
                trigger={['hover', 'click']}
                menu={{
                  items: [
                    {
                      key: 'csv',
                      label: 'CSV',
                      onClick: () => void handleExport('csv')
                    },
                    {
                      key: 'xlsx',
                      label: 'XLSX',
                      onClick: () => void handleExport('xlsx')
                    }
                  ]
                }}
              >
                <Button
                  icon={<DownloadOutlined />}
                  disabled={loading || !total}
                  loading={exporting}
                  aria-label={t('common.button.export')}
                />
              </Dropdown>
            </Space>
          </div>
        </div>
      </ToolbarConfigProvider>

      {verifyResult && (
        <Alert
          type={verifyResult.valid ? 'success' : 'error'}
          showIcon
          closable
          onClose={() => setVerifyResult(null)}
          title={
            verifyResult.valid
              ? intl.formatMessage({ id: 'enterprise.audit.chainValid' })
              : intl.formatMessage({ id: 'enterprise.audit.chainBroken' })
          }
          description={`checked=${verifyResult.checked}, unsealed=${verifyResult.unsealed}${
            verifyResult.first_broken_id != null
              ? `, first_broken_id=${verifyResult.first_broken_id}`
              : ''
          }`}
        />
      )}

      <SealTable
        tableName={PaginationKey.OperationsAudit}
        rowKey="id"
        loading={loading}
        dataSource={items}
        scroll={{ x: true }}
        pagination={{
          size: 'middle',
          current: page,
          pageSize: perPage,
          total,
          showSizeChanger: true,
          onChange: (p, ps) => {
            setPage(ps !== perPage ? 1 : p);
            setPerPage(ps);
            setPagination({ perPage: ps });
          }
        }}
        columns={[
          {
            title: intl.formatMessage({ id: 'usage.events.col.time' }),
            dataIndex: 'created_at',
            hideable: false,
            minWidth: 182,
            render: (v: string) =>
              v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '-'
          },
          {
            title: intl.formatMessage({ id: 'enterprise.audit.category' }),
            dataIndex: 'category',
            width: 120,
            render: (v: string) => <ThemeTag>{v}</ThemeTag>
          },
          {
            title: intl.formatMessage({ id: 'enterprise.audit.action' }),
            dataIndex: 'action',
            width: 180
          },
          {
            title: intl.formatMessage({ id: 'enterprise.audit.actor' }),
            dataIndex: 'actor_name',
            width: 150,
            render: (v: string, r: ManagementAuditLogItem) => (
              <AutoTooltip ghost>
                {v || (r.actor_id ? `#${r.actor_id}` : '-')}
              </AutoTooltip>
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.audit.actorIp' }),
            dataIndex: 'actor_ip',
            width: 140,
            render: (v?: string | null) => v || '-'
          },
          {
            title: intl.formatMessage({ id: 'enterprise.audit.result' }),
            dataIndex: 'result',
            width: 110,
            render: (v: string) => (
              <StatusDot
                statusValue={{
                  status:
                    v === 'success'
                      ? 'success'
                      : v === 'denied'
                        ? 'warning'
                        : 'error',
                  text: status(v)
                }}
              />
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.audit.path' }),
            dataIndex: 'request_path',
            render: (v: string, r: ManagementAuditLogItem) => (
              <Typography.Text code>
                {r.http_method} {v}
              </Typography.Text>
            )
          },
          {
            title: intl.formatMessage({ id: 'common.table.operation' }),
            dataIndex: 'operation',
            key: 'detail',
            hideable: false,
            resizable: false,
            width: 80,
            render: (_: any, record: ManagementAuditLogItem) => (
              <Button
                type="text"
                size="small"
                icon={<EyeOutlined />}
                onClick={() => setSelected(record)}
              />
            )
          }
        ]}
      />

      <GSDrawer
        destroyOnHidden
        open={!!selected}
        width={640}
        title={
          selected
            ? `${selected.action} (#${selected.id})`
            : intl.formatMessage({ id: 'enterprise.audit.detail' })
        }
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div style={{ paddingInline: 24 }}>
            <Flex vertical gap={16}>
              <Descriptions size="small" column={2} bordered>
                <Descriptions.Item label={t('enterprise.audit.category')}>
                  {selected.category}
                </Descriptions.Item>
                <Descriptions.Item label={t('enterprise.audit.result')}>
                  {status(selected.result)} ({selected.status_code})
                </Descriptions.Item>
                <Descriptions.Item label={t('enterprise.audit.actor')}>
                  {selected.actor_name || selected.actor_id || '-'}
                </Descriptions.Item>
                <Descriptions.Item label={t('enterprise.audit.actorIp')}>
                  {selected.actor_ip || '-'}
                </Descriptions.Item>
                <Descriptions.Item
                  label={t('enterprise.accessAudit.target')}
                  span={2}
                >
                  {selected.resource_type || '-'} /{' '}
                  {selected.resource_id || '-'}
                </Descriptions.Item>
                <Descriptions.Item label="Seal ID">
                  {selected.seal_id ?? '-'}
                </Descriptions.Item>
                <Descriptions.Item
                  label={t('enterprise.accessAudit.requestId')}
                >
                  {selected.request_id || '-'}
                </Descriptions.Item>
                <Descriptions.Item label="Entry Hash" span={2}>
                  <Typography.Text code copyable>
                    {selected.entry_hash || '-'}
                  </Typography.Text>
                </Descriptions.Item>
              </Descriptions>

              <div>
                <Typography.Text strong>
                  {intl.formatMessage({ id: 'enterprise.audit.before' })}
                </Typography.Text>
                <pre
                  style={{
                    background: 'var(--ant-color-fill-alter)',
                    padding: 12,
                    borderRadius: 'var(--border-radius-base)',
                    maxHeight: 240,
                    overflow: 'auto',
                    fontSize: 'var(--font-size-code)'
                  }}
                >
                  {JSON.stringify(selected.before_redacted ?? null, null, 2)}
                </pre>
              </div>
              <div>
                <Typography.Text strong>
                  {intl.formatMessage({ id: 'enterprise.audit.after' })}
                </Typography.Text>
                <pre
                  style={{
                    background: 'var(--ant-color-fill-alter)',
                    padding: 12,
                    borderRadius: 'var(--border-radius-base)',
                    maxHeight: 240,
                    overflow: 'auto',
                    fontSize: 'var(--font-size-code)'
                  }}
                >
                  {JSON.stringify(selected.after_redacted ?? null, null, 2)}
                </pre>
              </div>
            </Flex>
          </div>
        )}
      </GSDrawer>
    </Flex>
  );
};

export default ManagementAuditTab;
