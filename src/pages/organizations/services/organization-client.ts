import {
  isPrincipalId,
  ORGANIZATION_HEADER,
  ORGANIZATION_PAGE_SIZE
} from '../config';
import type {
  MyOrganization,
  Organization,
  OrganizationMember,
  OrganizationPage,
  OrgRole
} from '../config/types';

export class OrganizationRequestError extends Error {
  constructor(public readonly status: number) {
    super('Organization data is unavailable');
  }
}

function record(value: unknown): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new OrganizationRequestError(502);
  }
  return value as Record<string, unknown>;
}

function array(value: unknown): unknown[] {
  if (!Array.isArray(value)) throw new OrganizationRequestError(502);
  return value;
}

const text = (value: unknown): string | null =>
  typeof value === 'string' ? value : null;

function organization(value: unknown): Organization {
  const row = record(value);
  if (!isPrincipalId(row.id)) throw new OrganizationRequestError(502);
  return {
    id: row.id,
    name: text(row.name),
    display_name: text(row.display_name),
    description: text(row.description),
    is_personal: row.is_personal === true,
    is_platform: row.is_platform === true
  };
}

function role(value: unknown): OrgRole | null {
  return value === 'owner' || value === 'member' ? value : null;
}

export function createOrganizationClient(transport: typeof fetch) {
  const request = async (path: string, signal: AbortSignal, orgId?: number) => {
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (orgId !== undefined) headers[ORGANIZATION_HEADER] = String(orgId);
    const result = await transport(path, {
      method: 'GET',
      credentials: 'same-origin',
      redirect: 'error',
      cache: 'no-store',
      headers,
      signal
    });
    signal.throwIfAborted();
    if (!result.ok) throw new OrganizationRequestError(result.status);
    try {
      const value: unknown = await result.json();
      signal.throwIfAborted();
      return value;
    } catch {
      signal.throwIfAborted();
      throw new OrganizationRequestError(502);
    }
  };

  return {
    async mine(signal: AbortSignal): Promise<MyOrganization[]> {
      return array(await request('/v2/users/me/organizations', signal)).map(
        (value) => {
          const row = record(value);
          const effective = role(row.role);
          if (!effective) throw new OrganizationRequestError(502);
          return {
            organization: organization(row.organization),
            role: effective
          };
        }
      );
    },
    async platformList(
      page: number,
      query: string,
      signal: AbortSignal
    ): Promise<OrganizationPage> {
      const params = new URLSearchParams({
        page: String(page),
        perPage: String(ORGANIZATION_PAGE_SIZE)
      });
      if (query) params.set('search', query);
      const result = record(
        await request(`/v2/organizations?${params}`, signal)
      );
      const items = array(result.items).map(organization);
      const { total } = record(result.pagination);
      if (
        typeof total !== 'number' ||
        !Number.isSafeInteger(total) ||
        total < 0 ||
        items.some((item) => item.is_personal)
      ) {
        throw new OrganizationRequestError(502);
      }
      return { items, total };
    },
    async platformOrganization(
      orgId: number,
      signal: AbortSignal
    ): Promise<Organization> {
      if (!isPrincipalId(orgId)) throw new OrganizationRequestError(404);
      const item = organization(
        await request(`/v2/organizations/${orgId}`, signal)
      );
      if (item.id !== orgId || item.is_personal)
        throw new OrganizationRequestError(502);
      return item;
    },
    async members(
      orgId: number,
      signal: AbortSignal
    ): Promise<OrganizationMember[]> {
      if (!isPrincipalId(orgId)) throw new OrganizationRequestError(404);
      const seen = new Set<number>();
      return array(
        await request(`/v2/organizations/${orgId}/members`, signal, orgId)
      ).map((value) => {
        const row = record(value);
        if (
          row.organization_id !== orgId ||
          !isPrincipalId(row.principal_id) ||
          seen.has(row.principal_id) ||
          (row.role !== null && !role(row.role)) ||
          (row.principal_kind !== 'user' && row.principal_kind !== 'group')
        )
          throw new OrganizationRequestError(502);
        seen.add(row.principal_id);
        return {
          principal_id: row.principal_id,
          principal_kind: row.principal_kind,
          principal_name: text(row.principal_name),
          principal_display_name: text(row.principal_display_name),
          role: role(row.role)
        };
      });
    }
  };
}

export type OrganizationClient = ReturnType<typeof createOrganizationClient>;
