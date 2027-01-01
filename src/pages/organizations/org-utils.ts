export interface DirectoryPrincipal {
  id: number;
  principal_id?: number;
  name?: string;
  username?: string;
  full_name?: string | null;
}

export function filterAvailablePrincipals(
  directory: DirectoryPrincipal[],
  existing: Array<{ principal_id: number }>
): Array<{ value: number; label: string }> {
  const existingIds = new Set(existing.map((item) => item.principal_id));
  return directory
    .map((entry) => {
      const id = entry.principal_id ?? entry.id;
      const base = entry.username || entry.name || `#${id}`;
      const label = entry.full_name ? `${entry.full_name} (${base})` : base;
      return { value: id, label };
    })
    .filter((opt) => !existingIds.has(opt.value));
}

export function isInheritedOrgMember(member: {
  source?: string | null;
  effective_via_group?: boolean | string | null;
}): boolean {
  return Boolean(member.effective_via_group || member.source === 'group');
}

export function formatOrgDeleteConflict(
  err: {
    message?: string;
    blocking_resources?: Record<string, number>;
  } | null | undefined
): string | null {
  if (!err) return null;
  const base = err.message || '';
  const blockers = Object.entries(err.blocking_resources || {}).filter(
    ([, count]) => Number(count) > 0
  );
  if (!blockers.length) {
    return base || null;
  }
  const detail = blockers.map(([k, v]) => `${k}: ${v}`).join(', ');
  return base ? `${base} (${detail})` : detail;
}
