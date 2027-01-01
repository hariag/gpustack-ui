import type { SiderMenuItem } from './sider-menu-filter';

export const isRouteSelected = (
  menuItem: SiderMenuItem,
  pathname: string
): boolean =>
  pathname === menuItem.path || Boolean(menuItem.subMenu?.includes(pathname));

export const hasSelectedChild = (
  menuGroup: SiderMenuItem,
  pathname: string
): boolean =>
  Boolean(
    menuGroup.children?.some((child) => isRouteSelected(child, pathname))
  );

export function visibleGroup(
  menu: SiderMenuItem[],
  pathname: string,
  manualKey?: string | null
) {
  const groups = menu.filter((entry) => entry.children?.length);
  const key = (entry: SiderMenuItem) => entry.key || entry.path || null;
  // null explicitly closes even the selected route. undefined follows navigation.
  if (manualKey === null) return null;
  const manual = manualKey && groups.find((entry) => key(entry) === manualKey);
  const selected =
    manual || groups.find((entry) => hasSelectedChild(entry, pathname));
  return selected ? key(selected) : null;
}
