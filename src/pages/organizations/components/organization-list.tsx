import { PaginationKey } from '@/config/settings';
import {
  NoResult,
  Table as SealTable,
  ThemeTag,
  type TableColumnProps
} from '@gpustack/core-ui';
import { Link, useIntl } from '@umijs/max';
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
import { ORGANIZATION_PAGE_SIZE, ORGANIZATIONS_PATH } from '../config';
import { organizationMessage } from '../config/messages';
import type { Organization, OrgRole, PreviewData } from '../config/types';
import styles from './organization-list.module.less';
import { orgLabel } from './organization-switcher';

type RowItem = Organization & { role?: OrgRole };

export function OrganizationList({
  data,
  isAdmin,
  page,
  query,
  onQuery,
  onPage
}: {
  data: PreviewData;
  isAdmin: boolean;
  page: number;
  query: string;
  onQuery: (query: string) => void;
  onPage: (page: number) => void;
}) {
  const intl = useIntl();
  const msg = (key: string) => organizationMessage(intl, key);
  const screen = Grid.useBreakpoint();
  const items: RowItem[] =
    data.page?.items ??
    data.mine.map(({ organization, role }) => ({ ...organization, role }));
  const open = (item: Organization) => (
    <Link
      className={styles.organizationName}
      title={orgLabel(item)}
      to={`${ORGANIZATIONS_PATH}/${item.id}/overview`}
    >
      {orgLabel(item)}
    </Link>
  );
  const columns: TableColumnProps[] = [
    {
      title: msg('displayName'),
      dataIndex: 'display_name',
      key: 'name',
      minWidth: 185,
      hideable: false,
      // The core tooltip's ghost text ignores pointer events. The anchor
      // must remain the interactive target in both a table cell and a card.
      render: (_, item) => open(item)
    },
    {
      title: msg('slug'),
      dataIndex: 'name',
      key: 'slug',
      minWidth: 115,
      render: (_, item) => item.name || '—'
    },
    {
      title: msg(isAdmin ? 'type' : 'role'),
      key: 'tag',
      dataIndex: 'role',
      minWidth: 120,
      render: (_, item) => (
        <ThemeTag>
          {msg(
            isAdmin
              ? item.is_platform
                ? 'platformOrg'
                : 'standardOrg'
              : (item.role ?? 'unassigned')
          )}
        </ThemeTag>
      )
    }
  ];
  return (
    <Card>
      <Flex vertical gap="middle">
        <Flex align="center" justify="space-between" wrap="wrap" gap="small">
          <Typography.Title level={4} style={{ margin: 0 }}>
            {msg(isAdmin ? 'platform' : 'myOrgs')}
          </Typography.Title>
          {isAdmin && (
            <Input.Search
              key={query}
              aria-label={msg('searchOrgs')}
              placeholder={msg('searchOrgs')}
              defaultValue={query}
              onSearch={onQuery}
              allowClear
              style={{ width: 250, maxWidth: '100%' }}
            />
          )}
        </Flex>
        {items.length === 0 ? (
          <NoResult
            loading={false}
            loadend
            dataSource={[]}
            title={msg('noOrgs')}
            noFoundText={msg('noMatch')}
            filters={query ? { search: query } : {}}
          />
        ) : screen.sm === false ? (
          <Row gutter={[12, 12]} role="list">
            {items.map((item) => (
              <Col key={item.id} span={24} role="listitem">
                <Card size="small">
                  <Flex vertical gap="small">
                    {open(item)}
                    <Typography.Text type="secondary">
                      {item.name}
                    </Typography.Text>
                  </Flex>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <SealTable
            tableName={PaginationKey.Organizations}
            columns={columns}
            dataSource={items}
            loading={false}
            loadend
            rowKey="id"
            scroll={{ x: true }}
          />
        )}
        {isAdmin && (
          <Pagination
            current={page}
            total={data.page?.total ?? 0}
            pageSize={ORGANIZATION_PAGE_SIZE}
            showSizeChanger={false}
            hideOnSinglePage
            onChange={onPage}
          />
        )}
      </Flex>
    </Card>
  );
}
