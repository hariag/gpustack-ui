import { request } from '@umijs/max';

export interface PaginationMeta {
  page: number;
  perPage: number;
  total: number;
  totalPage: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}

export interface CapabilitiesPublic {
  multi_tenancy: boolean;
  white_label: boolean;
  ldap: boolean;
  management_audit: boolean;
  ip_access_control: boolean;
  quotas: boolean;
  rate_limits: boolean;
  alerts: boolean;
  billing: boolean;
  resource_topology: boolean;
  ha: boolean;
  gateway_mode: string;
  redis_enabled: boolean;
  coordinator: string;
}

export interface BrandingConfig {
  product_name: string;
  product_tagline: string;
  company_name: string;
  copyright_text?: string | null;
  login_layout: 'split' | 'centered';
  login_title?: string | null;
  login_subtitle?: string | null;
  show_login_footer: boolean;
  color_primary?: string | null;
  color_link?: string | null;
  color_accent?: string | null;
  custom_domain?: string | null;
  default_theme_mode: 'light' | 'realDark' | 'auto';
  custom_css?: string | null;
  docs_url?: string | null;
  website_url?: string | null;
  support_url?: string | null;
  changelog_url?: string | null;
  hide_community_links: boolean;
  hide_version_info: boolean;
  hide_update_check: boolean;
}

export interface SettingPublic {
  key: string;
  revision: number;
  source: 'default' | 'deployment' | 'settings';
  editable: boolean;
  value: Record<string, any>;
  secrets_set: string[];
  locked_by: string[];
}

export interface BrandingPublic extends BrandingConfig {
  assets: Record<string, string | null>;
  etag: string;
}

export type BrandingSlot =
  | 'logo_light'
  | 'logo_dark'
  | 'mini_logo_light'
  | 'mini_logo_dark'
  | 'favicon'
  | 'login_bg';

export interface OrganizationSummary {
  member_count: number;
  group_count: number;
  cluster_count: number;
  model_count: number;
  api_key_count: number;
}

export interface OrganizationItem {
  id: number;
  name: string;
  display_name?: string;
  description?: string | null;
  is_personal?: boolean;
  created_at?: string;
  updated_at?: string;
  summary?: OrganizationSummary;
}

export interface MyOrganization {
  organization: OrganizationItem;
  role: 'owner' | 'member';
}

export interface OrganizationMember {
  id?: number;
  principal_id: number;
  principal_kind?: string;
  principal_name?: string;
  principal_display_name?: string;
  principal_description?: string | null;
  name?: string;
  display_name?: string;
  role: 'owner' | 'member';
  source?: string;
  effective_via_group?: boolean | string | null;
}

export interface UserGroupItem {
  id: number;
  name: string;
  display_name?: string;
  description?: string | null;
  member_count?: number;
  created_at?: string;
}

export interface UserGroupMember {
  user_id: number;
  username?: string;
  full_name?: string;
  source?: string;
}

export interface ClusterAccessGrant {
  cluster_id?: number;
  principal_id: number;
  principal_type: 'user' | 'org' | 'group';
  principal_name?: string;
}

export interface ManagementAuditLogItem {
  id: number;
  created_at: string;
  action: string;
  category: string;
  actor_id?: number | null;
  actor_name?: string | null;
  actor_kind?: string | null;
  actor_ip?: string | null;
  api_key_id?: number | null;
  tenant_principal_id?: number | null;
  resource_type?: string | null;
  resource_id?: string | null;
  http_method: string;
  request_path: string;
  request_id?: string | null;
  status_code: number;
  result: string;
  before_redacted?: Record<string, any> | null;
  after_redacted?: Record<string, any> | null;
  seal_id?: number | null;
  entry_hash?: string | null;
}

export type AuditCategory = 'login' | 'permission' | 'access';
export type AuditResult = 'success' | 'denied' | 'error';

export interface AccessAuditFilters {
  start?: string;
  end?: string;
  category?: AuditCategory;
  keyword?: string;
  actor_ip?: string;
  result?: AuditResult;
  snapshot?: number;
}

export interface AccessAuditItem extends ManagementAuditLogItem {
  result: AuditResult;
  category: AuditCategory;
  resource_name?: string | null;
  tenant_name?: string | null;
}

export interface AccessAuditPage extends PaginatedResponse<AccessAuditItem> {
  summary: Record<AuditResult | 'total', number>;
  snapshot: number;
}

export interface ManagementAuditVerifyResult {
  valid: boolean;
  checked: number;
  unsealed: number;
  first_broken_id?: number | null;
}

