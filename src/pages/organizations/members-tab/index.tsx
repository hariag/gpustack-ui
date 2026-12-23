import { PaginationKey } from '@/config/settings';
import OwnerAction from '@/layouts/workspace/owner-action';
import type { OwnerScope } from '@/layouts/workspace/owner-write';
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
  Select,
  Typography
} from 'antd';
import { useState } from 'react';
import { ORGANIZATION_PAGE_SIZE } from '../config';
import { organizationMessage } from '../config/messages';
import type { OrganizationMember } from '../config/types';

import {
  filterRoster,
  rosterLabel as label,
  type RosterFilter
} from './roster';

const initialFilters: RosterFilter = { query: '', role: 'all', kind: 'all' };

const rowKey = (member: OrganizationMember) =>
  `${member.principal_kind}:${member.principal_id}`;

export function OrganizationMembers({
  members,
  ownerScope,
  refresh
}: {
  members: OrganizationMember[];
  ownerScope?: OwnerScope;
  refresh?: () => void;
}) {
  const intl = useIntl();
  const msg = (key: string) => organizationMessage(intl, key);
  const screens = Grid.useBreakpoint();
  const [view, setView] = useState({ ...initialFilters, page: 1 });
  const matching = filterRoster(members, view);
  const filtered = Boolean(
    view.query.trim() || view.kind !== 'all' || view.role !== 'all'
  );
  const page = Math.min(
    view.page,
    Math.max(1, Math.ceil(matching.length / ORGANIZATION_PAGE_SIZE))
  );
  const first = (page - 1) * ORGANIZATION_PAGE_SIZE;
  const items = matching.slice(first, first + ORGANIZATION_PAGE_SIZE);
  const roleLabel = (member: OrganizationMember) =>
    msg(member.role ?? 'unassigned');
  const rowActions = (member: OrganizationMember) => {
    if (
      !ownerScope ||
      !refresh ||
      member.principal_kind !== 'user' ||
      member.role !== 'member' ||
      ownerScope.actorId === member.principal_id
    )
      return null;
    return (
      <Flex gap="small" wrap="wrap">
        <OwnerAction
          scope={ownerScope}
          kind="promote"
          id={member.principal_id}
          name={label(member)}
          onSettled={refresh}
        />
        <OwnerAction
          scope={ownerScope}
          kind="remove"
          id={member.principal_id}
          name={label(member)}
          onSettled={refresh}
        />
      </Flex>
    );
  };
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
  if (ownerScope)
    columns.push({
      title: intl.formatMessage({ id: 'workspace.ownerWrite.actions' }),
      key: 'actions',
      dataIndex: 'actions',
      minWidth: 210,
      hideable: false,
      resizable: false,
      render: (_, member) => rowActions(member)
    });
  const pagination = (
    <Pagination
      simple={screens.sm === false}
      current={page}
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
              setView({ ...view, query: event.target.value, page: 1 })
            }
            allowClear
            style={{ width: 240, maxWidth: '100%' }}
          />
        </Flex>
        <Flex wrap="wrap" gap="small">
          <Select<RosterFilter['kind']>
            aria-label={msg('type')}
            value={view.kind}
            onChange={(kind) => setView({ ...view, kind, page: 1 })}
            options={[
              {
                value: 'all',
                label: intl.formatMessage(
                  { id: 'common.select.all' },
                  { type: msg('type') }
                )
              },
              ...(['user', 'group'] as const).map((value) => ({
                value,
                label: msg(value)
              }))
            ]}
            style={{ minWidth: 145, maxWidth: '100%' }}
          />
          <Select<RosterFilter['role']>
            aria-label={msg('role')}
            value={view.role}
            onChange={(role) => setView({ ...view, role, page: 1 })}
            options={[
              {
                value: 'all',
                label: intl.formatMessage(
                  { id: 'common.select.all' },
                  { type: msg('role') }
                )
              },
              ...(['owner', 'member', 'unassigned'] as const).map((value) => ({
                value,
                label: msg(value)
              }))
            ]}
            style={{ minWidth: 145, maxWidth: '100%' }}
          />
        </Flex>
        <Typography.Text type="secondary" role="status">
          {intl.formatNumber(matching.length)} /{' '}
          {intl.formatNumber(members.length)}
        </Typography.Text>
        <Typography.Text type="secondary">{msg('memberNote')}</Typography.Text>
        {items.length === 0 ? (
          <NoResult
            loading={false}
            loadend
            dataSource={[]}
            title={msg('noMembers')}
            noFoundText={msg('noMatch')}
            filters={
              filtered
                ? { search: view.query || view.kind + ':' + view.role }
                : {}
            }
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
                  {rowActions(item)}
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
