# Protected Playground discovery: empty-to-ready review

Baseline: `ca336d6a7fd5b8fe563919ac7e1a50cefd3d274f`. The workspace header
only rendered protected navigation after the catalog had returned a model;
the page-local Retry button was not reachable from normal navigation if the
initial catalog was empty. A readiness-only change does not change the
catalog hook's actor, organization, session generation, or retry nonce.

The candidate changes only the workspace header presentation. A qualified
organization actor sees the existing generic loading/empty/unavailable state
and a read-only recheck. The button is disabled while loading. The existing
eligible navigation remains gated on the current catalog; the protected
chat page and server authorization are unchanged. A revoked/unknown scope
has no discovery controls. No polling or fallback is added.

## Evidence

Using the existing local React 18.3.1, Ant Design 6.3.7, and JSDOM 26.1.0
dependencies, the existing five contract tests and three new navigation
rendering tests passed (8/8). Run from this checkout with:

```sh
pnpm test src/layouts/workspace/__tests__/protected-playground-contract.test.ts src/layouts/workspace/__tests__/protected-playground-navigation.test.tsx
```

An isolated source-extracted DOM fixture used the actual catalog hook,
protected client and exact baseline header fragment (baseline blob
`86d31e41b87eff7abb9abfc49faadcf68ca69004`), then the candidate component.
Only the management transport and the unrelated workspace shell were
fixture-backed. The same synthetic Member/organization/session had an empty
catalog, then the fixture made an eligible model available without a scope
change. Baseline: no visible recheck. Candidate: one actual DOM click on
Retry revealed the navigation after the current catalog returned the model;
the navigation callback ran once, with zero chat POSTs in both variants.
Disabling authority removed both controls and caused no additional reads.

This is a JSDOM source-extracted interaction test, not a full workspace
browser or live backend reproduction. A local Chromium 158 attempt timed
out without a DOM verdict; no browser sandbox settings were changed. No
GPUStack host, inference, deployment, route or production data was touched.
The next acceptance gate is a fixture-backed normal full workspace browser
journey, then a real eligible deployment/route owned by the same actor. The
existing live 5-token receipt does not cover this discovery transition or
the fixed 64-token Send action.
