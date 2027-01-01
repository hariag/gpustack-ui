export interface EnforcementBadgeInfo {
  color: 'success' | 'warning';
  labelId: string;
  hintId: string | null;
}

export function resolveEnforcementBadge(
  enforcedBy?: string | null
): EnforcementBadgeInfo | null {
  if (!enforcedBy) return null;
  if (enforcedBy === 'server') {
    return {
      color: 'success',
      labelId: 'enterprise.plugins.enforcedServer',
      hintId: null
    };
  }
  if (enforcedBy === 'gateway_bypassed') {
    return {
      color: 'warning',
      labelId: 'enterprise.plugins.enforcedBypassed',
      hintId: 'enterprise.plugins.bypassedHint'
    };
  }
  return null;
}
