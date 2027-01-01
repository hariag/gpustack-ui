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
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  TeamOutlined
} from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import {
  Button,
  Drawer,
  Form,
  Input,
  Modal,
  Popconfirm,
  Select,
  Space,
  Table,
  Tag,
  Typography,
  message
} from 'antd';
import { useEffect, useState } from 'react';

const UserGroupsPage: React.FC = () => {
  const intl = useIntl();
  const [items, setItems] = useState<UserGroupItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<UserGroupItem | null>(null);
  const [activeGroup, setActiveGroup] = useState<UserGroupItem | null>(null);
  const [members, setMembers] = useState<UserGroupMember[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<number>();
  const [form] = Form.useForm();

  const load = async () => {
    setLoading(true);
    try {
      const res = await queryUserGroups({ page: 1, perPage: 100 });
      setItems(res?.items || []);
    } finally {
      setLoading(false);
    }
  };

  const loadMembers = async (groupId: number) => {
    const [m, u] = await Promise.all([
      queryGroupMembers(groupId),
      queryUserDirectory({ page: 1, perPage: 100 }).catch(() => ({ items: [] }))
    ]);
    setMembers(Array.isArray(m) ? m : []);
    setUsers(u?.items || []);
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (activeGroup) {
      loadMembers(activeGroup.id);
    }
  }, [activeGroup]);

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editing) {
      await updateUserGroup(editing.id, values);
    } else {
      await createUserGroup(values);
    }
    setModalOpen(false);
    setEditing(null);
    form.resetFields();
    await load();
    message.success(intl.formatMessage({ id: 'common.message.success' }));
  };

  return (
    <div style={{ padding: 24 }}>
      <Space
        style={{
          width: '100%',
          justifyContent: 'space-between',
          marginBottom: 16
        }}
      >
        <Typography.Title level={4} style={{ margin: 0 }}>
          {intl.formatMessage({ id: 'menu.accessControl.groups' })}
        </Typography.Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditing(null);
            form.resetFields();
            setModalOpen(true);
          }}
        >
          {intl.formatMessage({ id: 'common.button.create' })}
        </Button>
      </Space>

      <Table
        rowKey="id"
        loading={loading}
        dataSource={items}
        columns={[
          {
            title: intl.formatMessage({ id: 'common.table.name' }),
            dataIndex: 'name',
            render: (name, r) => (
              <Button type="link" onClick={() => setActiveGroup(r)}>
                {r.display_name || name}
              </Button>
            )
          },
          {
            title: intl.formatMessage({ id: 'common.table.description' }),
            dataIndex: 'description'
          },
          {
            title: intl.formatMessage({ id: 'enterprise.org.members' }),
            dataIndex: 'member_count',
            render: (v) => v ?? 0
          },
          {
            title: intl.formatMessage({ id: 'common.table.operation' }),
            render: (_, record) => (
              <Space>
                <Button
                  size="small"
                  icon={<TeamOutlined />}
                  onClick={() => setActiveGroup(record)}
                />
                <Button
                  size="small"
                  icon={<EditOutlined />}
                  onClick={() => {
                    setEditing(record);
                    form.setFieldsValue(record);
                    setModalOpen(true);
                  }}
                />
                <Popconfirm
                  title={intl.formatMessage({ id: 'common.button.delete' })}
                  onConfirm={async () => {
                    await deleteUserGroup(record.id);
                    await load();
                  }}
                >
                  <Button size="small" danger icon={<DeleteOutlined />} />
                </Popconfirm>
              </Space>
            )
          }
        ]}
      />

      <Modal
        open={modalOpen}
        title={intl.formatMessage({
          id: editing ? 'common.button.edit' : 'common.button.create'
        })}
        onCancel={() => setModalOpen(false)}
        onOk={handleSubmit}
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
      </Modal>

      <Drawer
        open={!!activeGroup}
        width={640}
        title={activeGroup?.display_name || activeGroup?.name}
        onClose={() => setActiveGroup(null)}
      >
        {activeGroup && (
          <Space direction="vertical" style={{ width: '100%' }} size={12}>
            <Space>
              <Select
                showSearch
                optionFilterProp="label"
                style={{ width: 260 }}
                value={selectedUser}
                onChange={setSelectedUser}
                options={users.map((u: any) => ({
                  value: u.id,
                  label: u.full_name ? `${u.username} (${u.full_name})` : u.username
                }))}
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={async () => {
                  if (!selectedUser) return;
                  await addGroupMember(activeGroup.id, selectedUser);
                  setSelectedUser(undefined);
                  await loadMembers(activeGroup.id);
                }}
              >
                {intl.formatMessage({ id: 'common.button.add' })}
              </Button>
            </Space>
            <Table
              rowKey={(r) => `${r.user_id}-${r.source || 'local'}`}
              size="small"
              dataSource={members}
              pagination={false}
              columns={[
                {
                  title: intl.formatMessage({ id: 'common.table.name' }),
                  render: (_, r) => r.full_name || r.username || `#${r.user_id}`
                },
                {
                  title: intl.formatMessage({ id: 'enterprise.org.source' }),
                  dataIndex: 'source',
                  render: (src) => (
                    <Tag color={src && src !== 'local' ? 'blue' : 'default'}>
                      {src || 'local'}
                    </Tag>
                  )
                },
                {
                  title: intl.formatMessage({ id: 'common.table.operation' }),
                  width: 80,
                  render: (_, r) =>
                    r.source && r.source !== 'local' ? null : (
                      <Popconfirm
                        title={intl.formatMessage({
                          id: 'common.button.delete'
                        })}
                        onConfirm={async () => {
                          await removeGroupMember(activeGroup.id, r.user_id);
                          await loadMembers(activeGroup.id);
                        }}
                      >
                        <Button
                          size="small"
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                        />
                      </Popconfirm>
                    )
                }
              ]}
            />
          </Space>
        )}
      </Drawer>
    </div>
  );
};

export default UserGroupsPage;
