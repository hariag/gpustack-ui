import { getNativeManagementFetch } from '@/utils/install-fetch';
import { useIntl, useLocation, useNavigate } from '@umijs/max';
import { Alert, Button, Flex, Select, Spin, Typography } from 'antd';
import { createContext, useEffect, useState, type ReactNode } from 'react';
import {
  getCatalog,
  readScopedApiKeyNames,
  readWorkspace,
  scopedApiKeysRequest,
  workspaceChoices,
  type Actor,
  type Scope
} from './contract';

import WorkspaceMyModels from './my-models';
import { MY_MODELS_PATH } from './my-models-contract';

import {
  WORKSPACE_ORGANIZATIONS_PATH as organizationsPath,
  selectOrganizationDestination
} from './navigation';
import WorkspaceSelfUsage from './self-usage';
import { SELF_TOKEN_USAGE_PATH } from './self-usage-contract';
import WorkspaceVisibleClusters from './visible-clusters';
import { VISIBLE_CLUSTERS_PATH } from './visible-clusters-contract';

const keysPaths = ['/access-control/api-keys', '/api-keys'];

export const WorkspacePlatformContext = createContext(false);

function ScopedApiKeys({ id }: { id: number }) {
  const { formatMessage } = useIntl();
  const t = (key: string) => formatMessage({ id: `workspace.${key}` });
  const [rows, setRows] = useState<{ id: number; name: string }[]>();
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      const response = await scopedApiKeysRequest(
        getNativeManagementFetch(),
        id,
        controller.signal
      );
      if (!response.ok) throw new Error('workspace keys unavailable');
      const keys = readScopedApiKeyNames(await response.json(), id);
      if (!controller.signal.aborted) setRows(keys);
    })().catch(() => {
      if (!controller.signal.aborted) setError(true);
    });
    return () => controller.abort();
  }, [id, revision]);
  return (
    <section style={{ padding: 'var(--ant-padding)' }}>
      <Typography.Title level={2}>{t('keys')}</Typography.Title>
      <Typography.Paragraph>{t('readOnly')}</Typography.Paragraph>
      {error ? (
        <Alert
          type="error"
          showIcon
          title={t('unavailable')}
          action={
            <Button
              onClick={() => {
                setError(false);
                setRows(undefined);
                setRevision(revision + 1);
              }}
            >
              {t('retry')}
            </Button>
          }
        />
      ) : !rows ? (
        <div role="status">
          <Spin />
        </div>
      ) : rows.length ? (
        <ul>
          {rows.map((key) => (
            <li key={key.id}>{key.name}</li>
          ))}
        </ul>
      ) : (
        <Typography.Paragraph>{t('emptyKeys')}</Typography.Paragraph>
      )}
    </section>
  );
}

