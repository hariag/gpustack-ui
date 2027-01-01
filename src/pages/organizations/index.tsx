import InventoryEmpty from '@/pages/_components/inventory-empty';
import PageBox from '@/pages/_components/page-box';
import {
  addOrganizationMember,
  createOrganization,
  deleteOrganization,
  deleteOrganizationMember,
  grantClusterAccess,
  queryClusterAccess,
  queryOrganizationMembers,
  queryOrganizations,
  queryUserDirectory,
  queryUserGroups,
  revokeClusterAccess,
  updateOrganization,
  updateOrganizationMember,
  type ClusterAccessGrant,
  type OrganizationItem,
  type OrganizationMember
} from '@/services/enterprise/apis';
import { PlusOutlined } from '@ant-design/icons';
import {
  AutoTooltip,
  DropdownButtons,
  FilterBar,
  FormDrawer,
  GSDrawer,
  IconFont,
  ModalFooter,
  Table as SealTable,
  StatusDot,
  ThemeTag,
  icons
} from '@tokenflash/core-ui';
import { request, useIntl } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Descriptions,
  Form,
  Input,
  Popconfirm,
  Select,
  Space,
  Tabs
} from 'antd';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  filterAvailablePrincipals,
  formatOrgDeleteConflict,
  isInheritedOrgMember
} from './org-utils';

interface OrganizationPanelProps {
  orgId: number;
  onChanged?: () => Promise<void>;
}