export interface IPAccessRuleItem {
  id: number;
  scope_type: 'platform' | 'organization' | 'model_route' | 'api_key';
  scope_id?: number | null;
  owner_principal_id?: number | null;
  rule_type: 'allow' | 'deny';
  cidr: string;
  priority: number;
  description?: string | null;
  enabled: boolean;
  created_by?: number | null;
}

export interface QuotaPolicyItem {
  id: number;
  owner_principal_id?: number | null;
  scope_type: 'organization' | 'user' | 'api_key' | 'model_route';
  scope_id: number;
  resource_type: 'tokens' | 'gpu_count' | 'gpu_memory_mib' | 'gpu_instances';
  period: 'daily' | 'monthly' | 'total' | 'concurrent';
  model_route_id: number;
  limit_value: number;
  action: 'block' | 'alert_only';
  warn_threshold_pct: number;
  critical_threshold_pct: number;
  enabled: boolean;
  description?: string | null;
  used_value: number;
  reserved_value: number;
  remaining_value: number;
  utilization_pct: number;
  period_key: string;
  enforcement_mode: string;
}

export interface QuotaStatusItem {
  policy_id: number;
  warn_threshold_pct?: number;
  critical_threshold_pct?: number;
  scope_type: string;
  scope_id: number;
  resource_type: string;
  period: string;
  model_route_id: number;
  period_key: string;
  limit_value: number;
  used_value: number;
  reserved_value: number;
  remaining_value: number;
  utilization_pct: number;
  action: string;
  enforcement_mode: string;
  max_overshoot_note?: string | null;
}

export interface RateLimitPolicyItem {
  id: number;
  owner_principal_id?: number | null;
  scope_type: 'organization' | 'user' | 'api_key' | 'model_route';
  scope_id: number;
  model_route_id: number;
  rpm?: number | null;
  tpm?: number | null;
  max_concurrent_requests?: number | null;
  window_seconds: number;
  enabled: boolean;
  description?: string | null;
  distributed: boolean;
}

export interface AlertChannelItem {
  id: number;
  owner_principal_id?: number | null;
  name: string;
  channel_type: 'webhook' | 'smtp' | 'slack' | 'dingtalk' | 'feishu' | 'wecom';
  config: Record<string, any>;
  has_secrets: boolean;
  enabled: boolean;
}

export interface AlertRuleItem {
  id: number;
  owner_principal_id?: number | null;
  name: string;
  rule_type:
    | 'quota_threshold'
    | 'budget_threshold'
    | 'rate_limit_spike'
    | 'worker_offline'
    | 'gpu_unhealthy'
    | 'instance_crash_loop'
    | 'host_threshold';
  severity: 'info' | 'warning' | 'critical';
  condition: Record<string, any>;
  channel_ids: number[];
  cooldown_minutes: number;
  enabled: boolean;
}

export interface AlertEventItem {
  id: number;
  owner_principal_id?: number | null;
  rule_id?: number | null;
  dedup_key: string;
  rule_type: string;
  severity: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
  status: 'firing' | 'resolved' | 'acknowledged';
  fired_at: string;
  resolved_at?: string | null;
  acknowledged_at?: string | null;
  delivery_status?: string | null;
}

export type BillingValue = string | number;
export interface BillingValuation {
  amounts: Record<string, string>;
  unit_prices?: Record<string, string>;
  versions: number[];
  without_fx: number;
}
export type QuoteCode = 'USD' | 'JPY' | 'KRW' | 'EUR';
export interface BillingExchangeRate {
  id: number;
  effective_at: string;
  rates: Record<QuoteCode | 'CNY', string>;
}
export interface BillingExchangeHistory extends BillingExchangeRate {
  note: string;
  published_by: number | null;
}
export interface PublishExchangeRates {
  expected_version: number;
  rates: Record<QuoteCode, string>;
  note: string;
}

export interface PeakWindow {
  start_hour: number;
  end_hour: number;
  weekdays: number[];
  unit_price: BillingValue;
}

export interface ContractItem {
  meter_type: string;
  target_key: string;
  unit_scale: BillingValue;
  unit_price: BillingValue;
  included_units?: BillingValue;
  peak?: PeakWindow | null;
}

