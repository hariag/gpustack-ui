import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import {
  ArrowRightOutlined,
  CheckCircleOutlined,
  LockOutlined,
  SafetyCertificateOutlined,
  SearchOutlined
} from '@ant-design/icons';
import { AutoTooltip, BaseSelect, TablePagination } from '@tokenflash/core-ui';
import { Button, Col, Empty, Flex, Input, Row } from 'antd';
import { useState } from 'react';
import { accessState, filterCatalog, type Filter } from '../config/access';
import type { McpCatalogItem, McpTool, McpWorkspace } from '../config/types';
import { useMcpText } from '../hooks/use-mcp';
import styles from '../index.module.less';
import { Network, ServiceMark, Source, State } from './common';

interface Actions {
  onView: (item: McpCatalogItem) => void;
  onManage?: (tool: McpTool) => void;
}

function ServiceCard({
  item,
  tool,
  onView,
  onManage
}: Actions & { item: McpCatalogItem; tool?: McpTool }) {
  const { t, category } = useMcpText();
  const status = accessState(tool);
  const blocked = item.availability === 'restricted';
  const manage = Boolean(
    !blocked && tool && onManage && status !== 'available'
  );
  const action = manage
    ? tool?.enabled
      ? 'manage'
      : 'enable'
    : !blocked && status === 'available'
      ? 'test'
      : 'details';
  return (
    <Flex
      vertical
      gap={12}
      className={styles.card}
      data-reviewed={Boolean(tool)}
    >
      <Flex align="center" gap={12}>
        <ServiceMark name={item.name} />
        <Flex vertical flex={1} className={styles.identity}>
          <button
            type="button"
            title={item.name}
            onClick={() => onView(item)}
            className={styles.name}
          >
            {item.name}
          </button>
          <span className={styles.muted}>
            <AutoTooltip ghost>
              {category(item.category)} ·{' '}
              {t(item.network === 'offline' ? 'builtIn' : 'auth.' + item.auth)}
            </AutoTooltip>
          </span>
        </Flex>
        <State value={status} />
      </Flex>
      <div className={styles.description} title={item.description}>
        {item.description}
      </div>
      <Flex align="center" gap={8} wrap className={styles.evidence}>
        <Network item={item} />
        {tool ? (
          <span className={styles.readOnly}>
            <SafetyCertificateOutlined />{' '}
            {t(item.network === 'offline' ? 'localTool' : 'readOnly')}
          </span>
        ) : (
          <span>
            <LockOutlined /> {t('notReviewed')}
          </span>
        )}
        {blocked ? (
          <span className={styles.warning}>{t('upstreamRestricted')}</span>
        ) : (
          item.network !== 'offline' &&
          item.count != null && (
            <span>{t('discovered', { count: item.count })}</span>
          )
        )}
      </Flex>
      <Flex
        justify="space-between"
        align="center"
        gap={8}
        className={styles.bottom}
      >
        {item.source ? (
          <Source item={item} />
        ) : (
          <span className={styles.muted}>{item.scenario || item.provider}</span>
        )}
        <Button
          size="middle"
          type={tool ? 'primary' : 'link'}
          icon={<ArrowRightOutlined />}
          iconPlacement="end"
          aria-label={t(action) + ' · ' + item.name}
          onClick={() =>
            manage && tool && onManage ? onManage(tool) : onView(item)
          }
        >
          {t(action)}
        </Button>
      </Flex>
    </Flex>
  );
}

