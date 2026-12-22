import { WORKSPACE_DEPLOYMENTS_PATH } from './deployment-summary-contract';
import { MY_MODELS_PATH } from './my-models-contract';
import { SELF_TOKEN_USAGE_PATH } from './self-usage-contract';
import { VISIBLE_CLUSTERS_PATH } from './visible-clusters-contract';

export const WORKSPACE_ORGANIZATIONS_PATH = '/access-control/organizations';
const scopedPaths = new Set([
  MY_MODELS_PATH,
  '/access-control/api-keys',
  '/api-keys'
]);

type MenuNode = { path?: string; children?: MenuNode[] };

export function filterWorkspaceNavigation<T extends MenuNode>(
  menu: T[],
  workspace: string | undefined,
  ...scopedOnlyEntries: T[]
): T[] {
  if (workspace === undefined || workspace === 'platform') return menu;
  if (!workspace) return [];
  const filtered = menu.flatMap((node) => {
    if (node.children?.length) {
      const children = filterWorkspaceNavigation(node.children, workspace);
      return children.length ? [{ ...node, children }] : [];
    }
    if (node.path === WORKSPACE_ORGANIZATIONS_PATH)
      return [{ ...node, path: workspace }];
    return node.path && scopedPaths.has(node.path) ? [node] : [];
  });
  return [...filtered, ...scopedOnlyEntries];
}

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

// Only these exact resource-independent pages can be retained when switching
// scope. A foreign detail path or an unqualified feature loses its location
// state; navigate with the path alone so former filters/hashes do not follow.
export function selectWorkspaceDestination(
  pathname: string,
  fromId: number | undefined,
  toId: number | undefined,
  destination: string,
  canViewDestinationDeployments = false
) {
  if (pathname === WORKSPACE_DEPLOYMENTS_PATH)
    return canViewDestinationDeployments ? pathname : MY_MODELS_PATH;
  if (
    scopedPaths.has(pathname) ||
    pathname === SELF_TOKEN_USAGE_PATH ||
    pathname === VISIBLE_CLUSTERS_PATH
  ) {
    return pathname;
  }
  return selectOrganizationDestination(pathname, fromId, toId, destination);
}
