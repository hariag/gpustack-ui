export function formatLeaseCountdown(
  expiresAt: string | null | undefined,
  nowMs: number = Date.now()
): string {
  if (!expiresAt) return '-';
  const target = new Date(expiresAt).getTime();
  if (Number.isNaN(target)) return '-';
  const seconds = Math.max(0, Math.round((target - nowMs) / 1000));
  return `${seconds}s`;
}

export function buildIpTestPayload(
  rawIp: string,
  scopeType: 'platform' | 'organization' | 'model_route' | 'api_key',
  scopeId?: number
): {
  ip: string;
  org_id?: number;
  api_key_id?: number;
  route_id?: number;
} {
  const payload: {
    ip: string;
    org_id?: number;
    api_key_id?: number;
    route_id?: number;
  } = { ip: rawIp.trim() };
  if (scopeType === 'organization' && scopeId != null) {
    payload.org_id = scopeId;
  } else if (scopeType === 'api_key' && scopeId != null) {
    payload.api_key_id = scopeId;
  } else if (scopeType === 'model_route' && scopeId != null) {
    payload.route_id = scopeId;
  }
  return payload;
}

export function parseAlertJson(
  raw: string | null | undefined,
  options?: { allowEmpty?: boolean }
):
  | { ok: true; value: Record<string, any> | undefined }
  | { ok: false } {
  const trimmed = (raw || '').trim();
  if (!trimmed) {
    return options?.allowEmpty
      ? { ok: true, value: undefined }
      : { ok: true, value: {} };
  }
  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return { ok: true, value: parsed };
    }
    return { ok: false };
  } catch {
    return { ok: false };
  }
}
