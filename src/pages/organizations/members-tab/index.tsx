import { PaginationKey } from '@/config/settings';
import {
  AutoTooltip,
  NoResult,
  Table as SealTable,
  ThemeTag,
  type TableColumnProps
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import {
  Card,
  Col,
  Flex,
  Grid,
  Input,
  Pagination,
  Row,
  Typography
} from 'antd';
import { useState } from 'react';
import { ORGANIZATION_PAGE_SIZE } from '../config';
import { organizationMessage } from '../config/messages';
import type { OrganizationMember } from '../config/types';

const label = (member: OrganizationMember) =>
  member.principal_display_name ||
  member.principal_name ||
  String(member.principal_id);
const rowKey = (member: OrganizationMember) =>
  `${member.principal_kind}:${member.principal_id}`;

export function OrganizationMembers({
  members
}: {
  members: OrganizationMember[];
}) {
  const intl = useIntl();
  const msg = (key: string) => organizationMessage(intl, key);
  const screens = Grid.useBreakpoint();
  const [view, setView] = useState({ query: '', page: 1 });
  const query = view.query.trim().toLocaleLowerCase();
  const matching = members.filter(
    (member) =>
      !query ||
      [label(member), member.principal_name].some((value) =>
        value?.toLocaleLowerCase().includes(query)
      )
  );
  const first = (view.page - 1) * ORGANIZATION_PAGE_SIZE;
  const items = matching.slice(first, first + ORGANIZATION_PAGE_SIZE);
  const roleLabel = (member: OrganizationMember) =>
    msg(member.role ?? 'unassigned');
  const columns: TableColumnProps[] = [
    {
      title: msg('displayName'),
      dataIndex: 'principal_display_name',
      key: 'name',
      minWidth: 180,
      hideable: false,
      render: (_, member) => (
        <AutoTooltip ghost title={label(member)}>
          {label(member)}
        </AutoTooltip>
      )
    },
    {
      title: msg('type'),
      dataIndex: 'principal_kind',
      key: 'type',
      minWidth: 110,
      render: (_, member) => msg(member.principal_kind)
    },
    {
      title: msg('role'),
      dataIndex: 'role',
      key: 'role',
      minWidth: 115,
      render: (_, member) => <ThemeTag>{roleLabel(member)}</ThemeTag>
    }
  ];
  const pagination = (
    <Pagination
      simple={screens.sm === false}
      current={view.page}
      pageSize={ORGANIZATION_PAGE_SIZE}
      total={matching.length}
      hideOnSinglePage
      showSizeChanger={false}
      onChange={(page) => setView({ ...view, page })}
    />
  );
  return (
    <Card>
      <Flex vertical gap="middle">
        <Flex align="center" justify="space-between" wrap="wrap" gap="small">
          <Typography.Title level={4} style={{ margin: 0 }}>
            {msg('members')}
          </Typography.Title>
          <Input
            aria-label={msg('searchMembers')}
            placeholder={msg('searchMembers')}
            value={view.query}
            onChange={(event) =>
              setView({ query: event.target.value, page: 1 })
            }
            allowClear
            style={{ width: 240, maxWidth: '100%' }}
          />
        </Flex>
        <Typography.Text type="secondary">{msg('memberNote')}</Typography.Text>
        {items.length === 0 ? (
          <NoResult
            loading={false}
            loadend
            dataSource={[]}
            title={msg('noMembers')}
            noFoundText={msg('noMatch')}
            filters={query ? { search: query } : {}}
          />
        ) : screens.sm === false ? (
          <Row gutter={[12, 12]} role="list">
            {items.map((item) => (
              <Col span={24} key={rowKey(item)} role="listitem">
                <Card size="small">
                  <Flex justify="space-between" wrap="wrap" gap="small">
                    <Typography.Text
                      strong
                      style={{ overflowWrap: 'anywhere' }}
                    >
                      {label(item)}
                    </Typography.Text>
                    <ThemeTag>{roleLabel(item)}</ThemeTag>
                  </Flex>
                  <Typography.Text type="secondary">
                    {msg(item.principal_kind)}
                  </Typography.Text>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <SealTable
            columns={columns}
            tableName={PaginationKey.OrganizationMembers}
            dataSource={items.map((item) => ({ ...item, key: rowKey(item) }))}
            loading={false}
            loadend
            rowKey="key"
            scroll={{ x: true }}
          />
        )}
        {pagination}
      </Flex>
    </Card>
  );
}
