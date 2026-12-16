import type { Scope } from './contract';
import { WORKSPACE_DEPLOYMENTS_PATH } from './deployment-summary-contract';
import { MY_MODELS_PATH } from './my-models-contract';
import { SELF_TOKEN_USAGE_PATH } from './self-usage-contract';
import { VISIBLE_CLUSTERS_PATH } from './visible-clusters-contract';

export const WORKSPACE_ORGANIZATIONS_PATH = '/access-control/organizations';
export function selectOrganizationDestination(
  pathname: string,
  fromId: number | undefined,
  toId: number | undefined,
  destination: string
) {
  return fromId &&
    toId &&
    pathname === `${WORKSPACE_ORGANIZATIONS_PATH}/${fromId}/members`
    ? `${WORKSPACE_ORGANIZATIONS_PATH}/${toId}/members`
    : destination;
}

export const WORKSPACE_KEYS_PATH = '/access-control/api-keys';
export const LEGACY_WORKSPACE_KEYS_PATH = '/api-keys';

export type WorkspaceNavigation = {
  scope: string;
  deploymentSummaryVisible: boolean;
};

export function workspaceOverviewPath(scope: Scope) {
  return scope.value === 'personal'
    ? `${WORKSPACE_ORGANIZATIONS_PATH}/personal/overview`
    : scope.value === 'platform'
      ? WORKSPACE_ORGANIZATIONS_PATH
      : `${WORKSPACE_ORGANIZATIONS_PATH}/${scope.id}/overview`;
}

export function workspaceNavigationSections({
  scope,
  deploymentSummaryVisible
}: WorkspaceNavigation) {
  if (!scope || scope === 'platform') return [];
  return [
    {
      key: 'models',
      label: 'menu.models',
      items: [
        [
          'models',
          MY_MODELS_PATH,
          'workspace.myModels',
          'icon-models',
          'icon-models-filled'
        ],
        ...(deploymentSummaryVisible
          ? [
              [
                'deployments',
                WORKSPACE_DEPLOYMENTS_PATH,
                'workspace.deploymentsNav',
                'icon-rocket-launch1',
                'icon-rocket-launch-fill'
              ]
            ]
          : [])
      ]
    },
    {
      key: 'resources',
      label: 'menu.resources',
      items: [
        [
          'clusters',
          VISIBLE_CLUSTERS_PATH,
          'workspace.visibleClusters',
          'icon-cluster2-outline',
          'icon-cluster2-filled'
        ]
      ]
    },
    {
      key: 'usage',
      label: 'menu.usage',
      items: [
        [
          'usage',
          SELF_TOKEN_USAGE_PATH,
          'workspace.selfUsage',
          'icon-usage-outlined',
          'icon-usage-filled'
        ]
      ]
    },
    {
      key: 'access',
      label: 'menu.accessControl',
      items: [
        [
          'organization',
          scope,
          'workspace.organizationOverview',
          'icon-org-outlined',
          'icon-org-filled'
        ],
        ...(!scope.endsWith('/personal/overview')
          ? [
              [
                'members',
                scope.replace(/\/overview$/, '/members'),
                'organizations.preview.members',
                'icon-users',
                'icon-users-filled'
              ]
            ]
          : []),
        [
          'keys',
          WORKSPACE_KEYS_PATH,
          'menu.accessControl.apikeys',
          'icon-key',
          'icon-key-filled'
        ]
      ]
    }
  ].map(({ key, label, items }) => ({
    key,
    label,
    items: items.map(([key, path, label, defaultIcon, selectedIcon]) => ({
      key,
      path,
      label,
      defaultIcon,
      selectedIcon
    }))
  }));
}

/** Only for an explicit picker action, never for an unauthorized/deep link. */
export function destinationForWorkspaceChange(
  pathname: string,
  current: Scope | undefined,
  next: Scope,
  permissions: Pick<WorkspaceNavigation, 'deploymentSummaryVisible'>
): string {
  if (next.value === 'platform') return WORKSPACE_ORGANIZATIONS_PATH;
  const overview = workspaceOverviewPath(next);
  if (
    pathname.startsWith(`${WORKSPACE_ORGANIZATIONS_PATH}/`) ||
    pathname === WORKSPACE_ORGANIZATIONS_PATH
  ) {
    return selectOrganizationDestination(
      pathname,
      current?.value.startsWith('org:') ? current.id : undefined,
      next.value.startsWith('org:') ? next.id : undefined,
      overview
    );
  }
  if (pathname === LEGACY_WORKSPACE_KEYS_PATH) return WORKSPACE_KEYS_PATH;
  const sections = workspaceNavigationSections({
    scope: overview,
    ...permissions
  });
  return sections.some(({ items }) =>
    items.some(({ path }) => path === pathname)
  )
    ? pathname
    : overview;
}