export interface BillingPlanDraft {
  owner_principal_id: number;
  name: string;
  currency: string;
  monthly_fee: BillingValue;
  first_month: string;
  last_month?: string | null;
  items: ContractItem[];
}
export interface BillingPlan extends BillingPlanDraft {
  id: number;
  enabled: boolean;
  current_month: string;
  used_units: BillingValue[];
}
export type BillingKind = 'compute' | 'model' | 'storage';
export interface BillingTarget {
  kind: BillingKind;
  name: string;
  key: string;
}
export interface TrialEvent {
  at: string;
  kind: BillingKind;
  target_key: string;
  seconds?: number;
  cards?: BillingValue;
  mib?: number;
  successful?: boolean;
  requests?: number;
  input_tokens?: number;
  cached_tokens?: number;
  output_tokens?: number;
  images?: number;
  video_seconds?: BillingValue;
  audio_seconds?: BillingValue;
  tts_characters?: number;
}
export interface TrialRequest {
  currency: string;
  monthly_fee?: BillingValue | null;
  items: ContractItem[];
  events: TrialEvent[];
}
export interface TrialResult {
  currency: string;
  lines: (Pick<
    ContractItem,
    'meter_type' | 'target_key' | 'unit_scale' | 'unit_price'
  > & {
    at: string;
    raw_quantity: BillingValue;
    included_quantity: BillingValue;
    billable_quantity: BillingValue;
    time_band: string;
    amount: BillingValue;
  })[];
  unmatched: number;
  excluded: number;
  total_amount: BillingValue;
}

export interface PricingRateItem {
  peak?: PeakWindow | null;
  id: number;
  scope_type: 'platform' | 'organization';
  scope_id: number;
  meter_type: string;
  target_key: string;
  unit_scale: string | number;
  unit_price: string | number;
  currency: string;
  effective_from: string;
  effective_to?: string | null;
  enabled: boolean;
}

export interface CostCenterItem {
  id: number;
  owner_principal_id?: number | null;
  code: string;
  name: string;
  description?: string | null;
  enabled: boolean;
}

export interface CostCenterAssignmentItem {
  id: number;
  owner_principal_id?: number | null;
  cost_center_id: number;
  scope_type: 'organization' | 'user' | 'api_key' | 'model';
  target_ref: string;
}

export interface BillingBudgetItem {
  fx_snapshot?: BillingValuation | null;
  id: number;
  owner_principal_id: number;
  cost_center_id?: number | null;
  name: string;
  monthly_limit: string | number;
  currency: string;
  warn_threshold_pct: number;
  critical_threshold_pct: number;
  current_spend: string | number;
  utilization_pct: number;
  enabled: boolean;
}

export interface BillingLineItem {
  fx_snapshot?: BillingValuation | null;
  settled_at?: string | null;
  fx_version?: number | null;
  measured_at?: string | null;
  plan_id?: number | null;
  time_band: string;
  included_quantity: string | number;
  id: number;
  source_table: string;
  source_key: string;
  meter_type: string;
  billing_date: string;
  owner_principal_id?: number | null;
  user_id?: number | null;
  api_key_id?: number | null;
  cost_center_id?: number | null;
  target_key: string;
  resource_name?: string | null;
  raw_quantity: string | number;
  unit_scale: string | number;
  unit_price: string | number;
  amount: string | number;
  currency: string;
  frozen: boolean;
}

export interface BillingInvoiceItem {
  fx_snapshot?: BillingValuation | null;
  id: number;
  owner_principal_id: number;
  billing_period: string;
  status: 'draft' | 'issued';
  currency: string;
  total_amount: string | number;
  line_item_count: number;
  breakdown: Record<string, string>;
  issued_at?: string | null;
}

export interface BillingSummary {
  fx_snapshot?: BillingValuation | null;
  fx_by_meter?: Record<string, BillingValuation>;
  fx_by_currency?: Record<string, BillingValuation>;
  start_date: string;
  end_date: string;
  currency: string;
  total_amount: string | number;
  by_meter_type: Record<string, string>;
  by_currency: Record<string, string>;
  line_item_count: number;
}

export interface BillingReportRow {
  fx_snapshot?: BillingValuation | null;
  dimension_key: string;
  currency: string;
  amount: string | number;
  line_item_count: number;
}

export interface BillingReport {
  dimension: string;
  start_date: string;
  end_date: string;
  items: BillingReportRow[];
}

export interface TopologyNode {
  id: string;
  node_type:
    | 'cluster'
    | 'worker'
    | 'gpu_device'
    | 'gpu_instance'
    | 'model_instance'
    | 'model'
    | 'model_route';
  label: string;
  health: 'healthy' | 'degraded' | 'unhealthy';
  owner_principal_id?: number | null;
  cluster_id?: number | null;
  metadata: Record<string, any>;
  affected_by: string[];
  impacts: string[];
}

export interface TopologyEdge {
  id: string;
  source: string;
  target: string;
  relation: string;
  metadata: Record<string, any>;
}

export interface TopologyGraph {
  nodes: TopologyNode[];
  edges: TopologyEdge[];
  summary: {
    nodes: number;
    edges: number;
    healthy: number;
    degraded: number;
    unhealthy: number;
  };
  generated_at: string;
}

