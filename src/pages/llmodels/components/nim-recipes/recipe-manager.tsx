import { usePaginationStatus } from '@/hooks/use-pagination-status';
import {
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined
} from '@ant-design/icons';
import {
  CommandViewer,
  FormDrawer,
  PageTools,
  Table as SealTable,
  type TableColumnProps
} from '@tokenflash/core-ui';
import { useAccess, useNavigate } from '@umijs/max';
import {
  Alert,
  Button,
  Flex,
  Input,
  Popconfirm,
  Space,
  Tag,
  Typography,
  message
} from 'antd';
import { useEffect, useRef, useState } from 'react';
import { listRecipes, loadRecipe, toggleRecipe } from '../../apis/nim-recipes';
import { useDraftTenant } from '../deployment/use-draft-tenant';
import { RecipeEditor } from './add-recipe-modal';
import { NimDeployDrawer } from './deploy-drawer';
import { NimError } from './deployment';
import { engineName, showError, useNimText } from './shared';
import type { Recipe, RecipeDocument } from './types';

type Panel =
  | { type: 'preview'; doc: RecipeDocument }
  | { type: 'edit'; doc?: RecipeDocument }
  | { type: 'deploy'; record: Recipe };

const table = 'NimRecipes';

export function NimRecipeManager() {
  const t = useNimText();
  const { current: sameTenant, name, orgId, stale } = useDraftTenant();
  const navigate = useNavigate();
  const canManage = !!useAccess().canSeeOrgAdmin;
  const [rows, setRows] = useState<Recipe[]>([]);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const { pagination, setPagination } = usePaginationStatus(table);
  const size = pagination.perPage || 10;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [panel, setPanel] = useState<Panel>();
  const [refresh, setRefresh] = useState(0);
  const request = useRef(0);
  const close = () => setPanel(undefined);
  const show = (next: Panel) => {
    if (sameTenant()) setPanel(next);
  };
  const reload = () => setRefresh((value) => value + 1);

  useEffect(() => {
    if (!canManage || !sameTenant()) return;
    const abort = new AbortController();
    setLoading(true);
    setError('');
    listRecipes(abort.signal)
      .then((data) => {
        if (abort.signal.aborted || !sameTenant()) return;
        if (orgId !== null && orgId !== data.owner_principal_id)
          throw new NimError('stale');
        setRows(
          data.items.filter(
            (item) =>
              !item.temporary && item.owner_principal_id === data.owner_principal_id
          )
        );
      })
      .catch(async (err) => {
        const reason = await showError(err, t);
        if (!abort.signal.aborted) setError(reason);
      })
      .finally(() => {
        if (!abort.signal.aborted) setLoading(false);
      });
    return () => {
      abort.abort();
      request.current++;
    };
  }, [refresh, canManage, t, sameTenant, orgId]);

  const action = async (
    record: Recipe,
    target: 'preview' | 'edit' | 'toggle'
  ) => {
    if (!canManage || loading || !sameTenant()) return;
    const id = ++request.current;
    setLoading(true);
    setError('');
    try {
      if (target === 'toggle') {
        await toggleRecipe(record.id, !record.disabled);
        if (id === request.current && sameTenant()) reload();
        return;
      }
      const doc = await loadRecipe(record.id);
      if (
        doc.id !== record.id ||
        doc.owner_principal_id !== record.owner_principal_id ||
        doc.digest !== record.digest
      )
        throw new NimError('stale');
      if (id === request.current) show({ type: target, doc });
    } catch (err) {
      const reason = await showError(err, t);
      if (id === request.current) setError(reason);
    } finally {
      if (id === request.current) setLoading(false);
    }
  };

  if (stale) return <Alert type="warning" title={t('stale')} showIcon />;
  if (!canManage)
    return <Alert type="info" title={t('noPermission')} showIcon />;
  const filtered = rows.filter((r) =>
    [r.name, r.version, r.description, r.engine, r.digest]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );
  const current = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / size))
  );
  const columns: TableColumnProps[] = [
    {
      title: t('recipe'),
      dataIndex: 'name',
      key: 'name',
      minWidth: 210,
      span: 5,
      hideable: false,
      render: (_: unknown, item: Recipe) => (
        <Flex vertical>
          <Typography.Link onClick={() => action(item, 'preview')}>
            {item.name}
          </Typography.Link>
          {item.description && (
            <Typography.Text type="secondary" ellipsis={{ tooltip: true }}>
              {item.description}
            </Typography.Text>
          )}
        </Flex>
      )
    },
    {
      title: t('version'),
      dataIndex: 'version',
      key: 'version',
      minWidth: 120,
      span: 3
    },
    {
      title: t('engine'),
      dataIndex: 'engine',
      key: 'engine',
      minWidth: 100,
      span: 2,
      render: engineName
    },
    {
      title: 'SHA-256',
      dataIndex: 'digest',
      key: 'digest',
      minWidth: 148,
      span: 3,
      render: (digest: string) => (
        <Typography.Text className="font-mono" copyable={{ text: digest }}>
          {digest.slice(0, 12)}
        </Typography.Text>
      )
    },
    {
      title: t('status'),
      dataIndex: 'disabled',
      key: 'disabled',
      minWidth: 96,
      span: 2,
      render: (off: boolean) => (
        <Tag color={off ? 'default' : 'success'}>
          {off ? t('disabled') : t('published')}
        </Tag>
      )
    },
    {
      title: t('created'),
      dataIndex: 'created_at',
      key: 'created_at',
      minWidth: 170,
      span: 4,
      render: (date: string) => new Date(date).toLocaleString()
    },
    {
      title: t('actions'),
      dataIndex: 'actions',
      key: 'actions',
      minWidth: 234,
      span: 5,
      hideable: false,
      render: (_: unknown, item: Recipe) => (
        <Space size={4}>
          <Button
            size="small"
            type="link"
            disabled={item.disabled || loading}
            onClick={() => show({ type: 'deploy', record: item })}
          >
            {t('common.button.deploy')}
          </Button>
          <Button size="small" type="link" onClick={() => action(item, 'edit')}>
            {t('newVersion')}
          </Button>
          <Popconfirm
            title={item.disabled ? t('enableHint') : t('disableHint')}
            onConfirm={() => action(item, 'toggle')}
          >
            <Button size="small" type="link" danger={!item.disabled}>
              {item.disabled
                ? t('common.button.enable')
                : t('common.button.disable')}
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <>
      <PageTools
        marginTop={0}
        marginBottom={16}
        left={
          <Space>
            <Input
              allowClear
              value={query}
              prefix={<SearchOutlined />}
              placeholder={t('search')}
              style={{ width: 280 }}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
            <Typography.Text type="secondary">
              {name || t('models.recipe.manage.platform')} ·{' '}
              {t('snapshotHint')}
            </Typography.Text>
          </Space>
        }
        right={
          <Space>
            <Button
              aria-label={t('common.button.refresh')}
              icon={<ReloadOutlined />}
              loading={loading}
              onClick={reload}
            />
            <Button
              icon={<PlusOutlined />}
              type="primary"
              onClick={() => show({ type: 'edit' })}
            >
              {t('add')}
            </Button>
          </Space>
        }
      />
      {error && <Alert showIcon type="error" title={error} />}
      <SealTable
        tableName={table}
        rowKey="id"
        columns={columns}
        loading={loading}
        loadend={!loading}
        scroll={{ x: true }}
        dataSource={filtered.slice((current - 1) * size, current * size)}
        pagination={{
          size: 'middle',
          current,
          pageSize: size,
          total: filtered.length,
          showSizeChanger: true,
          hideOnSinglePage: size === 10,
          onChange: (next, nextSize) => {
            setPage(nextSize !== size ? 1 : next);
            if (nextSize) setPagination({ perPage: nextSize });
          }
        }}
      />
      {panel?.type === 'edit' && (
        <RecipeEditor
          initial={panel.doc}
          onCancel={close}
          onPublished={(doc) => {
            if (!sameTenant()) return;
            message.success(t('publishSuccess'));
            setQuery('');
            setPage(1);
            reload();
            setPanel({ type: 'preview', doc });
          }}
        />
      )}
      {panel?.type === 'preview' && (
        <FormDrawer
          open
          width={720}
          title={panel.doc.name + ' · ' + panel.doc.version}
          onCancel={close}
          footer={
            <Flex gap={12} justify="end">
              <Button onClick={close}>{t('common.button.close')}</Button>
              <Button
                onClick={() => show({ type: 'edit', doc: panel.doc })}
              >
                {t('newVersion')}
              </Button>
              <Button
                type="primary"
                disabled={panel.doc.disabled}
                onClick={() => show({ type: 'deploy', record: panel.doc })}
              >
                {t('common.button.deploy')}
              </Button>
            </Flex>
          }
        >
          <Flex vertical gap={16}>
            <Typography.Text>
              {engineName(panel.doc.engine)} ·{' '}
              {panel.doc.disabled ? t('disabled') : t('published')} ·{' '}
              {new Date(panel.doc.created_at).toLocaleString()}
            </Typography.Text>
            <Typography.Text
              copyable={{ text: panel.doc.digest }}
              className="font-mono"
            >
              SHA-256 · {panel.doc.digest}
            </Typography.Text>
            {panel.doc.description && (
              <Typography.Paragraph>
                {panel.doc.description}
              </Typography.Paragraph>
            )}
            <CommandViewer
              code={panel.doc.content}
              copyText={panel.doc.content}
              lang="yaml"
              height={460}
            />
          </Flex>
        </FormDrawer>
      )}
      {panel?.type === 'deploy' && (
        <NimDeployDrawer
          open
          preset={panel.record}
          onCancel={close}
          onSuccess={() => {
            if (!sameTenant()) return;
            message.success(t('submitted'));
            close();
            navigate('/models/deployments');
          }}
        />
      )}
    </>
  );
}