export const OrganizationMembersPanel: React.FC<OrganizationPanelProps> = ({
  orgId,
  onChanged
}) => {
  const intl = useIntl();
  const { message } = App.useApp();
  const [members, setMembers] = useState<OrganizationMember[]>([]);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [selectedPrincipal, setSelectedPrincipal] = useState<number>();
  const [selectedRole, setSelectedRole] = useState<'owner' | 'member'>(
    'member'
  );
  const [saving, setSaving] = useState(false);
  const roleOptions = (['member', 'owner'] as const).map((value) => ({
    value,
    label: intl.formatMessage({ id: 'enterprise.policyLabel.' + value })
  }));
  const userLabel = intl.formatMessage({ id: 'enterprise.policyLabel.user' });
  const groupLabel = intl.formatMessage({ id: 'enterprise.org.groups' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [m, u, g] = await Promise.all([
        queryOrganizationMembers(orgId),
        queryUserDirectory({ page: 1, perPage: 100 }).catch(() => ({
          items: []
        })),
        queryUserGroups({ page: 1, perPage: 100 }).catch(() => ({ items: [] }))
      ]);
      setMembers(Array.isArray(m) ? m : []);
      setUsers(u?.items || []);
      setGroups(g?.items || []);
    } finally {
      setLoading(false);
    }
  }, [orgId]);

  useEffect(() => {
    void load();
  }, [load]);

  const applyChange = async (change: () => Promise<unknown>) => {
    if (saving || loading) return;
    setSaving(true);
    try {
      await change();
      await Promise.all([load(), onChanged?.()]);
      message.success(intl.formatMessage({ id: 'common.message.success' }));
    } catch (err: any) {
      const detail = err?.response?.data?.message || err?.message || '';
      const lastOwner =
        /^Cannot (demote|remove) the only owner of this organization$/i.test(
          detail
        );
      message.error(
        lastOwner
          ? intl.formatMessage({ id: 'enterprise.accounts.keepOwner' })
          : detail || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAdd = async () => {
    if (!selectedPrincipal) return;
    await applyChange(async () => {
      await addOrganizationMember(orgId, {
        principal_id: selectedPrincipal,
        role: selectedRole
      });
      setSelectedPrincipal(undefined);
      setSelectedRole('member');
    });
  };

  const options = useMemo(
    () => [
      ...filterAvailablePrincipals(users, members).map((o) => ({
        ...o,
        label: `${o.label} (${userLabel})`
      })),
      ...filterAvailablePrincipals(
        groups.map((g: any) => ({ id: g.id, name: g.display_name || g.name })),
        members
      ).map((o) => ({
        ...o,
        label: `${o.label} (${groupLabel})`
      }))
    ],
    [users, groups, members, userLabel, groupLabel]
  );

  return (
    <Space orientation="vertical" style={{ width: '100%' }} size={16}>
      <Space wrap>
        <Select
          showSearch
          optionFilterProp="label"
          placeholder={intl.formatMessage({
            id: 'enterprise.org.selectPrincipal'
          })}
          style={{ width: 260 }}
          options={options}
          value={selectedPrincipal}
          allowClear
          disabled={loading || saving}
          onChange={(next) => {
            setSelectedPrincipal(next);
            setSelectedRole('member');
          }}
        />
        <Select
          value={selectedRole}
          aria-label={intl.formatMessage({ id: 'enterprise.org.role' })}
          disabled={!selectedPrincipal || loading || saving}
          onChange={setSelectedRole}
          style={{ width: 120 }}
          options={roleOptions}
        />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          disabled={!selectedPrincipal || saving || loading}
          onClick={() => void handleAdd()}
        >
          {intl.formatMessage({ id: 'common.button.add' })}
        </Button>
      </Space>
      <SealTable
        rowKey="row_key"
        loading={loading}
        dataSource={members.map((r) => ({
          ...r,
          row_key: `${r.principal_id}-${r.source || 'direct'}`
        }))}
        pagination={{ hideOnSinglePage: true, pageSize: 100 }}
        scroll={{ x: true }}
        columns={[
          {
            title: intl.formatMessage({ id: 'common.table.name' }),
            dataIndex: 'name',
            render: (_: any, r: OrganizationMember) => (
              <AutoTooltip ghost>
                {r.principal_display_name ||
                  r.principal_name ||
                  r.display_name ||
                  r.name ||
                  `#${r.principal_id}`}
              </AutoTooltip>
            )
          },
          {
            title: intl.formatMessage({ id: 'common.table.type' }),
            dataIndex: 'principal_kind',
            render: (v: string) => (
              <ThemeTag>
                {v === 'group'
                  ? groupLabel
                  : !v || v === 'user'
                    ? userLabel
                    : v}
              </ThemeTag>
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.role' }),
            dataIndex: 'role',
            render: (role: 'owner' | 'member', record: OrganizationMember) => (
              <Select
                size="small"
                value={role}
                disabled={isInheritedOrgMember(record) || saving || loading}
                style={{ width: 116 }}
                options={roleOptions}
                onChange={(nextRole) =>
                  void applyChange(() =>
                    updateOrganizationMember(orgId, record.principal_id, {
                      role: nextRole
                    })
                  )
                }
              />
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.source' }),
            dataIndex: 'source',
            render: (src: string, r: OrganizationMember) =>
              isInheritedOrgMember(r) ? (
                <ThemeTag color="purple">
                  {intl.formatMessage({ id: 'enterprise.org.inherited' })}
                  {typeof r.effective_via_group === 'string' &&
                    ' · ' + r.effective_via_group}
                </ThemeTag>
              ) : (
                <ThemeTag>
                  {!src || src === 'direct' || src === 'manual'
                    ? intl.formatMessage({ id: 'enterprise.org.direct' })
                    : src.toLowerCase() === 'local'
                      ? intl.formatMessage({
                          id: 'enterprise.policyLabel.local'
                        })
                      : src}
                </ThemeTag>
              )
          },
          {
            title: intl.formatMessage({ id: 'common.table.operation' }),
            dataIndex: 'operation',
            width: 80,
            render: (_: any, record: OrganizationMember) =>
              isInheritedOrgMember(record) ? null : (
                <Popconfirm
                  title={intl.formatMessage({ id: 'common.button.delete' })}
                  onConfirm={() =>
                    applyChange(() =>
                      deleteOrganizationMember(orgId, record.principal_id)
                    )
                  }
                >
                  <Button
                    disabled={saving || loading}
                    aria-label={intl.formatMessage({
                      id: 'common.button.delete'
                    })}
                    size="small"
                    type="text"
                    danger
                    icon={icons.DeleteOutlined}
                  />
                </Popconfirm>
              )
          }
        ]}
      />
    </Space>
  );
};

const ClusterAccessPanel: React.FC<OrganizationPanelProps> = ({ orgId }) => {
  const intl = useIntl();
  const [clusters, setClusters] = useState<any[]>([]);
  const [accessMap, setAccessMap] = useState<
    Record<number, ClusterAccessGrant[] | undefined>
  >({});
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await request<any>('/clusters', {
        method: 'GET',
        params: { page: 1, perPage: 100 }
      });
      const items = res?.items || [];
      setClusters(items);
      const entries = await Promise.all(
        items.map(async (c: any) => {
          const grants = await queryClusterAccess(c.id).catch(() => undefined);
          return [c.id, Array.isArray(grants) ? grants : undefined] as const;
        })
      );
      setAccessMap(Object.fromEntries(entries));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load, orgId]);

  return (
    <Space orientation="vertical" style={{ width: '100%' }} size={12}>
      <Alert
        showIcon
        type="info"
        title={intl.formatMessage({ id: 'enterprise.org.clusterScope' })}
      />
      <SealTable
        rowKey="id"
        loading={loading}
        dataSource={clusters}
        pagination={{ hideOnSinglePage: true, pageSize: 100 }}
        scroll={{ x: true }}
        columns={[
          {
            title: intl.formatMessage({ id: 'common.table.name' }),
            dataIndex: 'name',
            render: (name: string) => <AutoTooltip ghost>{name}</AutoTooltip>
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.clusterAccess' }),
            dataIndex: 'cluster_access',
            render: (_: any, cluster: any) => {
              const owned = cluster.owner_principal_id === orgId;
              const granted = accessMap[cluster.id]?.some(
                (g) => g.principal_id === orgId
              );
              const label = owned
                ? 'clusterOwned'
                : granted === undefined
                  ? 'accessUnknown'
                  : granted
                    ? 'accessGranted'
                    : 'accessNone';
              return (
                <StatusDot
                  statusValue={{
                    status: owned || granted ? 'success' : 'inactive',
                    text: intl.formatMessage({ id: 'enterprise.org.' + label })
                  }}
                />
              );
            }
          },
          {
            title: intl.formatMessage({ id: 'common.table.operation' }),
            dataIndex: 'operation',
            width: 120,
            render: (_: any, cluster: any) => {
              if (
                cluster.owner_principal_id === orgId ||
                !accessMap[cluster.id]
              )
                return null;
              const granted = accessMap[cluster.id]?.some(
                (g) => g.principal_id === orgId
              );
              return granted ? (
                <Button
                  size="small"
                  danger
                  onClick={async () => {
                    await revokeClusterAccess(cluster.id, orgId);
                    await load();
                  }}
                >
                  {intl.formatMessage({ id: 'enterprise.org.revoke' })}
                </Button>
              ) : (
                <Button
                  size="small"
                  type="primary"
                  onClick={async () => {
                    await grantClusterAccess(cluster.id, {
                      principal_type: 'org',
                      principal_id: orgId
                    });
                    await load();
                  }}
                >
                  {intl.formatMessage({ id: 'enterprise.org.grant' })}
                </Button>
              );
            }
          }
        ]}
      />
    </Space>
  );
};

const OrganizationsPage: React.FC = () => {
  const intl = useIntl();
  const { message, modal } = App.useApp();
  const [items, setItems] = useState<OrganizationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadend, setLoadend] = useState(false);
  const [search, setSearch] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editing, setEditing] = useState<OrganizationItem | null>(null);
  const [activeOrgId, setActiveOrgId] = useState<number | null>(null);
  const activeOrg = items.find((item) => item.id === activeOrgId);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [form] = Form.useForm();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await queryOrganizations({
        page: 1,
        perPage: 100,
        search: search || undefined,
        with_summary: true
      });
      setItems(res?.items || []);
    } finally {
      setLoading(false);
      setLoadend(true);
    }
  }, [search]);

  useEffect(() => {
    void load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    setDrawerOpen(true);
  };

  const openEdit = (record: OrganizationItem) => {
    setEditing(record);
    form.setFieldsValue(record);
    setDrawerOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    setSubmitting(true);
    try {
      if (editing) {
        await updateOrganization(editing.id, values);
      } else {
        await createOrganization(values);
      }
      setDrawerOpen(false);
      setEditing(null);
      form.resetFields();
      await load();
      message.success(intl.formatMessage({ id: 'common.message.success' }));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (org: OrganizationItem) => {
    modal.confirm({
      title: intl.formatMessage({ id: 'common.button.delete' }),
      content: org.display_name || org.name,
      okButtonProps: { danger: true },
      onOk: async () => {
        setDeleteError(null);
        try {
          await deleteOrganization(org.id);
          await load();
          message.success(intl.formatMessage({ id: 'common.message.success' }));
        } catch (err: any) {
          const formatted = formatOrgDeleteConflict(
            err?.response?.data || err?.data || err
          );
          setDeleteError(
            formatted || intl.formatMessage({ id: 'common.message.failed' })
          );
        }
      }
    });
  };

  const rowActions = [
    {
      label: 'enterprise.org.members',
      key: 'members',
      icon: <IconFont type="icon-user_group" />
    },
    {
      label: 'common.button.edit',
      key: 'edit',
      icon: icons.EditOutlined
    },
    {
      label: 'common.button.delete',
      key: 'delete',
      icon: icons.DeleteOutlined,
      props: { danger: true }
    }
  ];

  return (
    <PageBox total={items.length}>
      <FilterBar
        showSelect={false}
        buttonText={intl.formatMessage({ id: 'common.button.create' })}
        inputHolder={intl.formatMessage({ id: 'common.filter.name' })}
        handleSearch={() => void load()}
        handleInputChange={(e: any) => setSearch(e?.target?.value ?? '')}
        handleClickPrimary={openCreate}
      />

      {deleteError && (
        <Alert
          type="error"
          showIcon
          closable
          onClose={() => setDeleteError(null)}
          title={deleteError}
          style={{ marginBottom: 16 }}
        />
      )}

      <SealTable
        rowKey="id"
        loading={loading}
        loadend={loadend}
        dataSource={items}
        scroll={{ x: true }}
        empty={
          <InventoryEmpty
            loading={loading}
            loadend={loadend}
            dataSource={items}
            image={<IconFont type="icon-org-outlined" />}
            filters={search ? { search } : {}}
            title={intl.formatMessage({
              id: 'menu.accessControl.organizations'
            })}
            onClick={openCreate}
            buttonText={intl.formatMessage({ id: 'common.button.create' })}
          />
        }
        pagination={{
          showSizeChanger: true,
          pageSize: 20,
          total: items.length,
          hideOnSinglePage: true
        }}
        columns={[
          {
            title: intl.formatMessage({ id: 'common.table.name' }),
            dataIndex: 'name',
            hideable: false,
            minWidth: 180,
            render: (name: string, r: OrganizationItem) => (
              <Button
                type="link"
                style={{ paddingInline: 0 }}
                onClick={() => setActiveOrgId(r.id)}
              >
                <AutoTooltip ghost>{r.display_name || name}</AutoTooltip>
              </Button>
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.members' }),
            dataIndex: 'member_count',
            minWidth: 100,
            render: (_: any, r: OrganizationItem) =>
              r.summary?.member_count ?? 0
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.groups' }),
            dataIndex: 'group_count',
            minWidth: 100,
            render: (_: any, r: OrganizationItem) => r.summary?.group_count ?? 0
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.clusters' }),
            dataIndex: 'cluster_count',
            minWidth: 100,
            render: (_: any, r: OrganizationItem) =>
              r.summary?.cluster_count ?? 0
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.models' }),
            dataIndex: 'model_count',
            minWidth: 100,
            render: (_: any, r: OrganizationItem) => r.summary?.model_count ?? 0
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.apiKeys' }),
            dataIndex: 'api_key_count',
            minWidth: 100,
            render: (_: any, r: OrganizationItem) =>
              r.summary?.api_key_count ?? 0
          },
          {
            title: intl.formatMessage({ id: 'common.table.operation' }),
            dataIndex: 'operation',
            key: 'operation',
            hideable: false,
            resizable: false,
            width: 120,
            render: (_: any, record: OrganizationItem) => (
              <DropdownButtons
                items={rowActions as any}
                onSelect={(val) => {
                  if (val === 'members') setActiveOrgId(record.id);
                  else if (val === 'edit') openEdit(record);
                  else if (val === 'delete') handleDelete(record);
                }}
              />
            )
          }
        ]}
      />

      <FormDrawer
        open={drawerOpen}
        width={560}
        title={intl.formatMessage({
          id: editing ? 'common.button.edit' : 'common.button.create'
        })}
        onCancel={() => setDrawerOpen(false)}
        onSubmit={() => void handleSubmit()}
        footer={
          <ModalFooter
            onOk={() => void handleSubmit()}
            onCancel={() => setDrawerOpen(false)}
            loading={submitting}
            style={{
              padding: '16px 24px 8px',
              display: 'flex',
              justifyContent: 'flex-end'
            }}
          />
        }
      >
        <Form form={form} layout="vertical">
          {!editing && (
            <Form.Item
              name="name"
              label={intl.formatMessage({ id: 'common.table.name' })}
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          )}
          <Form.Item
            name="display_name"
            label={intl.formatMessage({ id: 'enterprise.org.displayName' })}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="description"
            label={intl.formatMessage({ id: 'common.table.description' })}
          >
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </FormDrawer>

      <GSDrawer
        open={!!activeOrg}
        width={760}
        title={activeOrg?.display_name || activeOrg?.name}
        onClose={() => setActiveOrgId(null)}
      >
        {activeOrg && (
          <div style={{ paddingInline: 24 }}>
            <Tabs
              key={activeOrg.id}
              className="ais-usage-tabs"
              items={[
                {
                  key: 'overview',
                  label: intl.formatMessage({ id: 'enterprise.org.overview' }),
                  children: (
                    <Descriptions column={2} bordered size="small">
                      <Descriptions.Item label="ID">
                        {activeOrg.id}
                      </Descriptions.Item>
                      <Descriptions.Item
                        label={intl.formatMessage({
                          id: 'enterprise.org.slug'
                        })}
                      >
                        {activeOrg.name}
                      </Descriptions.Item>
                      <Descriptions.Item
                        label={intl.formatMessage({
                          id: 'enterprise.org.members'
                        })}
                      >
                        {activeOrg.summary?.member_count ?? 0}
                      </Descriptions.Item>
                      <Descriptions.Item
                        label={intl.formatMessage({
                          id: 'enterprise.org.groups'
                        })}
                      >
                        {activeOrg.summary?.group_count ?? 0}
                      </Descriptions.Item>
                      <Descriptions.Item
                        label={intl.formatMessage({
                          id: 'enterprise.org.clusters'
                        })}
                      >
                        {activeOrg.summary?.cluster_count ?? 0}
                      </Descriptions.Item>
                      <Descriptions.Item
                        label={intl.formatMessage({
                          id: 'enterprise.org.models'
                        })}
                      >
                        {activeOrg.summary?.model_count ?? 0}
                      </Descriptions.Item>
                      <Descriptions.Item
                        label={intl.formatMessage({
                          id: 'enterprise.org.apiKeys'
                        })}
                      >
                        {activeOrg.summary?.api_key_count ?? 0}
                      </Descriptions.Item>
                    </Descriptions>
                  )
                },
                {
                  key: 'members',
                  label: intl.formatMessage({ id: 'enterprise.org.members' }),
                  children: (
                    <OrganizationMembersPanel
                      orgId={activeOrg.id}
                      onChanged={load}
                    />
                  )
                },
                {
                  key: 'clusters',
                  label: intl.formatMessage({
                    id: 'enterprise.org.clusterAccess'
                  }),
                  children: <ClusterAccessPanel orgId={activeOrg.id} />
                }
              ]}
            />
          </div>
        )}
      </GSDrawer>
    </PageBox>
  );
};

export default OrganizationsPage;