export default function GlobalWorkspace({
  actor,
  allowPlatform,
  onLogout,
  onNavigationScope,
  children
}: {
  actor: Actor;
  allowPlatform: boolean;
  onLogout: () => void;
  onNavigationScope: (scope: string) => void;
  children: ReactNode;
}) {
  const { formatMessage } = useIntl();
  const location = useLocation();
  const navigate = useNavigate();
  const t = (key: string) => formatMessage({ id: `workspace.${key}` });
  const key = `gpustack.ossWorkspace.v1.${actor.id}`;
  const [requested, setRequested] = useState(() =>
    readWorkspace(
      { getItem: (name) => window.sessionStorage.getItem(name) },
      key
    )
  );
  const [catalog, setCatalog] = useState<unknown>();
  const [catalogError, setCatalogError] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    getCatalog(getNativeManagementFetch(), controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setCatalog(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setCatalogError(true);
      });
    return () => controller.abort();
  }, [revision]);
  let options: Scope[] = [];
  let invalid = false;
  if (catalog !== undefined) {
    try {
      options = workspaceChoices(
        catalog,
        { ...actor, is_admin: actor.is_admin && allowPlatform },
        t('personal'),
        t('platform')
      );
    } catch {
      invalid = true;
    }
  }
  const active = options.find((option) => option.value === requested);
  const workbenchPath = (scope: Scope) =>
    scope.value === 'personal'
      ? `${organizationsPath}/personal/overview`
      : scope.value === 'platform'
        ? organizationsPath
        : `${organizationsPath}/${scope.id}/overview`;
  const navigationScope = active
    ? active.value === 'platform'
      ? 'platform'
      : workbenchPath(active)
    : '';
  useEffect(() => {
    onNavigationScope(navigationScope);
    return () => onNavigationScope('');
  }, [navigationScope, onNavigationScope]);
  const root = location.pathname.replace(/\/$/, '');
  const onWorkbench =
    root === organizationsPath || root.startsWith(`${organizationsPath}/`);
  const select = (next: string) => {
    const choice = options.find((option) => option.value === next);
    if (!choice) return;
    setRequested(next);
    if (onWorkbench) {
      navigate(
        selectOrganizationDestination(
          root,
          active?.value.startsWith('org:') ? active.id : undefined,
          choice.value.startsWith('org:') ? choice.id : undefined,
          workbenchPath(choice)
        )
      );
    }
    try {
      sessionStorage.setItem(key, next);
    } catch {
      /* private browsing */
    }
  };
  const retry = () => {
    setCatalog(undefined);
    setCatalogError(false);
    setRevision(revision + 1);
  };
  const showWorkbench =
    active &&
    onWorkbench &&
    (root === workbenchPath(active) ||
      (active.value.startsWith('org:') &&
        root === `${organizationsPath}/${active.id}/members`));
  return (
    <>
      <Flex
        align="center"
        gap="small"
        wrap="wrap"
        style={{ padding: 'var(--ant-padding-sm) var(--ant-padding)' }}
        component="header"
      >
        <Typography.Text strong id="oss-workspace-label">
          {t('switch')}
        </Typography.Text>
        <Select
          aria-labelledby="oss-workspace-label"
          value={active?.value}
          options={options}
          placeholder={t('choose')}
          disabled={!options.length}
          onChange={select}
          style={{ width: 'min(240px, 100%)' }}
        />
        {active && active.value !== 'platform' && (
          <>
            <Button type="link" onClick={() => navigate(SELF_TOKEN_USAGE_PATH)}>
              {t('selfUsage')}
            </Button>
            <Button type="link" onClick={() => navigate(VISIBLE_CLUSTERS_PATH)}>
              {t('visibleClusters')}
            </Button>
            <Button type="link" onClick={() => navigate(MY_MODELS_PATH)}>
              {t('myModels')}
            </Button>
            <Button type="link" onClick={() => navigate(workbenchPath(active))}>
              {t('workbench')}
            </Button>
            <Button type="link" onClick={() => navigate('/api-keys')}>
              {t('keys')}
            </Button>
          </>
        )}
        <Button
          size="small"
          type="text"
          style={{ marginInlineStart: 'auto' }}
          onClick={onLogout}
        >
          {t('logout')}
        </Button>
      </Flex>
      <div
        style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto' }}
        key={active?.value ?? 'blocked'}
      >
        {catalogError || invalid ? (
          <Alert
            type="error"
            showIcon
            title={t('unavailable')}
            action={<Button onClick={retry}>{t('retry')}</Button>}
          />
        ) : catalog === undefined ? (
          <div role="status">
            <Spin />
          </div>
        ) : !active ? (
          <Alert type="warning" showIcon title={t('removed')} />
        ) : active.value === 'platform' || showWorkbench ? (
          <WorkspacePlatformContext.Provider
            value={active.value === 'platform'}
          >
            {children}
          </WorkspacePlatformContext.Provider>
        ) : active.id && root === MY_MODELS_PATH ? (
          <WorkspaceMyModels key={active.id} principalId={active.id} />
        ) : active.id && root === VISIBLE_CLUSTERS_PATH ? (
          <WorkspaceVisibleClusters key={active.id} principalId={active.id} />
        ) : active.id && root === SELF_TOKEN_USAGE_PATH ? (
          <WorkspaceSelfUsage key={active.id} principalId={active.id} />
        ) : keysPaths.includes(root) && active.id ? (
          <ScopedApiKeys id={active.id} />
        ) : (
          <Alert
            type="info"
            showIcon
            title={t('unsupported')}
            description={t('noFallback')}
          />
        )}
      </div>
    </>
  );
}