export default function Catalog({
  data,
  onView,
  onManage,
  onRecipes
}: Actions & { data: McpWorkspace; onRecipes?: (product?: string) => void }) {
  const { t, category } = useMcpText();
  const [filter, setFilter] = useState<Filter>({});
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(12);
  const tools = new Map(data.tools.map((tool) => [tool.slug, tool]));
  const categories = Array.from(
    new Set(data.catalog.map((entry) => entry.category))
  );
  const entries = filterCatalog(data.catalog, tools, filter, category);
  const current = Math.min(page, Math.ceil(entries.length / size) || 1);
  const update = (values: Filter) => {
    setFilter((old) => ({ ...old, ...values }));
    setPage(1);
  };
  const clear = () => {
    setFilter({});
    setPage(1);
  };
  const active = Object.values(filter).some(Boolean);
  const hint = filter.search
    ?.match(/(?:^|[^a-z])(nvidia|nim|tao|ngc|nvcr|cosmos)(?:$|[^a-z])/i)?.[1]
    .toUpperCase();
  const target =
    hint === 'COSMOS'
      ? 'Cosmos'
      : hint === 'NGC' || hint === 'NVCR'
        ? 'NGC / NVCR'
        : hint === 'NVIDIA'
          ? undefined
          : hint;
  return (
    <Flex vertical gap={16}>
      <ToolbarConfigProvider>
        <Flex gap={12} align="center" wrap>
          <Input
            size="large"
            allowClear
            prefix={<SearchOutlined />}
            value={filter.search || ''}
            aria-label={t('search')}
            placeholder={t('search')}
            onChange={(e) => update({ search: e.target.value })}
            className={styles.search}
          />
          <BaseSelect
            allowClear
            size="large"
            placeholder={t('categories')}
            aria-label={t('categories')}
            value={filter.category}
            onChange={(value) => update({ category: value })}
            className={styles.filter}
            options={categories.map((value) => ({
              value,
              label: category(value)
            }))}
          />
          <BaseSelect
            allowClear
            size="large"
            placeholder={t('allNetworks')}
            aria-label={t('allNetworks')}
            value={filter.network}
            onChange={(network) => update({ network })}
            className={styles.filter}
            options={['offline', 'online'].map((value) => ({
              value,
              label: t(value)
            }))}
          />
          <BaseSelect
            allowClear
            size="large"
            placeholder={t('auths')}
            aria-label={t('auths')}
            value={filter.auth}
            onChange={(value) => update({ auth: value })}
            className={styles.filter}
            options={['none', 'oauth', 'bearer', 'api_key'].map((value) => ({
              value,
              label: t('auth.' + value)
            }))}
          />
          <BaseSelect
            allowClear
            size="large"
            placeholder={t('statuses')}
            aria-label={t('statuses')}
            value={filter.status}
            onChange={(value) => update({ status: value })}
            className={styles.filter}
            options={[
              'reviewed',
              'off',
              'available',
              'restricted',
              'blocked',
              'listed'
            ].map((value) => ({ value, label: t('state.' + value) }))}
          />
          {active && (
            <Button size="large" type="link" onClick={clear}>
              {t('clear')}
            </Button>
          )}
          <span className={styles.tally} aria-live="polite">
            {active ? (
              t('matches', { count: entries.length })
            ) : (
              <>
                <CheckCircleOutlined />{' '}
                {t('reviewedCount', {
                  count: tools.size,
                  total: data.catalog.length
                })}
              </>
            )}
          </span>
        </Flex>
      </ToolbarConfigProvider>
      {hint && onRecipes && (
        <Flex
          className={styles.panel}
          align="center"
          justify="space-between"
          gap={12}
          wrap
        >
          <strong>NVIDIA · {target || 'NIM / TAO / NGC / Cosmos'}</strong>
          <Button type="link" onClick={() => onRecipes(target)}>
            {t('recipes')} →
          </Button>
        </Flex>
      )}
      {entries.length ? (
        <>
          <Row gutter={[16, 16]}>
            {entries.slice((current - 1) * size, current * size).map((item) => (
              <Col key={item.slug} xs={24} md={12} xl={8} xxl={6}>
                <ServiceCard
                  item={item}
                  tool={tools.get(item.slug)}
                  onManage={onManage}
                  onView={onView}
                />
              </Col>
            ))}
          </Row>
          <TablePagination
            total={entries.length}
            current={current}
            pageSize={size}
            pageSizeOptions={[12, 24, 48, 60]}
            showSizeChanger
            hideOnSinglePage={false}
            onChange={(pageNumber, pageSize) => {
              setPage(size === pageSize ? pageNumber : 1);
              setSize(pageSize);
            }}
          />
        </>
      ) : (
        <Empty description={t('noMatches')}>
          {active && <Button onClick={clear}>{t('clear')}</Button>}
        </Empty>
      )}
    </Flex>
  );
}
