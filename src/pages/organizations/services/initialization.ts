import { isPrincipalId } from '../config';

const path = '/v2/organization-initialization';
const policy = 'active-local-human-password-ready-v1';
const invalid = () => new InitializationError(502);

export class InitializationError extends Error {
  constructor(public readonly status: number) {
    super('Organization initialization is unavailable');
  }
}
export interface OwnerCandidate {
  id: number;
  label: string;
}
export interface InitializationFields {
  name: string;
  display_name?: string;
  description?: string;
  initial_owner_id: number;
}
export const validOrganizationName = (name: unknown): name is string =>
  typeof name === 'string' &&
  name.length <= 63 &&
  /^[a-z](?:[a-z0-9-]*[a-z0-9])?$/.test(name) &&
  !['personal', 'global', 'system', 'system-toolkit'].includes(name) &&
  !/^user-[0-9]+$/.test(name);

function object(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || !value || Array.isArray(value))
    throw invalid();
  return value as Record<string, unknown>;
}

function candidate(value: unknown): OwnerCandidate {
  const row = object(value);
  if (
    !isPrincipalId(row.id) ||
    typeof row.label !== 'string' ||
    !row.label.trim()
  )
    throw invalid();
  return { id: row.id, label: row.label };
}

export function createInitializationClient(transport: typeof fetch) {
  const request = async (
    uri: string,
    signal: AbortSignal,
    body?: InitializationFields
  ) => {
    const response = await transport(uri, {
      method: body ? 'POST' : 'GET',
      redirect: 'error',
      cache: 'no-store',
      credentials: 'same-origin',
      signal,
      headers: body
        ? { Accept: 'application/json', 'Content-Type': 'application/json' }
        : { Accept: 'application/json' },
      ...(body ? { body: JSON.stringify(body) } : {})
    });
    signal.throwIfAborted();
    if (!response.ok) throw new InitializationError(response.status);
    if (response.status !== (body ? 201 : 200)) throw invalid();
    const value = object(await response.json());
    signal.throwIfAborted();
    return value;
  };
  return {
    async requireActor(id: number, signal: AbortSignal) {
      const user = await request('/v2/users/me', signal);
      if (user.id !== id || user.is_admin !== true)
        throw new InitializationError(403);
    },
    async candidates(q: string, after: number, signal: AbortSignal) {
      const qs = new URLSearchParams({
        after: String(after),
        limit: '20',
        q: q.trim().slice(0, 96)
      });
      const data = await request(`${path}/candidates?${qs}`, signal);
      if (
        data.policy !== policy ||
        !Array.isArray(data.items) ||
        data.items.length > 20
      )
        throw invalid();
      let previous = after;
      const items = data.items.map((value: unknown) => {
        const row = candidate(value);
        if (row.id <= previous) throw invalid();
        previous = row.id;
        return row;
      });
      if (data.after !== null && (!items.length || data.after !== previous))
        throw invalid();
      return { items, after: data.after === null ? null : previous };
    },
    async create(fields: InitializationFields, signal: AbortSignal) {
      if (
        !validOrganizationName(fields.name) ||
        !isPrincipalId(fields.initial_owner_id)
      )
        throw new InitializationError(422);
      const { name, display_name, description, initial_owner_id } = fields;
      const result = await request(path, signal, {
        name,
        ...(display_name ? { display_name } : {}),
        ...(description ? { description } : {}),
        initial_owner_id
      });
      const owner = candidate(result.initial_owner);
      const org = object(result.organization);
      if (
        result.role !== 'owner' ||
        owner.id !== initial_owner_id ||
        !isPrincipalId(org.id) ||
        org.name !== name ||
        org.is_personal !== false ||
        org.is_platform !== false
      )
        throw invalid();
      return { id: org.id, name, owner };
    }
  };
}
