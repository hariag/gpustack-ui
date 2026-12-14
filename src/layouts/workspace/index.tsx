import { getNativeManagementFetch } from '@/utils/install-fetch';
import { useIntl, useLocation, useNavigate } from '@umijs/max';
import { Alert, Button, Flex, Select, Spin, Typography } from 'antd';
import {
  createContext,
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode
} from 'react';
import { flushSync } from 'react-dom';
import {
  readScopedApiKeyNames,
  readWorkspace,
  scopedApiKeysRequest,
  workspaceChoices,
  type Actor,
  type Scope
} from './contract';

import WorkspaceDeploymentSummary from './deployment-summary';
import {
  resolveDeploymentSummaryAccess,
  WORKSPACE_DEPLOYMENTS_PATH
} from './deployment-summary-contract';
import WorkspaceMyModels from './my-models';
import { MY_MODELS_PATH } from './my-models-contract';

import {
  WORKSPACE_ORGANIZATIONS_PATH as organizationsPath,
  selectOrganizationDestination
} from './navigation';
import WorkspacePlaygroundLabPanel from './playground-lab';
import {
  resolvePlaygroundLabAuthority,
  WORKSPACE_PLAYGROUND_LAB_PATH
} from './playground-lab-access';
import type { LabTransport } from './playground-lab-contract';
import { selectWorkspacePlaygroundEntry } from './playground-lab-entry';
import {
  forgetActorSubmissions,
  recoveryStorage
} from './playground-lab-recovery';
import WorkspaceSelfUsage from './self-usage';
import { SELF_TOKEN_USAGE_PATH } from './self-usage-contract';
import { useWorkspaceQualification } from './use-workspace-qualification';
import WorkspaceVisibleClusters from './visible-clusters';
import { VISIBLE_CLUSTERS_PATH } from './visible-clusters-contract';

