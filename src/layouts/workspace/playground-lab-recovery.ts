/** Per-tab pointer only. The server, never browser storage, grants access. */
type Scope = { actorId: number; organizationId: number };
type TabStorage = Pick<
  Storage,
  'getItem' | 'setItem' | 'removeItem' | 'length' | 'key'
>;

const prefix = 'gpustack.ossWorkspace.submission.v1.';
const ttl = 14 * 60 * 1000; // The server expires lookups after 15 minutes.
const maxReferencesPerTab = 16;
const referencePattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u;

export function isSubmissionReference(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length === 36 &&
    referencePattern.test(value)
  );
}

function referenceKey({ actorId, organizationId }: Scope) {
  return `${prefix}${actorId}.${organizationId}`;
}

function parse(raw: string | null, now: number): string | undefined {
  if (!raw || raw.length > 80) return undefined;
  const [ref, expires, ...extra] = raw.split(':');
  const time = Number(expires);
  return isSubmissionReference(ref) &&
    !extra.length &&
    /^[0-9]{1,16}$/u.test(expires ?? '') &&
    Number.isSafeInteger(time) &&
    now < time &&
    time - now <= ttl
    ? ref
    : undefined;
}

export function recoveryStorage() {
  return window.sessionStorage;
}

export type LabStorage = () => TabStorage;

export function recentSubmission(store: LabStorage, scope: Scope) {
  return parse(store().getItem(referenceKey(scope)), Date.now());
}

export function rememberSubmission(
  store: LabStorage,
  scope: Scope,
  ref: string
) {
  if (!isSubmissionReference(ref)) return false;
  const storage = store();
  const key = referenceKey(scope);
  const now = Date.now();
  const keys = referenceKeys(storage).filter((name) =>
    name.startsWith(`${prefix}${scope.actorId}.`)
  );
  let liveOtherReferences = 0;
  for (const other of keys) {
    if (other === key) continue;
    if (parse(storage.getItem(other), now)) liveOtherReferences++;
    else storage.removeItem(other);
  }
  if (liveOtherReferences >= maxReferencesPerTab) return false;
  const entry = `${ref}:${now + ttl}`;
  storage.setItem(key, entry);
  return storage.getItem(key) === entry;
}

function referenceKeys(storage: TabStorage) {
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key?.startsWith(prefix)) keys.push(key);
  }
  return keys;
}

export function forgetSubmission(store: LabStorage, scope: Scope) {
  store().removeItem(referenceKey(scope));
}

export function forgetActorSubmissions(store: LabStorage, actorId: number) {
  const storage = store();
  for (const key of referenceKeys(storage)) {
    if (key.startsWith(`${prefix}${actorId}.`)) storage.removeItem(key);
  }
}
