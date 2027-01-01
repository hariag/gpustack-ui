import { ApiOutlined, PlusOutlined } from '@ant-design/icons';
import {
  ColumnWrapper,
  ConfirmModal,
  type ConfirmModalRef,
  GSDrawer,
  Table
} from '@tokenflash/core-ui';
import { Alert, Button, Empty, Flex, message } from 'antd';
import { useRef, useState } from 'react';
import { revokeClient } from '../apis';
import {
  clientState,
  externalOrigin,
  externalTools,
  failureKey
} from '../config/access';
import type { McpClient, McpWorkspace } from '../config/types';
import AddClient from '../forms/add-client';
import { useMcpText } from '../hooks/use-mcp';
import styles from '../index.module.less';
import { ClientSetup } from './client-setup';
import { State } from './common';

export default function Clients({
  data,
  onRefresh
}: {
  data: McpWorkspace;
  onRefresh: () => void;
}) {
  const { t, time } = useMcpText();
  const secure = window.location.protocol === 'https:';
  const origin = externalOrigin(data.external_origin, window.location.origin);
  const page = window.location.hash.startsWith('#/access-control/')
    ? '/access-control/mcp'
    : '/gateway/mcp';
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<string>();
  const confirm = useRef<ConfirmModalRef>(null);
  const tools = externalTools(data);
  const versions = new Map(tools.map((tool) => [tool.slug, tool.revision]));
  const names = new Map(data.tools.map((tool) => [tool.slug, tool.name]));
  const active = data.clients.find((entry) => entry.id === selected);
  const services = (item: McpClient) =>
    item.slugs.map((slug) => names.get(slug) || slug).join(' · ');
  const revoke = (client: McpClient) => {
    confirm.current?.show({
      title: 'gateway.mcp.revoke',
      operation: 'gateway.mcp.revokePrompt',
      tips: (
        <span className={styles.wrap}>
          {client.label} · {services(client)}
        </span>
      ),
      okText: 'gateway.mcp.revoke',
      showSuccess: false,
      async onOk() {
        try {
          await revokeClient(client.id, data.scope_id);
          message.success(t('revoked'));
          onRefresh();
        } catch (error) {
          message.error(t(failureKey(error, 'saveFailed')));
        }
      }
    });
  };
  return (
    <Flex vertical gap={16}>
      <Flex align="center" justify="space-between" wrap gap={12}>
        <span className={styles.note}>{t('clientHint')}</span>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          disabled={!secure || !origin || !tools.length}
          onClick={() => setCreating(true)}
        >
          {t('newClient')}
        </Button>
      </Flex>
      {(!secure || !origin) && (
        <Alert
          type="warning"
          showIcon
          title={t('https')}
          action={
            origin && (
              <Button
                size="middle"
                href={
                  origin +
                  window.location.pathname +
                  '#' +
                  page +
                  '?tab=clients'
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('securePage')}
              </Button>
            )
          }
        />
      )}
      {!tools.length && <Alert type="info" showIcon title={t('noExternal')} />}
      <Table
        rowKey="id"
        loading={false}
        dataSource={data.clients}
        loadend
        scroll={{ x: true }}
        stickyPagination={false}
        empty={<Empty description={t('noClients')} />}
        columns={[
          {
            title: t('clientName'),
            dataIndex: 'label',
            hideable: false,
            minWidth: 200,
            span: 2,
            render: (name) => (
              <Flex gap={8}>
                <ApiOutlined />
                {name}
              </Flex>
            )
          },
          {
            title: t('access'),
            dataIndex: 'revoked',
            minWidth: 115,
            render: (_, item: McpClient) => (
              <State value={clientState(item, versions)} />
            )
          },
          {
            title: t('tools'),
            dataIndex: 'slugs',
            minWidth: 240,
            span: 2,
            render: (_, item: McpClient) => services(item)
          },
          {
            title: t('issued'),
            dataIndex: 'created_at',
            minWidth: 175,
            render: (value) => time(value)
          },
          {
            title: t('expires'),
            dataIndex: 'expires_at',
            minWidth: 175,
            render: (value) => time(value)
          },
          {
            title: t('action'),
            dataIndex: 'action',
            minWidth: 190,
            hideable: false,
            resizable: false,
            render: (_, item: McpClient) => {
              const state = clientState(item, versions);
              if (state === 'expired' || state === 'revoked') return '—';
              return (
                <Flex gap={8}>
                  <Button
                    size="middle"
                    type="link"
                    onClick={() => setSelected(item.id)}
                  >
                    {t('config')}
                  </Button>
                  <Button
                    danger
                    size="middle"
                    type="link"
                    onClick={() => revoke(item)}
                  >
                    {t('revoke')}
                  </Button>
                </Flex>
              );
            }
          }
        ]}
      />
      <ConfirmModal ref={confirm} />
      {creating && (
        <AddClient
          data={data}
          onClose={() => setCreating(false)}
          onRefresh={onRefresh}
        />
      )}
      {active && (
        <GSDrawer
          open
          onClose={() => setSelected(undefined)}
          title={t('config') + ' · ' + active.label}
          styles={{ wrapper: { width: 'min(680px,100vw)' } }}
        >
          <ColumnWrapper>
            <ClientSetup client={active} origin={origin} />
          </ColumnWrapper>
        </GSDrawer>
      )}
    </Flex>
  );
}
