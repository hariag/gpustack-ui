import InventoryEmpty from '@/pages/_components/inventory-empty';
import PageBox from '@/pages/_components/page-box';
import {
  addGroupMember,
  createUserGroup,
  deleteUserGroup,
  queryGroupMembers,
  queryUserDirectory,
  queryUserGroups,
  removeGroupMember,
  updateUserGroup,
  type UserGroupItem,
  type UserGroupMember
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
  ThemeTag,
  icons
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { App, Button, Form, Input, Popconfirm, Select, Space } from 'antd';
import React, { useCallback, useEffect, useRef, useState } from 'react';

const UserGroupsPage: React.FC = () => {
  const intl = useIntl();
  const { message, modal } = App.useApp();
  const [items, setItems] = useState<UserGroupItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadend, setLoadend] = useState(false);
  const [search, setSearch] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editing, setEditing] = useState<UserGroupItem | null>(null);
  const [activeGroup, setActiveGroup] = useState<UserGroupItem | null>(null);
  const [members, setMembers] = useState<UserGroupMember[]>([]);
  const [memberLoading, setMemberLoading] = useState(false);
  const memberRevision = useRef(0);
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<number>();
  const [adding, setAdding] = useState(false);
  const [form] = Form.useForm();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await queryUserGroups({
        page: 1,
        perPage: 100,
        search: search || undefined
      });
      setItems(res?.items || []);
    } finally {
      setLoading(false);
      setLoadend(true);
    }
  }, [search]);

  const loadMembers = useCallback(
    async (groupId: number) => {
      const revision = ++memberRevision.current;
      setMemberLoading(true);
      try {
        const [m, u] = await Promise.all([
          queryGroupMembers(groupId),
          queryUserDirectory({ page: 1, perPage: 100 })
        ]);
        if (revision !== memberRevision.current) return;
        setMembers(Array.isArray(m) ? m : []);
        setUsers(u?.items || []);
      } catch {
        if (revision === memberRevision.current)
          message.error(intl.formatMessage({ id: 'common.message.failed' }));
      } finally {
        if (revision === memberRevision.current) setMemberLoading(false);
      }
    },
    [message, intl]
  );

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    setSelectedUser(undefined);
    setMembers([]);
    setUsers([]);
    if (activeGroup) {
      void loadMembers(activeGroup.id);
    }
    return () => {
      ++memberRevision.current;
    };
  }, [activeGroup, loadMembers]);

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    setDrawerOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    setSubmitting(true);
    try {
      const payload = {
        name: values.name,
        description: values.description ? values.description : null
      };
      if (editing) {
        await updateUserGroup(editing.id, payload);
      } else {
        await createUserGroup(payload);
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

  const handleDelete = (record: UserGroupItem) => {
    modal.confirm({
      title: intl.formatMessage({ id: 'common.button.delete' }),
      content: record.display_name || record.name,
      okButtonProps: { danger: true },
      onOk: async () => {
        await deleteUserGroup(record.id);
        await load();
        message.success(intl.formatMessage({ id: 'common.message.success' }));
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
            image={<IconFont type="icon-user_group" />}
            filters={search ? { search } : {}}
            title={intl.formatMessage({ id: 'menu.accessControl.groups' })}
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
            render: (name: string, r: UserGroupItem) => (
              <Button
                type="link"
                style={{ paddingInline: 0 }}
                onClick={() => setActiveGroup(r)}
              >
                <AutoTooltip ghost>{r.display_name || name}</AutoTooltip>
              </Button>
            )
          },
          {
            title: intl.formatMessage({ id: 'common.table.description' }),
            dataIndex: 'description',
            minWidth: 200,
            render: (v: string) => <AutoTooltip ghost>{v || '-'}</AutoTooltip>
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.members' }),
            dataIndex: 'member_count',
            minWidth: 100,
            render: (v: number) => v ?? 0
          },
          {
            title: intl.formatMessage({ id: 'common.table.operation' }),
            dataIndex: 'operation',
            key: 'operation',
            hideable: false,
            resizable: false,
            width: 120,
            render: (_: any, record: UserGroupItem) => (
              <DropdownButtons
                items={rowActions as any}
                onSelect={(val) => {
                  if (val === 'members') setActiveGroup(record);
                  else if (val === 'edit') {
                    setEditing(record);
                    form.setFieldsValue(record);
                    setDrawerOpen(true);
                  } else if (val === 'delete') handleDelete(record);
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
          <Form.Item
            name="name"
            label={intl.formatMessage({ id: 'common.table.name' })}
            rules={[{ required: true }]}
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
        open={!!activeGroup}
        width={640}
        title={activeGroup?.display_name || activeGroup?.name}
        onClose={() => setActiveGroup(null)}
      >
        {activeGroup && (
          <div style={{ paddingInline: 24 }}>
            <Space orientation="vertical" style={{ width: '100%' }} size={16}>
              <Space>
                <Select
                  showSearch
                  optionFilterProp="label"
                  style={{ width: 260 }}
                  placeholder={intl.formatMessage({
                    id: 'enterprise.org.selectUser'
                  })}
                  value={selectedUser}
                  allowClear
                  disabled={adding}
                  onChange={setSelectedUser}
                  options={users
                    .filter(
                      (user) => !members.some((m) => m.user_id === user.id)
                    )
                    .map((u: any) => ({
                      value: u.id,
                      label: u.username || u.name
                    }))}
                />
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  disabled={!selectedUser}
                  loading={adding}
                  onClick={async () => {
                    if (!selectedUser || adding) return;
                    setAdding(true);
                    try {
                      await addGroupMember(activeGroup.id, selectedUser);
                      setSelectedUser(undefined);
                      await Promise.all([loadMembers(activeGroup.id), load()]);
                    } finally {
                      setAdding(false);
                    }
                  }}
                >
                  {intl.formatMessage({ id: 'common.button.add' })}
                </Button>
              </Space>
              <SealTable
                loading={memberLoading}
                rowKey="user_id"
                dataSource={members}
                pagination={{ hideOnSinglePage: true, pageSize: 100 }}
                columns={[
                  {
                    title: intl.formatMessage({ id: 'common.table.name' }),
                    dataIndex: 'username',
                    render: (_: any, r: UserGroupMember) => (
                      <AutoTooltip ghost>
                        {r.full_name || r.username || `#${r.user_id}`}
                      </AutoTooltip>
                    )
                  },
                  {
                    title: intl.formatMessage({ id: 'enterprise.org.source' }),
                    dataIndex: 'source',
                    render: (s: string) =>
                      s && s !== 'manual' ? (
                        <ThemeTag color="purple">{s}</ThemeTag>
                      ) : (
                        <ThemeTag>
                          {intl.formatMessage({ id: 'enterprise.org.manual' })}
                        </ThemeTag>
                      )
                  },
                  {
                    title: intl.formatMessage({ id: 'common.table.operation' }),
                    dataIndex: 'operation',
                    width: 80,
                    render: (_: any, r: UserGroupMember) =>
                      r.source && r.source !== 'manual' ? null : (
                        <Popconfirm
                          title={intl.formatMessage({
                            id: 'common.button.delete'
                          })}
                          onConfirm={async () => {
                            await removeGroupMember(activeGroup.id, r.user_id);
                            await loadMembers(activeGroup.id);
                            await load();
                          }}
                        >
                          <Button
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
          </div>
        )}
      </GSDrawer>
    </PageBox>
  );
};

export default UserGroupsPage;
