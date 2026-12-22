# Organization-only protected CPU Playground (independent review)

Default off. Both the organization workbench and
`ENABLE_OSS_ORGANIZATION_PROTECTED_PLAYGROUND=true` are required.
Enterprise and regular Playground are not changed. The optional CPU-review
navigation only appears after an eligible protected model is confirmed for
the current signed-in actor and explicit organization. The ordinary workspace
header exposes a read-only catalog status and explicit recheck while this
actor has an eligible organization scope but no confirmed model. An empty or
unconfirmed catalog does not disclose a model, expose Send, or trigger chat.
A recheck uses the same protected catalog transport and scope, without fallback.
No discovery UI or request is enabled by default. HTTPS is required
outside a loopback isolation fixture. Do not publish a public gateway route.

The only inference transport is the dedicated native-review-2 contract in
`hariag/gpustack` at `249ffef9c7e4f1e400a176fb870735f7c0445e79`. It reads
`/internal/workspace-protected/v1/models` and sends a single explicit
`POST /internal/workspace-protected/v1/chat/completions`. Both send the
expected browser actor and explicit organization with a same-origin normal
login session. The backend independently requires the current JWT actor to
match the expected actor; the selector grants no rights. UI probes standard
`/v2/users/me` before the catalog and before releasing a response, and
requires a successful matching server marker/no-store header. No legacy
or ordinary OpenAI fallback, URL redirects or automatic retry.

Only one text message and bounded non-streaming output are supported. A
changed scope/auth context aborts the old browser work and discards late
results. A forbidden or withdrawn route removes the current prompt,
response, model and action. Stopping the wait is not an acknowledgement
that an already-admitted model stopped. A failed or unknown response cannot
be treated as ºw^~)Þtdid not run. Prompts and responses are not persisted.

This is for a trusted private launcher with actual CPU Worker preparation,
authenticated reverse transport, epoch/placement admission and PostgreSQL
accounting. It is not support for ordinary Worker startup, public gateways,
GPU, SSE, deployment activation, API keys or commercial billing.
