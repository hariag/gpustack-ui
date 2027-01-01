import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import { PaginationKey } from '@/config/settings';
import { usePaginationStatus } from '@/hooks/use-pagination-status';
import InventoryEmpty from '@/pages/_components/inventory-empty';
import PageBox, { HeaderRight } from '@/pages/_components/page-box';
import {
  exportAccessAudit,
  queryAccessAudit,
  type AccessAuditItem,
  type AccessAuditPage
} from '@/services/enterprise/apis';
import { getCurrentTenantScope } from '@/tenant/scope-store';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  DownloadOutlined,
  InfoCircleOutlined,
  ReloadOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  StopOutlined
} from '@ant-design/icons';
import { Table as SealTable } from '@tokenflash/core-ui';
import { useAccess, useIntl } from '@umijs/max';
import {
  App,
  Button,
  DatePicker,
  Dropdown,
  Flex,
  Input,
  Segmented,
  Tooltip
} from 'antd';
import { useEffect, useState } from 'react';
import { auditColumns, EventDrawer } from './columns';
import {
  categories,
  DEFAULT_PAGE_SIZE,
  filtersFor,
  initialQuery,
  isAligned,
  outcomes,
  type CategoryKey,
  type ResultKey,
  type Search,
  type Translate
} from './events';
import css from './index.module.less';

const emptyHeight = 'max(295px, calc(100vh - 468px))';
const symbols = {
  total: <SafetyCertificateOutlined />,
  success: <CheckCircleOutlined />,
  denied: <StopOutlined />,
  error: <CloseCircleOutlined />
};

export default function AccessAudit() {
  const access = useAccess();
  const scope = getCurrentTenantScope();
  if (!access.canSeeAccessAudit || scope.kind === 'personal') return null;
  const id = scope.kind === 'platform_all' ? 'platform' : scope.id;
  return <AuditList key={id} orgScope={scope.kind === 'organization'} />;
}

