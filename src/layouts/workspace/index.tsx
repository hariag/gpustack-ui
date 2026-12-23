import { getNativeManagementFetch } from '@/utils/install-fetch';
import { useIntl, useLocation, useNavigate } from '@umijs/max';
import { Alert, Button, Flex, Select, Typography } from 'antd';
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
  readWorkspace,
  workspaceChoices,
  type Actor,
  type Scope
} from './contract';

import {
  resolveDeploymentSummaryAccess,
  WORKSPACE_DEPLOYMENTS_PATH
} from './deployment-summary-contract';
import { MY_MODELS_PATH } from './my-models-contract';

import {
  WORKSPACE_ORGANIZATIONS_PATH as organizationsPath,
  selectWorkspaceDestination
} from './navigation';
import { WorkspaceOwnerContext } from './owner-write';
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
import ProtectedPlayground, {
  useProtectedCatalog
} from './protected-playground';
import { resolveProtectedAuthority } from './protected-playground-contract';
import { ProtectedPlaygroundNavigation } from './protected-playground-navigation';
import ScopedApiKeys from './scoped-api-keys';
import { canListManagedWorkspaceClusters } from './scoped-resource-contract';
import { SELF_TOKEN_USAGE_PATH } from './self-usage-contract';
import { canReadOrganizationUsage } from './usage-ledger-contract';
import { useWorkspaceQualification } from './use-workspace-qualification';
import { VISIBLE_CLUSTERS_PATH } from './visible-clusters-contract';
import WorkspaceResources from './workspace-resources';
import WorkspaceUsage from './workspace-usage';

const keysPaths = ['/access-control/api-keys', '/api-keys'];
// Resolve lazily after the root has captured the unmodified same-origin fetch.
const workspacePlaygroundTransport: LabTransport = (path, init) =>
  getNativeManagementFetch()(path, init);

export const WorkspacePlatformContext = createContext(false);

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
  children: ReactNode | ((platform: boolean) => ReactNode);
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
            actor.is_admin &&
            allowPlatform &&
            qualification.kind === 'ready' &&
            qualification.catalog.isAdmin
        },
        t('personal'),
        t('platform')
      );
    } catch {
      invalid = true;
    }
  }
  const active = leaving
    ? undefined
    : options.find((option) => option.value === requested);
  const ownerScope =
    active?.id && active.value === `org:${active.id}` && active.role === 'owner'
      ? { actorId: actor.id, organizationId: active.id }
      : undefined;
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
  const protectedSelected =
    process.env.ENABLE_OSS_ORGANIZATION_PROTECTED_PLAYGROUND === 'true' &&
    process.env.ENABLE_OSS_ORGANIZATION_WORKBENCH === 'true' &&
    process.env.ENABLE_ENTERPRISE !== 'true';
  const protectedAuthority = resolveProtectedAuthority(
    protectedSelected && !leaving && qualification.kind === 'ready',
    active,
    actor.id,
    qualification.generation,
    typeof window === 'undefined' ? undefined : window.location
  );
  const protectedPlayground = useProtectedCatalog(protectedAuthority);
  const protectedText = (part: string) => t(`protectedPlayground.${part}`);
  const playgroundLabAuthority = resolvePlaygroundLabAuthority(
    !protectedSelected &&
      !leaving &&
      playgroundEntry !== undefined &&
      qualification.kind === 'ready',
    active,
    actor.id,
    qualification.generation
  );
  const freshPlatformAdmin =
    actor.is_admin &&
    allowPlatform &&
    qualification.kind === 'ready' &&
    qualification.catalog.isAdmin;
  const deploymentAccess = resolveDeploymentSummaryAccess(
    active,
    freshPlatformAdmin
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
    if (!choice || choice.value === active?.value) return;
    onNavigationScope('', false);
    setRequested(next);
    navigate(
      selectWorkspaceDestination(
        root,
        active?.value.startsWith('org:') ? active.id : undefined,
        choice.value.startsWith('org:') ? choice.id : undefined,
        workbenchPath(choice),
        !!resolveDeploymentSummaryAccess(choice, freshPlatformAdmin)
      )
    );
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
            <ProtectedPlaygroundNavigation
              authority={protectedAuthority}
              catalog={protectedPlayground.catalog}
              t={protectedText}
              retryLabel={t('retry')}
              onRefresh={protectedPlayground.refresh}
              onOpen={() => navigate(WORKSPACE_PLAYGROUND_LAB_PATH)}
            />
            {playgroundLabAuthority && (
              <Button
                type="link"
                onClick={() => navigate(WORKSPACE_PLAYGROUND_LAB_PATH)}
              >
                {t('playgroundLabNav')}
              </Button>
            )}
            <Button type="link" onClick={() => navigate(SELF_TOKEN_USAGE_PATH)}>
              {t('usageNav')}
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
            flushSync(() => {
              onNavigationScope('', false);
              setLeaving(true);
            });
            if (playgroundEntry === 'dedicated-recovery') {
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
              <WorkspaceOwnerContext.Provider value={ownerScope}>
                {typeof children === 'function'
                  ? children(active.value === 'platform')
                  : children}
              </WorkspaceOwnerContext.Provider>
            </WorkspacePlatformContext.Provider>
          ) : protectedSelected &&
            protectedAuthority &&
            root === WORKSPACE_PLAYGROUND_LAB_PATH ? (
            protectedPlayground.catalog?.model ? (
              <ProtectedPlayground
                key={`${protectedPlayground.key}:${protectedPlayground.catalog.model}`}
                authority={protectedAuthority}
                model={protectedPlayground.catalog.model}
                t={protectedText}
                onAuthorityLost={protectedPlayground.reject}
              />
            ) : (
              <Alert
                type="info"
                showIcon
                title={protectedText(
                  !protectedPlayground.catalog
                    ? 'loading'
                    : protectedPlayground.catalog.failed
                      ? 'unavailable'
                      : 'noModel'
                )}
                action={
                  <Button onClick={protectedPlayground.refresh}>
                    {t('retry')}
                  </Button>
                }
              />
            )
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
            <WorkspaceResources
              key={`${deploymentAccess.organizationId}:deployments`}
              view="deployments"
              scope={deploymentAccess.organizationId}
              modelConfigReviewActor={
                process.env.ENABLE_OSS_ORGANIZATION_MODEL_CONFIG_REVIEW ===
                'true'
                  ? actor.id
                  : undefined
              }
            />
          ) : active.id && root === MY_MODELS_PATH ? (
            <WorkspaceResources
              key={active.id}
              scope={active.id}
              view="models"
              canViewDeployments={!!deploymentAccess}
            />
          ) : active.id && root === VISIBLE_CLUSTERS_PATH ? (
            <WorkspaceResources
              key={`${active.id}:clusters`}
              scope={active.id}
              view="clusters"
              canManageClusters={canListManagedWorkspaceClusters(
                active,
                actor.is_admin &&
                  allowPlatform &&
                  qualification.kind === 'ready' &&
                  qualification.catalog.isAdmin
              )}
            />
          ) : active.id && root === SELF_TOKEN_USAGE_PATH ? (
            <WorkspaceUsage
              key={active.id}
              scope={active.id}
              organization={canReadOrganizationUsage(
                active,
                actor.is_admin &&
                  allowPlatform &&
                  qualification.kind === 'ready' &&
                  qualification.catalog.isAdmin
              )}
            />
          ) : keysPaths.includes(root) && active.id ? (
            <ScopedApiKeys
              key={active.id}
              id={active.id}
              ownerScope={ownerScope}
            />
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
