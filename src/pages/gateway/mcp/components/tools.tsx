import {
  ApiOutlined,
  PlayCircleOutlined,
  SettingOutlined
} from '@ant-design/icons';
import { Table, ThemeTag } from '@tokenflash/core-ui';
import { Button, Empty, Flex } from 'antd';
import { accessState } from '../config/access';
import type { McpCatalogItem, McpTool, McpWorkspace } from '../config/types';
import { useMcpText } from '../hooks/use-mcp';
import styles from '../index.module.less';
import { Network, ServiceMark, State } from './common';

interface Props {
  data: McpWorkspace;
  onManage?: (tool: McpTool) => void;
  onView: (item: McpCatalogItem) => void;
  onClients: () => void;
}

export default function Tools({ data, onManage, onView, onClients }: Props) {
  const { t, time } = useMcpText();
  const catalog = new Map(data.catalog.map((item) => [item.slug, item]));
  return (
    <Flex vertical gap={16}>
      <Flex align="center" justify="space-between" gap={12} wrap>
        <span className={styles.note}>
          {t(onManage ? 'manageHint' : 'memberHint', {
            count: data.tools.length,
            offline: data.tools.filter(
              (tool) => catalog.get(tool.slug)?.network === 'offline'
            ).length
          })}
        </span>
        <Button icon={<ApiOutlined />} onClick={onClients}>
          {t('clients')}
        </Button>
      </Flex>
      <Table
        loading={false}
        dataSource={data.tools}
        rowKey="slug"
        loadend
        scroll={{ x: true }}
        stickyPagination={false}
        empty={<Empty description={t('noTools')} />}
        columns={[
          {
            title: t('service'),
            dataIndex: 'name',
            hideable: false,
            minWidth: 205,
            span: 2,
            render: (_, tool: McpTool) => (
              <Flex align="center" gap={12}>
                <ServiceMark name={tool.name} />
                <Flex vertical align="start" gap={4}>
                  <strong>{tool.name}</strong>
                  <Network item={catalog.get(tool.slug)} />
                </Flex>
              </Flex>
            )
          },
          {
            title: t('approvedTool'),
            dataIndex: 'tool',
            minWidth: 260,
            span: 2,
            render: (name, tool: McpTool) => (
              <Flex align="center" gap={8}>
                <code>{name}</code>
                <ThemeTag color="blue">
                  {t(
                    catalog.get(tool.slug)?.network === 'offline'
                      ? 'localTool'
                      : 'readOnly'
                  )}
                </ThemeTag>
              </Flex>
            )
          },
          {
            title: t('revision'),
            dataIndex: 'revision',
            width: 95,
            render: (rev) => 'v' + rev
          },
          {
            title: t('access'),
            dataIndex: 'allowed',
            minWidth: 120,
            render: (_, tool: McpTool) => <State value={accessState(tool)} />
          },
          {
            title: t('members'),
            dataIndex: 'user_ids',
            hidden: !onManage,
            minWidth: 100,
            render: (ids: number[]) =>
              t('memberCount', { count: ids?.length || 0 })
          },
          {
            title: t('external'),
            dataIndex: 'allow_external',
            minWidth: 112,
            render: (_, tool: McpTool) =>
              t(
                tool.enabled &&
                  tool.allow_external &&
                  (onManage || tool.allowed)
                  ? 'permitted'
                  : 'closed'
              )
          },
          {
            title: t('updated'),
            dataIndex: 'updated_at',
            minWidth: 175,
            render: (at) => time(at)
          },
          {
            title: t('action'),
            dataIndex: 'action',
            hideable: false,
            resizable: false,
            minWidth: 195,
            span: 1.5,
            render: (_, tool: McpTool) => {
              const item = catalog.get(tool.slug);
              const blocked = item?.availability === 'restricted';
              const canTest = !blocked && accessState(tool) === 'available';
              return (
                <Flex align="center" gap={8}>
                  {item && (
                    <Button
                      size="middle"
                      type="link"
                      icon={canTest ? <PlayCircleOutlined /> : undefined}
                      onClick={() => onView(item)}
                    >
                      {t(canTest ? 'test' : 'details')}
                    </Button>
                  )}
                  {onManage && (
                    <Button
                      size="middle"
                      disabled={blocked}
                      title={blocked ? t('upstreamRestricted') : undefined}
                      icon={<SettingOutlined />}
                      onClick={() => onManage(tool)}
                    >
                      {t(tool.enabled ? 'manage' : 'enable')}
                    </Button>
                  )}
                </Flex>
              );
            }
          }
        ]}
      />
    </Flex>
  );
}
