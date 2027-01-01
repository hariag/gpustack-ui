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
  const scopeId = Number.isInteger(numeric) && numeric > 0 ? numeric : undefined;
  return { scopeType, scopeId };
}
