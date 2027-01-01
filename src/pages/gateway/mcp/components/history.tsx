import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import { SearchOutlined } from '@ant-design/icons';
import { BaseSelect, CopyButton, Table } from '@tokenflash/core-ui';
import { Button, Empty, Flex, Input } from 'antd';
import { useState } from 'react';
import type { McpWorkspace } from '../config/types';
import { useMcpText } from '../hooks/use-mcp';
import styles from '../index.module.less';
import { State } from './common';

const reasons = new Set([
  'ok',
  'published',
  'disabled',
  'issued',
  'revoked',
  'public_query_required',
  'invalid_parameters',
  'not_authorized',
  'authorization_changed',
  'input_limit',
  'keyword_block',
  'rate_limited',
  'result_limit',
  'upstream_unavailable',
  'upstream_timeout',
  'interrupted'
]);
const sources = ['console', 'assistant', 'playground', 'external', 'admin'];
const statuses = ['pending', 'succeeded', 'denied', 'failed', 'unknown'];

export default function History({
  data,
  receipt
}: {
  data: McpWorkspace;
  receipt?: string;
}) {
  const { t, time } = useMcpText();
  const [source, setSource] = useState<string>();
  const [status, setStatus] = useState<string>();
  const [search, setSearch] = useState(receipt || '');
  const query = search.trim().toLowerCase();
  const names = new Map(data.tools.map((tool) => [tool.slug, tool.name]));
  const events = data.events.filter(
    (event) =>
      (!source || source === event.source) &&
      (!status || status === event.status) &&
      (!query ||
        [event.id, event.actor_id, event.slug, names.get(event.slug)]
          .join(' ')
          .toLowerCase()
          .includes(query))
  );
  return (
    <Flex vertical gap={16}>
      <ToolbarConfigProvider>
        <Flex gap={12} wrap align="center">
          <Input
            size="large"
            className={styles.search}
            allowClear
            aria-label={t('findReceipt')}
            placeholder={t('findReceipt')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            prefix={<SearchOutlined />}
          />
          <BaseSelect
            className={styles.filter}
            size="large"
            allowClear
            placeholder={t('allSources')}
            aria-label={t('allSources')}
            options={sources.map((value) => ({
              value,
              label: t('from.' + value)
            }))}
            value={source}
            onChange={setSource}
          />
          <BaseSelect
            className={styles.filter}
            size="large"
            allowClear
            placeholder={t('statuses')}
            aria-label={t('statuses')}
            options={statuses.map((value) => ({
              value,
              label: t('state.' + value)
            }))}
            value={status}
            onChange={setStatus}
          />
          {(search || source || status) && (
            <Button
              type="link"
              onClick={() => {
                setSearch('');
                setSource(undefined);
                setStatus(undefined);
              }}
            >
              {t('clear')}
            </Button>
          )}
          <span className={styles.tally}>{t('privacy')}</span>
        </Flex>
      </ToolbarConfigProvider>
      <Table
        rowKey="id"
        loading={false}
        dataSource={events}
        loadend
        scroll={{ x: true }}
        stickyPagination={false}
        empty={
          <Empty
            description={t(data.events.length ? 'noMatches' : 'noReceipts')}
          />
        }
        columns={[
          {
            title: t('date'),
            dataIndex: 'created_at',
            minWidth: 180,
            hideable: false,
            render: (at) => time(at)
          },
          {
            title: t('id'),
            dataIndex: 'id',
            minWidth: 180,
            hideable: false,
            render: (id: string) => (
              <Flex align="center" gap={8}>
                <code title={id}>
                  {id.length > 16 ? id.slice(0, 8) + '…' + id.slice(-4) : id}
                </code>
                <CopyButton
                  type="text"
                  size="middle"
                  text={id}
                  tips={t('copyId')}
                />
              </Flex>
            )
          },
          {
            title: t('sourceEntry'),
            dataIndex: 'source',
            minWidth: 115,
            render: (value) => t('from.' + value)
          },
          {
            title: t('service'),
            dataIndex: 'slug',
            minWidth: 175,
            render: (slug) => names.get(slug) || slug || '—'
          },
          {
            title: t('actor'),
            dataIndex: 'actor_id',
            minWidth: 100,
            render: (id) => '#' + id
          },
          {
            title: t('status'),
            dataIndex: 'status',
            minWidth: 112,
            render: (value) => <State value={value} />
          },
          {
            title: t('duration'),
            dataIndex: 'duration_ms',
            minWidth: 100,
            render: (ms) => (ms == null ? '—' : ms + ' ms')
          },
          {
            title: t('reason'),
            dataIndex: 'reason',
            minWidth: 180,
            span: 2,
            render: (reason: string) =>
              reasons.has(reason) ? (
                <span title={reason}>{t('receiptReason.' + reason)}</span>
              ) : (
                reason || '—'
              )
          }
        ]}
      />
    </Flex>
  );
}