export interface HALeaseInfo {
  name: string;
  leader_id: string;
  hostname: string;
  advertise_url?: string | null;
  term: number;
  acquired_at: string;
  expires_at: string;
}

export interface ServerReplicaInfo {
  instance_id: string;
  hostname: string;
  role: string;
  advertise_address?: string | null;
  version: string;
  coordinator: string;
  db_ready: boolean;
  started_at: string;
  last_heartbeat_at: string;
  status: string;
}

export interface HAStatus {
  mode: string;
  coordinator: string;
  is_distributed: boolean;
  instance_id: string;
  role: string;
  leader?: HALeaseInfo | null;
  replicas: ServerReplicaInfo[];
}

// Umi `request` already uses `baseURL: '/v2'` (see src/app.tsx).
// Native `fetch` helpers (downloadBlob) need the explicit '/v2' prefix.
const API = '';
const FETCH_API = '/v2';

// Helper for downloading authenticated binary exports (CSV / XLSX).
export async function downloadBlob(
  url: string,
  options: RequestInit,
  filename: string
): Promise<void> {
  const res = await fetch(url, {
    credentials: 'include',
    ...options
  });
  if (!res.ok) {
    throw new Error(`Export failed (${res.status})`);
  }
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
}

// ---- Capabilities ----
export const queryCapabilities = () =>
  request<CapabilitiesPublic>(`${API}/capabilities`, {
    method: 'GET',
    skipErrorHandler: true
  });

// ---- Branding ----
export const queryBranding = () =>
  request<BrandingPublic>(`${API}/branding`, {
    method: 'GET',
    skipErrorHandler: true
  });

export const queryBrandingSetting = () =>
  request<SettingPublic>(`${API}/system/settings/branding`, {
    method: 'GET',
    skipErrorHandler: true
  });

export const updateBranding = (
  expectedRevision: number,
  changes: Partial<BrandingConfig>
) =>
  request<SettingPublic>(`${API}/system/settings/branding`, {
    method: 'PATCH',
    data: {
      expected_revision: expectedRevision,
      changes
    }
  });

export const uploadBrandingAsset = (slot: BrandingSlot, file: File) => {
  const form = new FormData();
  form.append('file', file);
  return request<{ slot: string; url: string; sha256: string }>(
    `${API}/system/settings/branding/assets/${slot}`,
    {
      method: 'POST',
      data: form
    }
  );
};

export const deleteBrandingAsset = (slot: BrandingSlot) =>
  request<{ slot: string; deleted: boolean }>(
    `${API}/system/settings/branding/assets/${slot}`,
    { method: 'DELETE' }
  );

// ---- Organizations / Groups / Cluster Access ----
export const queryMyOrganizations = () =>
  request<MyOrganization[]>(`${API}/users/me/organizations`, {
    method: 'GET',
    skipErrorHandler: true
  });

export const queryOrganizations = (params?: {
  page?: number;
  perPage?: number;
  search?: string;
  with_summary?: boolean;
}) =>
  request<PaginatedResponse<OrganizationItem>>(`${API}/organizations`, {
    method: 'GET',
    params
  });

export const queryOrganizationSummary = (id: number) =>
  request<OrganizationSummary>(`${API}/organizations/${id}/summary`, {
    method: 'GET'
  });

export const createOrganization = (data: {
  name: string;
  display_name?: string;
  description?: string;
}) =>
  request<OrganizationItem>(`${API}/organizations`, { method: 'POST', data });

export const updateOrganization = (
  id: number,
  data: { display_name?: string; description?: string }
) =>
  request<OrganizationItem>(`${API}/organizations/${id}`, {
    method: 'PUT',
    data
  });

export const deleteOrganization = (id: number) =>
  request<void>(`${API}/organizations/${id}`, { method: 'DELETE' });

export const queryOrganizationMembers = (orgId: number) =>
  request<OrganizationMember[]>(`${API}/organizations/${orgId}/members`, {
    method: 'GET'
  });

export const addOrganizationMember = (
  orgId: number,
  data: {
    principal_id?: number;
    principal_ids?: number[];
    role: 'owner' | 'member';
  }
) => {
  const principalIds =
    data.principal_ids ??
    (data.principal_id != null ? [data.principal_id] : []);
  return request<OrganizationMember[]>(
    `${API}/organizations/${orgId}/members`,
    {
      skipErrorHandler: true,
      method: 'POST',
      data: {
        principal_ids: principalIds,
        role: data.role
      }
    }
  );
};

export const updateOrganizationMember = (
  orgId: number,
  principalId: number,
  data: { role: 'owner' | 'member' }
) =>
  request<OrganizationMember>(
    `${API}/organizations/${orgId}/members/${principalId}`,
    { skipErrorHandler: true, method: 'PUT', data }
  );

