import { MY_MODELS_PATH } from './my-models-contract';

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
  scopedOnlyEntry?: T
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
  return scopedOnlyEntry ? [...filtered, scopedOnlyEntry] : filtered;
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
