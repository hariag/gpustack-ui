export type QuotaHealthStatus = 'normal' | 'warning' | 'critical';

export function resolveQuotaHealth(
  utilizationPct: number,
  warnThresholdPct = 80,
  criticalThresholdPct = 95
): QuotaHealthStatus {
  const pct = Number(utilizationPct) || 0;
  if (pct >= criticalThresholdPct) return 'critical';
  if (pct >= warnThresholdPct) return 'warning';
  return 'normal';
}

export function parseGovernanceScopeParams(
  rawScopeType: string | null | undefined,
  rawScopeId: string | null | undefined
): { scopeType?: string; scopeId?: number } {
  const scopeType = rawScopeType?.trim() || undefined;
  const numeric = rawScopeId != null ? Number(rawScopeId) : NaN;
  const scopeId =
    Number.isInteger(numeric) && numeric > 0 ? numeric : undefined;
  return { scopeType, scopeId };
}

type PolicyStatus = {
  utilization_pct: number;
  warn_threshold_pct?: number;
  critical_threshold_pct?: number;
};

export function quotaSummary(items: PolicyStatus[]) {
  const counts = { enabled: items.length, normal: 0, warning: 0, critical: 0 };
  for (const item of items) {
    counts[
      resolveQuotaHealth(
        item.utilization_pct,
        item.warn_threshold_pct,
        item.critical_threshold_pct
      )
    ]++;
  }
  return counts;
}

export function policyUsage(
  item: PolicyStatus & {
    used_value: number;
    reserved_value: number;
    limit_value: number;
  }
) {
  const occupied = item.used_value + item.reserved_value;
  return {
    occupied,
    percent: Math.max(0, Math.min(item.utilization_pct, 100)),
    health: resolveQuotaHealth(
      item.utilization_pct,
      item.warn_threshold_pct,
      item.critical_threshold_pct
    )
  };
}

export function canWritePolicy(admin: boolean, scope: string) {
  return admin || scope !== 'organization';
}

// Reserve space for the sequence and pinned actions as well as the data cells.
// Measure the list itself so collapsing the sidebar restores full columns.
export function compactPolicyColumns(panelWidth: number | undefined) {
  return panelWidth !== undefined && panelWidth > 0 && panelWidth < 960;
}