export const deleteOrganizationMember = (orgId: number, principalId: number) =>
  request<void>(`${API}/organizations/${orgId}/members/${principalId}`, {
    skipErrorHandler: true,
    method: 'DELETE'
  });

export const queryUserDirectory = (params?: {
  page?: number;
  perPage?: number;
  search?: string;
}) =>
  request<PaginatedResponse<any>>(`${API}/user-directory`, {
    method: 'GET',
    params
  });

export const queryUserGroups = (params?: {
  page?: number;
  perPage?: number;
  search?: string;
}) =>
  request<PaginatedResponse<UserGroupItem>>(`${API}/groups`, {
    method: 'GET',
    params
  });

export const createUserGroup = (data: {
  name: string;
  description?: string | null;
}) => request<UserGroupItem>(`${API}/groups`, { method: 'POST', data });

export const updateUserGroup = (
  id: number,
  data: { name: string; description?: string | null }
) => request<UserGroupItem>(`${API}/groups/${id}`, { method: 'PUT', data });

export const deleteUserGroup = (id: number) =>
  request<void>(`${API}/groups/${id}`, { method: 'DELETE' });

export const queryGroupMembers = (groupId: number) =>
  request<UserGroupMember[]>(`${API}/groups/${groupId}/members`, {
    method: 'GET'
  });

export const addGroupMember = (groupId: number, userId: number | number[]) =>
  request<UserGroupMember[]>(`${API}/groups/${groupId}/members`, {
    method: 'POST',
    data: { user_ids: Array.isArray(userId) ? userId : [userId] }
  });

export const removeGroupMember = (groupId: number, userId: number) =>
  request<void>(`${API}/groups/${groupId}/members/${userId}`, {
    method: 'DELETE'
  });

export const queryClusterAccess = (clusterId: number) =>
  request<ClusterAccessGrant[]>(`${API}/clusters/${clusterId}/access`, {
    method: 'GET'
  });

export const grantClusterAccess = (
  clusterId: number,
  data: { principal_type: 'user' | 'org' | 'group'; principal_id: number }
) =>
  request<ClusterAccessGrant>(`${API}/clusters/${clusterId}/access`, {
    method: 'POST',
    data
  });

export const revokeClusterAccess = (clusterId: number, principalId: number) =>
  request<void>(`${API}/clusters/${clusterId}/access/${principalId}`, {
    method: 'DELETE'
  });

// ---- Security & Compliance ----
export const ldapLogin = (data: { username: string; password: string }) =>
  request<{ access_token: string; token_type: string }>('/auth/ldap/login', {
    method: 'POST',
    data
  });

export const rotateApiKey = (
  id: number,
  data?: { expires_in?: number | null }
) =>
  request<any>(`${API}/api-keys/${id}/rotate`, {
    method: 'POST',
    data: data || {}
  });

export const queryAccessAudit = (
  params: AccessAuditFilters & { page: number; perPage: number },
  signal?: AbortSignal
) =>
  request<AccessAuditPage>(`${API}/audit/access`, {
    method: 'GET',
    params,
    signal,
    skipErrorHandler: true
  });

export const exportAccessAudit = (
  data: AccessAuditFilters & { format: 'csv' | 'xlsx' }
) =>
  downloadBlob(
    `${FETCH_API}/audit/access/export`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    },
    `TokenFlash-access-audit.${data.format}`
  );

export const queryManagementAuditLogs = (params?: Record<string, any>) =>
  request<PaginatedResponse<ManagementAuditLogItem>>(
    `${API}/audit/management`,
    { method: 'GET', params: { ...params, operations: true } }
  );

export const queryManagementAuditMeta = () =>
  request<{ categories: string[]; actions: string[] }>(
    `${API}/audit/management/meta`,
    { method: 'GET', params: { operations: true } }
  );

export const verifyManagementAudit = (params?: {
  start_id?: number;
  end_id?: number;
}) =>
  request<ManagementAuditVerifyResult>(`${API}/audit/management/verify`, {
    method: 'GET',
    params
  });

export const exportManagementAudit = (data: {
  format: 'csv' | 'xlsx';
  start?: string;
  end?: string;
  category?: string;
  action?: string;
  result?: string;
  actor_ip?: string;
}) =>
  downloadBlob(
    `${FETCH_API}/audit/management/export`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, operations: true })
    },
    `management-audit.${data.format}`
  );

export const queryIPAccessRules = (params?: {
  scope_type?: string;
  scope_id?: number;
}) =>
  request<{ items: IPAccessRuleItem[] }>(`${API}/ip-access-rules`, {
    method: 'GET',
    params
  });