function AuditList({ orgScope }: { orgScope: boolean }) {
  const intl = useIntl();
  const { message } = App.useApp();
  const t: Translate = (key, values) =>
    intl.formatMessage({ id: 'enterprise.accessAudit.' + key }, values);
  const button = (key: string) =>
    intl.formatMessage({ id: 'common.button.' + key });
  const { pagination, setPagination } = usePaginationStatus(
    PaginationKey.AccessAudit
  );
  const [query, setQuery] = useState<Search>(() =>
    initialQuery(pagination.perPage || DEFAULT_PAGE_SIZE)
  );
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState<AccessAuditPage>();
  const [loading, setLoading] = useState(true);
  const [failure, setFailure] = useState<'forbidden' | 'failed'>();
  const [exporting, setExporting] = useState(false);
  const [selected, setSelected] = useState<AccessAuditItem | null>(null);
  const stale = keyword.trim() !== query.keyword;
  const pending = loading || stale;
  const total = page?.pagination.total;
  const snapshot = page?.snapshot ?? query.snapshot;

  useEffect(() => {
    const next = keyword.trim();
    if (next === query.keyword) return;
    const timer = window.setTimeout(() => {
      setQuery((prev) => ({
        ...prev,
        keyword: next,
        page: 1,
        snapshot: undefined
      }));
    }, 320);
    return () => window.clearTimeout(timer);
  }, [keyword, query.keyword]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setFailure(undefined);
    setSelected(null);
    queryAccessAudit(
      { ...filtersFor(query), page: query.page, perPage: query.perPage },
      controller.signal
    )
      .then((data) => {
        if (controller.signal.aborted) return;
        if (!data || !isAligned(data, query))
          throw new Error('Invalid audit page');
        setPage(data);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setPage(undefined);
        const status = err?.response?.status ?? err?.status;
        setFailure(status === 403 || status === 401 ? 'forbidden' : 'failed');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [query]);

  const restart = (next: Partial<Search> = {}) => {
    setQuery((prev) => ({
      ...prev,
      keyword: keyword.trim(),
      page: 1,
      snapshot: undefined,
      ...next
    }));
  };
  const reset = () => {
    setKeyword('');
    setQuery(initialQuery(query.perPage));
  };
  const selectResult = (result: ResultKey) => {
    restart({ result: query.result === result ? 'total' : result, snapshot });
  };
  const download = async (format: 'csv' | 'xlsx') => {
    if (!total || pending || snapshot == null || exporting) return;
    if (total > 50000) {
      message.warning(t('exportLimit'));
      return;
    }
    setExporting(true);
    try {
      await exportAccessAudit({ ...filtersFor(query), snapshot, format });
    } catch {
      message.error(t('exportFailed'));
    } finally {
      setExporting(false);
    }
  };
  const resettable =
    !!query.keyword ||
    query.category !== 'all' ||
    query.result !== 'total' ||
    !!query.range;
  return (
    <PageBox total={total}>
      <HeaderRight>
        <Flex gap={10} align="center">
          <Tooltip title={t(orgScope ? 'orgHelp' : 'globalHelp')}>
            <span tabIndex={0} className={css.help}>
              <InfoCircleOutlined />
              {t('definition')}
            </span>
          </Tooltip>
          <Button
            aria-label={button('refresh')}
            title={button('refresh')}
            icon={<ReloadOutlined spin={loading} />}
            onClick={() => restart()}
          />
          <Dropdown
            disabled={!total || pending || exporting}
            trigger={['click']}
            menu={{
              items: ['csv', 'xlsx'].map((format) => ({
                label: format.toUpperCase(),
                key: format
              })),
              onClick: ({ key }) =>
                void download(key === 'xlsx' ? 'xlsx' : 'csv')
            }}
          >
            <Button
              icon={<DownloadOutlined />}
              loading={exporting}
              disabled={!total || pending}
            >
              {button('export')}
            </Button>
          </Dropdown>
        </Flex>
      </HeaderRight>
      <div className={css.cards} role="group" aria-label={t('resultFilter')}>
        {outcomes.map((k) => (
          <button
            key={k}
            type="button"
            data-kind={k}
            className={css.card}
            disabled={pending || !!failure}
            aria-pressed={query.result === k}
            onClick={() => selectResult(k)}
          >
            <span className={css.symbol}>{symbols[k]}</span>
            <span className={css.data}>
              <span className={css.label}>{t(k)}</span>
              <strong>{page?.summary[k].toLocaleString() ?? '—'}</strong>
            </span>
          </button>
        ))}
      </div>
      <ToolbarConfigProvider>
        <Flex align="center" gap={12} wrap className={css.toolbar}>
          <Segmented
            options={categories.map((value) => ({ value, label: t(value) }))}
            value={query.category}
            onChange={(value) =>
              restart({ category: value as CategoryKey, result: 'total' })
            }
          />
          <DatePicker.RangePicker
            className={css.range}
            value={query.range}
            onChange={(dates) =>
              restart({
                range: dates?.[0] && dates?.[1] ? [dates[0], dates[1]] : null
              })
            }
          />
          <Input
            className={css.keyword}
            allowClear
            maxLength={128}
            prefix={<SearchOutlined />}
            value={keyword}
            aria-label={t('search')}
            placeholder={t('search')}
            onChange={(e) => setKeyword(e.target.value)}
            onPressEnter={() => restart()}
          />
          <Button type="text" onClick={reset}>
            {button('reset')}
          </Button>
        </Flex>
      </ToolbarConfigProvider>
      <section className="ais-pinned-actions">
        <SealTable
          tableName={PaginationKey.AccessAudit}
          rowKey="id"
          columns={auditColumns(intl, t, setSelected)}
          dataSource={page?.items || []}
          loading={pending}
          loadend={!pending}
          scroll={{ x: true }}
          emptyMinHeight={emptyHeight}
          empty={
            <InventoryEmpty
              minHeight={emptyHeight}
              loading={pending}
              loadend={!pending}
              dataSource={page?.items || []}
              image={<SafetyCertificateOutlined />}
              title={t('empty')}
              subTitle={t(orgScope ? 'orgHelp' : 'globalHelp')}
              noFoundText={t('empty')}
              filterHint={
                orgScope && query.category === 'login'
                  ? t('orgHelp')
                  : t('emptyHint')
              }
              filters={{ search: resettable ? 'filtered' : '' }}
              onReset={() => {
                setKeyword('');
                setQuery({ ...initialQuery(query.perPage), range: null });
              }}
              loadError={failure}
              onRetry={() => restart()}
            />
          }
          pagination={{
            size: 'middle',
            current: query.page,
            pageSize: query.perPage,
            total: total ?? 0,
            showSizeChanger: true,
            hideOnSinglePage: query.perPage === DEFAULT_PAGE_SIZE,
            onChange: (next, perPage) => {
              if (pending) return;
              setPagination({ perPage });
              setQuery((prev) => ({
                ...prev,
                page: perPage === prev.perPage ? next : 1,
                perPage,
                snapshot
              }));
            }
          }}
        />
      </section>
      <EventDrawer item={selected} t={t} onClose={() => setSelected(null)} />
    </PageBox>
  );
}