const keysPaths = ['/access-control/api-keys', '/api-keys'];
// Resolve lazily after the root has captured the unmodified same-origin fetch.
const workspacePlaygroundTransport: LabTransport = (path, init) =>
  getNativeManagementFetch()(path, init);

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
  onNavigationScope: (scope: string, deploymentSummaryVisible: boolean) => void;
  children: ReactNode;
}) {
  const { formatMessage } = useIntl();
  const location = useLocation();
  const navigate = useNavigate();
  const t = (key: string, values?: Record<string, number>) =>
    formatMessage({ id: `workspace.${key}` }, values);
  const key = `gpustack.ossWorkspace.v1.${actor.id}`;
  const [requested, setRequested] = useState(() =>
    readWorkspace(
      { getItem: (name) => window.sessionStorage.getItem(name) },
      key
    )
  );
  const [leaving, setLeaving] = useState(false);
  const scopeBodyRef = useRef<HTMLDivElement>(null);
  const scopeStatusRef = useRef<HTMLDivElement>(null);
  const scopeRefreshRef = useRef<HTMLButtonElement>(null);
  const rememberedHeading = useRef<string>();
  const beforeInvalidate = useCallback(() => {
    const focus = document.activeElement;
    const isHeading = focus && /^H[1-6]$/.test(focus.tagName);
    const isLabFocus = focus?.closest('[data-workspace-playground-lab]');
    if (
      focus &&
      scopeBodyRef.current?.contains(focus) &&
      (isHeading || isLabFocus)
    ) {
      rememberedHeading.current = isHeading
        ? focus.tagName.toLowerCase()
        : 'h2';
      scopeStatusRef.current?.focus();
    }
  }, []);
  const { state: qualification, refresh } = useWorkspaceQualification(
    actor.id,
    beforeInvalidate
  );
  let options: Scope[] = [];
  let invalid = false;
  if (qualification.kind === 'ready') {
    try {
      options = workspaceChoices(
        qualification.catalog.payload,
        {
          ...actor,
          is_admin:
            actor.is_admin && allowPlatform && qualification.catalog.isAdmin
        },
        t('personal'),
        t('platform')
      );
    } catch {
      invalid = true;
    }
  }
  const active = options.find((option) => option.value === requested);
  const playgroundEntry = selectWorkspacePlaygroundEntry({
    workbench: process.env.ENABLE_OSS_ORGANIZATION_WORKBENCH,
    enterprise: process.env.ENABLE_ENTERPRISE,
    dedicatedIngress:
      process.env.ENABLE_OSS_WORKSPACE_PLAYGROUND_DEDICATED_INGRESS,
    submissionRecovery:
      process.env.ENABLE_OSS_WORKSPACE_PLAYGROUND_SUBMISSION_RECOVERY,
    lab: process.env.ENABLE_OSS_WORKSPACE_PLAYGROUND_LAB,
    labStreaming: process.env.ENABLE_OSS_WORKSPACE_PLAYGROUND_STREAM,
    protocol:
      typeof window === 'undefined' ? undefined : window.location.protocol
  });
  const playgroundLabAuthority = resolvePlaygroundLabAuthority(
    !leaving && playgroundEntry !== undefined && qualification.kind === 'ready',
    active,
    actor.id,
    qualification.generation
  );
  const deploymentAccess = resolveDeploymentSummaryAccess(
    active,
    actor.is_admin &&
      allowPlatform &&
      qualification.kind === 'ready' &&
      qualification.catalog.isAdmin
  );
  const deploymentSummaryVisible = !!deploymentAccess;
  useEffect(() => {
    const level = rememberedHeading.current;
    if (!level || qualification.kind === 'loading') return;
    rememberedHeading.current = undefined;
    if (document.activeElement !== scopeStatusRef.current) return;
    const body = scopeBodyRef.current;
    const heading =
      active &&
      (body?.querySelector<HTMLElement>(level) ??
        body?.querySelector<HTMLElement>('h1, h2, h3, h4, h5, h6'));
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
      heading.focus();
    } else {
      scopeRefreshRef.current?.focus();
    }
  }, [active, qualification.kind]);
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
    onNavigationScope(navigationScope, deploymentSummaryVisible);
    return () => onNavigationScope('', false);
  }, [navigationScope, deploymentSummaryVisible, onNavigationScope]);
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
          value={active?.value ?? null}
          options={options}
          placeholder={t('choose')}
          aria-disabled={!options.length}
          onChange={(value) => value && select(value)}
          style={{ width: 'min(240px, 100%)' }}
        />
        <Button
          type="text"
          ref={scopeRefreshRef}
          onClick={refresh}
          aria-disabled={qualification.kind === 'loading'}
        >
          {t('refreshWorkspaces')}
        </Button>
        {active && active.value !== 'platform' && (
          <>
            {deploymentSummaryVisible && (
              <Button
                type="link"
                onClick={() => navigate(WORKSPACE_DEPLOYMENTS_PATH)}
              >
                {t('deploymentsNav')}
              </Button>
            )}
            {playgroundLabAuthority && (
              <Button
                type="link"
                onClick={() => navigate(WORKSPACE_PLAYGROUND_LAB_PATH)}
              >
                {t('playgroundLabNav')}
              </Button>
            )}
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
          onClick={() => {
            if (playgroundEntry === 'dedicated-recovery') {
              flushSync(() => setLeaving(true));
              try {
                forgetActorSubmissions(recoveryStorage, actor.id);
              } catch {
                // Browser storage must never obstruct logout.
              }
            }
            onLogout();
          }}
        >
          {t('logout')}
        </Button>
      </Flex>
      <div role="status" aria-atomic="true" ref={scopeStatusRef} tabIndex={-1}>
        {qualification.kind === 'loading' ? t('qualifying') : ''}
      </div>
      <div
        ref={scopeBodyRef}
        style={{ flex: '1 1 auto', minHeight: 0, overflow: 'auto' }}
      >
        <Fragment
          key={`${qualification.generation}:${active?.value ?? 'blocked'}`}
        >
          {qualification.kind === 'blocked' ? (
            <Alert type="warning" showIcon title={t('sessionChanged')} />
          ) : qualification.kind === 'error' || invalid ? (
            <Alert
              type="error"
              showIcon
              title={t('unavailable')}
              action={<Button onClick={refresh}>{t('retry')}</Button>}
            />
          ) : qualification.kind === 'loading' ? null : !active ? (
            <Alert type="warning" showIcon title={t('removed')} />
          ) : active.value === 'platform' || showWorkbench ? (
            <WorkspacePlatformContext.Provider
              value={active.value === 'platform'}
            >
              {children}
            </WorkspacePlatformContext.Provider>
          ) : playgroundEntry &&
            playgroundLabAuthority &&
            root === WORKSPACE_PLAYGROUND_LAB_PATH ? (
            <WorkspacePlaygroundLabPanel
              authority={playgroundLabAuthority}
              t={t}
              transport={workspacePlaygroundTransport}
              entry={playgroundEntry}
            />
          ) : deploymentAccess && root === WORKSPACE_DEPLOYMENTS_PATH ? (
            <WorkspaceDeploymentSummary
              organizationId={deploymentAccess.organizationId}
            />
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
        </Fragment>
      </div>
    </>
  );
}