export const createIPAccessRule = (data: Partial<IPAccessRuleItem>) =>
  request<IPAccessRuleItem>(`${API}/ip-access-rules`, {
    method: 'POST',
    data
  });

export const updateIPAccessRule = (
  id: number,
  data: Partial<IPAccessRuleItem>
) =>
  request<IPAccessRuleItem>(`${API}/ip-access-rules/${id}`, {
    method: 'PUT',
    data
  });

export const deleteIPAccessRule = (id: number) =>
  request<void>(`${API}/ip-access-rules/${id}`, { method: 'DELETE' });

export const testIPAccessRule = (data: {
  ip: string;
  org_id?: number;
  api_key_id?: number;
  route_id?: number;
}) =>
  request<{
    allowed: boolean;
    matched_rule_id?: number | null;
    matched_scope?: string | null;
    reason: string;
  }>(`${API}/ip-access-rules/test`, { method: 'POST', data });

// ---- Quotas / Rate Limits / Alerts ----
export const queryQuotas = (params?: Record<string, any>) =>
  request<PaginatedResponse<QuotaPolicyItem>>(`${API}/quotas`, {
    method: 'GET',
    params
  });

export const queryQuotaStatus = (params?: {
  scope_type?: string;
  scope_id?: number;
}) =>
  request<{ items: QuotaStatusItem[] }>(`${API}/quotas/status`, {
    method: 'GET',
    params
  });

export const createQuota = (data: Partial<QuotaPolicyItem>) =>
  request<QuotaPolicyItem>(`${API}/quotas`, {
    skipErrorHandler: true,
    method: 'POST',
    data
  });

export const updateQuota = (id: number, data: Partial<QuotaPolicyItem>) =>
  request<QuotaPolicyItem>(`${API}/quotas/${id}`, {
    skipErrorHandler: true,
    method: 'PUT',
    data
  });

export const deleteQuota = (id: number) =>
  request<void>(`${API}/quotas/${id}`, {
    skipErrorHandler: true,
    method: 'DELETE'
  });

export const resetQuota = (id: number) =>
  request<QuotaPolicyItem>(`${API}/quotas/${id}/reset`, {
    skipErrorHandler: true,
    method: 'POST'
  });

export const queryRateLimits = (params?: Record<string, any>) =>
  request<PaginatedResponse<RateLimitPolicyItem>>(`${API}/rate-limits`, {
    method: 'GET',
    params
  });

export const createRateLimit = (data: Partial<RateLimitPolicyItem>) =>
  request<RateLimitPolicyItem>(`${API}/rate-limits`, {
    skipErrorHandler: true,
    method: 'POST',
    data
  });

export const updateRateLimit = (
  id: number,
  data: Partial<RateLimitPolicyItem>
) =>
  request<RateLimitPolicyItem>(`${API}/rate-limits/${id}`, {
    skipErrorHandler: true,
    method: 'PUT',
    data
  });

export const deleteRateLimit = (id: number) =>
  request<void>(`${API}/rate-limits/${id}`, {
    skipErrorHandler: true,
    method: 'DELETE'
  });

export const queryRateLimitGatewaySpec = () =>
  request<Record<string, any>>(`${API}/rate-limits/gateway-spec`, {
    skipErrorHandler: true,
    method: 'GET'
  });

export const queryAlertChannels = (params?: {
  page?: number;
  perPage?: number;
}) =>
  request<PaginatedResponse<AlertChannelItem>>(`${API}/alerts/channels`, {
    method: 'GET',
    params
  });

export const createAlertChannel = (
  data: Partial<AlertChannelItem> & { secrets?: Record<string, string> }
) =>
  request<AlertChannelItem>(`${API}/alerts/channels`, {
    method: 'POST',
    data
  });

export const updateAlertChannel = (
  id: number,
  data: Partial<AlertChannelItem> & { secrets?: Record<string, string> }
) =>
  request<AlertChannelItem>(`${API}/alerts/channels/${id}`, {
    method: 'PUT',
    data
  });

export const deleteAlertChannel = (id: number) =>
  request<void>(`${API}/alerts/channels/${id}`, { method: 'DELETE' });

export const testAlertChannel = (id: number) =>
  request<{ ok: boolean; detail: string }>(
    `${API}/alerts/channels/${id}/test`,
    { method: 'POST' }
  );

export const queryAlertRules = (params?: { page?: number; perPage?: number }) =>
  request<PaginatedResponse<AlertRuleItem>>(`${API}/alerts/rules`, {
    method: 'GET',
    params
  });

export const createAlertRule = (data: Partial<AlertRuleItem>) =>
  request<AlertRuleItem>(`${API}/alerts/rules`, { method: 'POST', data });

