# Protected organization Playground: review contract and acceptance gates

Status: blocked pending a server contract; no UI feature enabled. Baselines:
UI `f548354488647f8bb7202398542e068a0d21a6d8` and backend #47
`3846c1601773637b6585febd7abff6f43672c242`.

## What exists

- Stock `GET /v1/models` is scoped to accessible routes with ready targets.
  It does not attest enrollment, a protected worker, or the policy's liveness.
  `GET /v2/my-models` is only a callable-route inventory; `GET /v2/models`
  is deployment management and is not a Playground catalog.
- On the dedicated review Server with gateway disabled, stock
  `POST /v1/chat/completions` can claim an operator-enrolled canonical route
  after standard authentication and inference-scope checks. An actual normal
  user cookie and one explicit organization selector are required; live roles
  and route grants are checked. The existing executor is non-streaming and
  binds the exact local target, preparation, attempt, quota and usage to
  the selected consumer. The #47 tree attaches this policy in the isolated
  verification launcher, not in ordinary Server startup.
- An unenrolled route, a removed enrollment, or an absent policy causes the
  stock chat handler to continue into ordinary routing rather than prove a
  protected denial. An earlier positive directory response cannot fix this
  race; pinned display names, browser headers alone and client flags are
  insufficient. The regular UI chat hook requests streaming; the historical
  workspace lab UI names endpoints not mounted in #47. Neither can be
  enabled as-is.
- Isolated protected CPU HTTP and committed-use proofs cover the existing
  executor, not a protected browse-and-send browser contract. Metadata-only
  zero-replica model configurations are explicitly not ready targets.

## Smallest proposed server contract

Extend the existing `GET /v1/models` and `POST /v1/chat/completions` rather
than invent a new v2 family. The chosen protected intent must be explicit
on *both* operations and validated immediately; an ordinary Server, gateway,
unsupported version, or absent policy must reject that intent before any
ordinary name dispatch. An unknown header on a stock server can be silently
ignored; it is not a safe activation fence. Implement a server-negotiated,
operator-only same-origin ingress restricted to these two methods and
normal authentication, with no last-resort forwarding into the default
Server. Prove default Server and misconfigured ingress never receive a
protected command before exposing the feature. The operator flag itself
does not establish identity or route access.

1. For the catalog, after normal login/permissions and one explicit Org,
   intersect published names with canonical persisted route enrollment,
   fresh route access, ready placement, and vetted authenticated worker
   binding. Return no raw worker attributes or hidden route identities.
   A verified, compatible empty catalog is distinct from an unavailable or
   disabled ingress. A capability marker confirms only the contract, not
   dispatch permission.
2. For chat, under the *same* protected intent and scope, verify all those
   checks again immediately before preparation and departure, using the
   same canonical placement. Reject a lost enrollment, role, grant, worker
   or renamed/replaced route; never fall through, retry by alias, follow
   redirects or dispatch through standard routing. Start with ordinary
   human cookies, single text turn, bounded output, exact `stream:false`
   and native durable per-attempt admission, settlement and usage. Do not
   imply support for streaming, browser cancellation of model execution,
   API-key copying, GPU, billing, gateway/Higress, or exactly-once separate
   user retries. Prefer server-minted selection/context binding if a route
   can be deleted and recreated under the same name.
3. UI: only explicit Org Owner/Member or authorized platform Admin with a
   freshly verified scope in the same authenticated browser; never
   Personal or platform All. Shared enrolled access is not
   management. Render only after a live compatible capability check on
   the protected ingress. Use the standard visual language, clear CPU
   review label, an empty state with no alternate endpoint, and no
   persisted prompts or keys. Switching Org or actor aborts old reads/body
   rendering, clears model/input/result, and ignores late responses.
   Recheck on each Send. No automatic retries on conflict, disconnect or
   ambiguous completion. Redact prompt/response from diagnostics.

## Acceptance before a UI toggle is allowed

| Case | Expected observable result |
| --- | --- |
| Default Server; disabled review; wrong gateway | Feature hidden; no protected dispatch and no change to legacy traffic. |
| Normal cookie Owner and Member A; scoped Admin A | Actual ready enrolled CPU model listed and one bounded completion per explicit send. |
| Personal, admin All, no/duplicate scope, invalid or stale cookie, API key | No protected dispatch or ordinary fallback. |
| B has no grant; B gains and loses a permitted shared route | Never leak inaccessible target; live access removal cannot be overridden by a stale option. |
| Ready ordinary route, zero replicas, missing worker, stale or removed enrollment | Never selectable for protected traffic; raw attempt through protected ingress and alias cannot dispatch. |
| Remove membership/grant/enrollment between browse and send; replace same name | Existing browser cookie cannot send or see old response; protected attempt never gets ordinary dispatch. |
| 429, stream request, redirect, dropped body, move A to B during flight | No transparent retry or fallback, no cross-tenant render; report unknown execution independently of aborted display. |
| Exact protected request and durable CPU completion | Verify actual model I/O and worker-bound prepare/dispatch, single native PG usage row scoped to consumer; deny cases show no dispatch, cross-org usage remains inaccessible. |

Run against the **same** exact UI and an isolated authenticated actual
CPU Worker + Server + PostgreSQL candidate; first show ordinary HTTP,
then regular Chromium login/selection/send and tab changes. Use existing
small artifacts, no GPU, no real customer data, and clean the isolated
runtime. Synthetic browser tests are supplemental and cannot unlock the
feature. Deployment, externally exposed ingress and separate runtime
support remain subsequent gates.
