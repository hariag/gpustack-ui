import { getCatalog, WorkspaceCatalogError } from './contract';

export class WorkspaceSessionError extends Error {}

type QualifiedCatalog = { payload: unknown; isAdmin: boolean };

export type WorkspaceQualification =
  | { kind: 'loading' | 'blocked' | 'error'; generation: number }
  | { kind: 'ready'; generation: number; catalog: QualifiedCatalog };

export async function qualifyWorkspace(
  transport: typeof fetch,
  expectedUserId: number,
  signal: AbortSignal
): Promise<QualifiedCatalog> {
  signal.throwIfAborted();
  const identity = await transport('/v2/users/me', {
    method: 'GET',
    credentials: 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    headers: { Accept: 'application/json' },
    signal
  });
  if (identity.status === 401 || identity.status === 403)
    throw new WorkspaceSessionError('workspace sign-in changed');
  if (!identity.ok) throw new Error('workspace identity unavailable');
  const user = await identity.json();
  signal.throwIfAborted();
  if (
    !Number.isSafeInteger(expectedUserId) ||
    expectedUserId <= 0 ||
    user?.id !== expectedUserId ||
    typeof user.is_admin !== 'boolean' ||
    user.require_password_change === true
  )
    throw new WorkspaceSessionError('workspace identity changed');
  try {
    const payload = await getCatalog(transport, signal);
    signal.throwIfAborted();
    return { payload, isAdmin: user.is_admin };
  } catch (error) {
    if (
      error instanceof WorkspaceCatalogError &&
      [401, 403].includes(error.status)
    )
      throw new WorkspaceSessionError('workspace sign-in changed');
    throw error;
  }
}

export function createWorkspaceQualification(
  qualify: (signal: AbortSignal) => Promise<QualifiedCatalog>,
  show: (state: WorkspaceQualification) => void
) {
  let generation = 0;
  let current: AbortController | undefined;
  let disposed = false;

  const abort = () => {
    current?.abort();
    current = undefined;
  };
  return {
    hide() {
      if (disposed) return;
      abort();
      show({ kind: 'loading', generation: ++generation });
    },
    refresh(supersede = false) {
      if (disposed || (current && !supersede)) return;
      abort();
      const controller = new AbortController();
      current = controller;
      const requestGeneration = ++generation;
      show({ kind: 'loading', generation: requestGeneration });
      // Pair event bursts and discard React StrictMode's throwaway mount
      // before it reaches even the headerless identity request.
      void Promise.resolve()
        .then(async () => {
          controller.signal.throwIfAborted();
          const catalog = await qualify(controller.signal);
          if (current !== controller || controller.signal.aborted) return;
          current = undefined;
          show({ kind: 'ready', generation: requestGeneration, catalog });
        })
        .catch((error: unknown) => {
          if (current !== controller || controller.signal.aborted) return;
          current = undefined;
          show({
            kind: error instanceof WorkspaceSessionError ? 'blocked' : 'error',
            generation: requestGeneration
          });
        });
    },
    dispose() {
      disposed = true;
      abort();
    }
  };
}