export const updateAlertRule = (id: number, data: Partial<AlertRuleItem>) =>
  request<AlertRuleItem>(`${API}/alerts/rules/${id}`, { method: 'PUT', data });

export const deleteAlertRule = (id: number) =>
  request<void>(`${API}/alerts/rules/${id}`, { method: 'DELETE' });

export const queryAlertEvents = (
  params?: {
    page?: number;
    perPage?: number;
    status?: string;
    severity?: string;
  },
  options?: { skipErrorHandler?: boolean }
) =>
  request<PaginatedResponse<AlertEventItem>>(`${API}/alerts/events`, {
    method: 'GET',
    params,
    ...(options?.skipErrorHandler ? { skipErrorHandler: true } : {})
  });

export const ackAlertEvent = (id: number) =>
  request<AlertEventItem>(`${API}/alerts/events/${id}/ack`, {
    method: 'POST'
  });

// ---- Billing & Reports ----
export const queryCurrentExchangeRate = () =>
  request<BillingExchangeRate>(`${API}/billing/exchange-rates/current`, {
    method: 'GET'
  });
export const queryExchangeRateHistory = () =>
  request<BillingExchangeHistory[]>(`${API}/billing/exchange-rates`, {
    method: 'GET'
  });
export const publishExchangeRates = (data: PublishExchangeRates) =>
  request<BillingExchangeHistory>(`${API}/billing/exchange-rates`, {
    method: 'POST',
    data
  });

export const queryBillingTargets = () =>
  request<BillingTarget[]>(`${API}/billing/targets`, { method: 'GET' });
export const queryBillingPlans = () =>
  request<BillingPlan[]>(`${API}/billing/plans`, { method: 'GET' });
export const createBillingPlan = (data: BillingPlanDraft) =>
  request<BillingPlan>(`${API}/billing/plans`, {
    method: 'POST',
    data: { ...data, enabled: false }
  });
export const activateBillingPlan = (id: number) =>
  request<BillingPlan>(`${API}/billing/plans/${id}/activate`, {
    method: 'POST'
  });
export const endBillingPlan = (id: number, last_month: string) =>
  request<BillingPlan>(`${API}/billing/plans/${id}/end`, {
    method: 'PUT',
    data: { last_month }
  });
export const deleteBillingPlan = (id: number) =>
  request<void>(`${API}/billing/plans/${id}`, { method: 'DELETE' });
export const previewBilling = (data: TrialRequest) =>
  request<TrialResult>(`${API}/billing/preview`, { method: 'POST', data });

export const queryPricingRates = (params?: { meter_type?: string }) =>
  request<PricingRateItem[]>(`${API}/billing/rates`, { method: 'GET', params });

export interface ComputeQuoteTarget {
  name: string;
  clusters: number[];
  accelerated: boolean;
}
export interface ComputeQuote {
  meter_type: string;
  unit_scale: BillingValue;
  unit_price: BillingValue;
  currency: string;
  time_band: 'standard' | 'peak' | 'off_peak';
  is_overage: boolean;
}
export const queryComputePrices = (
  items: ComputeQuoteTarget[],
  owner_principal_id?: number
) =>
  request<(ComputeQuote | null)[]>(`${API}/billing/rates/compute-preview`, {
    method: 'POST',
    data: { items, owner_principal_id },
    skipErrorHandler: true
  });

export const createPricingRate = (data: Partial<PricingRateItem>) =>
  request<PricingRateItem>(`${API}/billing/rates`, { method: 'POST', data });

export const updatePricingRate = (id: number, data: Partial<PricingRateItem>) =>
  request<PricingRateItem>(`${API}/billing/rates/${id}`, {
    method: 'PUT',
    data
  });

export const deletePricingRate = (id: number) =>
  request<void>(`${API}/billing/rates/${id}`, { method: 'DELETE' });

export const queryCostCenters = () =>
  request<CostCenterItem[]>(`${API}/billing/cost-centers`, { method: 'GET' });

export const createCostCenter = (data: Partial<CostCenterItem>) =>
  request<CostCenterItem>(`${API}/billing/cost-centers`, {
    method: 'POST',
    data
  });

export const updateCostCenter = (id: number, data: Partial<CostCenterItem>) =>
  request<CostCenterItem>(`${API}/billing/cost-centers/${id}`, {
    method: 'PUT',
    data
  });

export const deleteCostCenter = (id: number) =>
  request<void>(`${API}/billing/cost-centers/${id}`, { method: 'DELETE' });

export const queryCostCenterAssignments = (costCenterId: number) =>
  request<CostCenterAssignmentItem[]>(
    `${API}/billing/cost-centers/${costCenterId}/assignments`,
    { method: 'GET' }
  );

