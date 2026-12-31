import { currentOrganizationIdAtom } from '@/atoms/user';
import PageBox, { HeaderRight } from '@/pages/_components/page-box';
import {
  ApartmentOutlined,
  ReloadOutlined,
  UserOutlined
} from '@ant-design/icons';
import { useLocation, useModel, useSearchParams } from '@umijs/max';
import { Alert, Button, Flex, Skeleton, Tabs } from 'antd';
import { useAtomValue } from 'jotai';
import { useState } from 'react';
import Catalog from './components/catalog';
import Clients from './components/clients';
import History from './components/history';
import NvidiaRecipes from './components/nvidia-recipes';
import ServiceDrawer from './components/service-drawer';
import Tools from './components/tools';
import { workspaceKey } from './config/access';
import type { McpCatalogItem, McpTool, McpWorkspace } from './config/types';
import ManageAccess from './forms/manage';
import { useMcpText, useWorkspace } from './hooks/use-mcp';
import styles from './index.module.less';

type Panel = { service: string } | { manage: McpTool };

function Workspace({
  data,
  refresh,
  personalView
}: {
  data: McpWorkspace;
  refresh: () => void;
  personalView: boolean;
}) {
  const { t } = useMcpText();
  const [search, setSearch] = useSearchParams();
  const [panel, setPanel] = useState<Panel>();
  const [receipt, setReceipt] = useState<string>();
  const manage = data.can_manage && !personalView;
  const onManage = manage
    ? (tool: McpTool) => setPanel({ manage: tool })
    : undefined;
  const onClose = () => setPanel(undefined);
  const onView = (item: McpCatalogItem) => setPanel({ service: item.slug });
  const service =
    panel && 'service' in panel
      ? data.catalog.find((item) => item.slug === panel.service)
      : undefined;
  const cards = [
    {
      key: 'catalog',
      title: 'catalog',
      count: data.catalog.length,
      children: (
        <Catalog
          data={data}
          onView={onView}
          onManage={onManage}
          onRecipes={(product) => navigate('recipes', undefined, product)}
        />
      )
    },
    {
      key: 'tools',
      title: manage ? 'connections' : 'tools',
      count: data.tools.length,
      children: (
        <Tools
          data={data}
          onView={onView}
          onManage={onManage}
          onClients={() => navigate('clients')}
        />
      )
    },
    {
      key: 'clients',
      title: 'clients',
      children: <Clients data={data} onRefresh={refresh} />
    },
    {
      key: 'history',
      title: 'history',
      children: <History data={data} receipt={receipt} />
    },
    {
      key: 'recipes',
      title: 'recipes',
      children: (
        <NvidiaRecipes initialProduct={search.get('product') || undefined} />
      )
    }
  ];
  const order = personalView
    ? ['tools', 'catalog', 'recipes', 'clients', 'history']
    : ['catalog', 'recipes', 'tools', 'clients', 'history'];
  const visible = cards.sort(
    (left, right) => order.indexOf(left.key) - order.indexOf(right.key)
  );
  const current =
    visible.find((item) => item.key === search.get('tab'))?.key ||
    visible[0].key;
  function navigate(tab: string, id?: string, product?: string) {
    setReceipt(id);
    const next = new URLSearchParams(search);
    next.set('tab', tab);
    if (product) next.set('product', product);
    else next.delete('product');
    setSearch(next);
    onClose();
    void refresh();
  }
  return (
    <>
      <Tabs
        className={styles.tabs}
        activeKey={current}
        onChange={(tab) => navigate(tab)}
        destroyOnHidden
        items={visible.map(({ key, title, count, children }) => ({
          key,
          children,
          label: (
            <Flex align="center" gap={8}>
              {t(title)}
              {count != null && <span className={styles.count}>{count}</span>}
            </Flex>
          )
        }))}
      />
      {service && (
        <ServiceDrawer
          item={service}
          data={data}
          onHistory={(id) => navigate('history', id)}
          onManage={onManage}
          onClose={onClose}
          onRefresh={refresh}
        />
      )}
      {panel && 'manage' in panel && manage && (
        <ManageAccess
          data={data}
          tool={panel.manage}
          onClose={onClose}
          onSaved={() => {
            onClose();
            void refresh();
          }}
        />
      )}
    </>
  );
}

function McpPage({ personalView }: { personalView: boolean }) {
  const { t } = useMcpText();
  const { data, error, loading, refresh } = useWorkspace();
  return (
    <PageBox>
      <HeaderRight>
        <Flex align="center" gap={16}>
          {data && (
            <Flex align="center" gap={8} className={styles.scope}>
              {data.personal ? <UserOutlined /> : <ApartmentOutlined />}
              {t(data.personal ? 'personal' : 'workspace', {
                id: data.scope_id
              })}
              <span className={styles.muted}>
                · {t('actor')} #{data.actor_id}
              </span>
            </Flex>
          )}
          <Button
            size="middle"
            loading={loading}
            icon={<ReloadOutlined />}
            onClick={() => void refresh()}
          >
            {t('refresh')}
          </Button>
        </Flex>
      </HeaderRight>
      {error ? (
        <Alert
          type="error"
          showIcon
          title={t(error)}
          action={<Button onClick={() => void refresh()}>{t('retry')}</Button>}
        />
      ) : data ? (
        <Workspace
          key={workspaceKey(data)}
          data={data}
          refresh={refresh}
          personalView={personalView}
        />
      ) : (
        <Skeleton active paragraph={{ rows: 8 }} />
      )}
    </PageBox>
  );
}

export default function MCP() {
  const { initialState } = useModel('@@initialState');
  const org = useAtomValue(currentOrganizationIdAtom);
  const { pathname } = useLocation();
  const personalView = pathname.startsWith('/access-control/');
  return (
    <McpPage
      key={[initialState?.currentUser?.id, org, pathname].join(':')}
      personalView={personalView}
    />
  );
}
