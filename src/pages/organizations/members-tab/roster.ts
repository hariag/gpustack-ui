import type { OrganizationMember, OrgRole } from '../config/types';

export type RosterFilter = {
  query: string;
  role: OrgRole | 'unassigned' | 'all';
  kind: OrganizationMember['principal_kind'] | 'all';
};

export const rosterLabel = (member: OrganizationMember) =>
  member.principal_display_name ||
  member.principal_name ||
  String(member.principal_id);

export function filterRoster(
  members: OrganizationMember[],
  { query, role, kind }: RosterFilter
) {
  const needle = query.trim().toLocaleLowerCase();
  return members.filter(
    (member) =>
      (role === 'all' || (member.role ?? 'unassigned') === role) &&
      (kind === 'all' || member.principal_kind === kind) &&
      (!needle ||
        [rosterLabel(member), member.principal_name].some((value) =>
          value?.toLocaleLowerCase().includes(needle)
        ))
  );
}