export const createCostCenterAssignment = (
  costCenterId: number,
  data: { scope_type: string; target_ref: string }
) =>
  request<CostCenterAssignmentItem>(
    `${API}/billing/cost-centers/${costCenterId}/assignments`,
    { method: 'POST', data }
  );

export const deleteCostCenterAssignment = (
  costCenterId: number,
  assignmentId: number
) =>
  request<void>(
    `${API}/billing/cost-centers/${costCenterId}/assignments/${assignmentId}`,
    { method: 'DELETE' }
  );

export const queryBillingBudgets = () =>
  request<BillingBudgetItem[]>(`${API}/billing/budgets`, { method: 'GET' });

export const createBillingBudget = (data: Partial<BillingBudgetItem>) =>
  request<BillingBudgetItem>(`${API}/billing/budgets`, {
    method: 'POST',
    data
  });

export const updateBillingBudget = (
  id: number,
  data: Partial<BillingBudgetItem>
) =>
  request<BillingBudgetItem>(`${API}/billing/budgets/${id}`, {
    method: 'PUT',
    data
  });

export const deleteBillingBudget = (id: number) =>
  request<void>(`${API}/billing/budgets/${id}`, { method: 'DELETE' });

export const queryBillingSummary = (params?: {
  start_date?: string;
  end_date?: string;
  currency?: string;
  owner_principal_id?: number;
}) =>
  request<BillingSummary>(`${API}/billing/summary`, { method: 'GET', params });

export const queryBillingBreakdown = (params?: Record<string, any>) =>
  request<PaginatedResponse<BillingLineItem>>(`${API}/billing/breakdown`, {
    method: 'GET',
    params
  });

export const exportBillingBreakdown = (data: {
  format: 'csv' | 'xlsx';
  start_date?: string;
  end_date?: string;
  meter_type?: string;
}) =>
  downloadBlob(
    `${FETCH_API}/billing/breakdown/export`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    },
    `billing-breakdown.${data.format}`
  );

export const queryBillingReport = (params: {
  dimension: string;
  start_date?: string;
  end_date?: string;
  currency?: string;
}) =>
  request<BillingReport>(`${API}/billing/report`, { method: 'GET', params });

export const exportBillingReport = (data: {
  dimension: string;
  format: 'csv' | 'xlsx';
  start_date?: string;
  end_date?: string;
  currency?: string;
}) =>
  downloadBlob(
    `${FETCH_API}/billing/report/export`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    },
    `billing-report-${data.dimension}.${data.format}`
  );

export const queryBillingInvoices = (params?: {
  page?: number;
  perPage?: number;
  billing_period?: string;
}) =>
  request<PaginatedResponse<BillingInvoiceItem>>(`${API}/billing/invoices`, {
    method: 'GET',
    params
  });

export const generateBillingInvoice = (data: {
  owner_principal_id: number;
  billing_period: string;
  currency?: string;
}) =>
  request<BillingInvoiceItem>(`${API}/billing/invoices/generate`, {
    method: 'POST',
    data
  });

export const recalculateBillingInvoice = (id: number) =>
  request<BillingInvoiceItem>(`${API}/billing/invoices/${id}/recalculate`, {
    method: 'POST'
  });

export const issueBillingInvoice = (id: number) =>
  request<BillingInvoiceItem>(`${API}/billing/invoices/${id}/issue`, {
    method: 'POST'
  });

export const exportBillingInvoice = (
  id: number,
  format: 'csv' | 'xlsx' = 'csv'
) =>
  downloadBlob(
    `${FETCH_API}/billing/invoices/${id}/export?format=${format}`,
    { method: 'GET' },
    `invoice-${id}.${format}`
  );

export const exportResourceEvents = (data: {
  format: 'csv' | 'xlsx';
  start_date?: string;
  end_date?: string;
  resource_type?: string;
  resource_name?: string;
  event_types?: string;
}) =>
  downloadBlob(
    `${FETCH_API}/usage/resource-events/export`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    },
    `resource-events.${data.format}`
  );

// ---- Topology & HA ----
export const queryTopologyGraph = (params?: {
  cluster_id?: number;
  model_id?: number;
  only_anomalies?: boolean;
  include_routes?: boolean;
  include_gpu_instances?: boolean;
  aggregate_level?: 'full' | 'worker';
}) =>
  request<TopologyGraph>(`${API}/topology/graph`, {
    method: 'GET',
    params
  });

export const queryHAStatus = () =>
  request<HAStatus>(`${API}/system/ha/status`, { method: 'GET' });

export const stepDownHALeader = () =>
  request<{ stepped_down: boolean }>(`${API}/system/ha/step-down`, {
    method: 'POST'
  });
