# Organization console integration review

This is the cumulative **review** candidate, not a release, production configuration, or Enterprise feature override. The existing OSS console is unchanged when the workbench is not explicitly enabled. An enabled Enterprise extension continues to take precedence. Organization creation has its own separate off-by-default frontend and backend settings.

## Lineage and route pairing

Frontend base: `hariag/gpustack-ui main c114b3c5196932492c45b3a92676a0204f0e5c28`. The feature lineage includes `feat/organization-global-context ce298af9825112e265d72b54ba6d01aed96732d9`, and the current main's Assistant, navigation, keyboard handling and saved DeepLink configuration notice. Already verified reviews `0a0373f` (native tables), `22a745c` (Owner actions), `4d9a3c8` (key descriptions), `cdeb5a5` (usage), `37de0e2` (resources), and `9617efb` (atomic creation) are ancestors, not optional cherry-picks. The historical first-Owner contract is retained for traceability.

- The older navigation/roster review `8b1270a` is not an ancestor; its roster source is identical and its table/search/navigation behavior is incorporated into the newer native candidate. Its older guarded create procedure is superseded, not reintroduced. Never call legacy `POST /v2/organizations` as a fallback; on its own it does not atomically initialize an Owner.
- Initial ownership uses backend [#45](https://github.com/hariag/gpustack/pull/45) runtime verified at `f48b638fe39e5eeaba7d0e3f83c4eeef914a32f8`; the installed feature must be explicitly enabled on a matching backend. #45's open draft is stacked on [#44](https://github.com/hariag/gpustack/pull/44) account-deactivation recovery, [#43](https://github.com/hariag/gpustack/pull/43) effective Owner protection on PostgreSQL group unlink, [#42](https://github.com/hariag/gpustack/pull/42) serialized roster writes, and [#39](https://github.com/hariag/gpustack/pull/39) G8 CPU runtime contracts. Treat these as review dependencies, not as capabilities already on main. Before release, record the final paired commit IDs and repeat the role matrix.
- The directories `/v2/users/me` and `/v2/users/me/organizations` are identity bootstrap requests without scope headers. Actual tenant queries use the explicit selected identity-qualified organization ID. Platform is a positively selected and verified context; there is no fallback from an invalid tenant to Platform or Personal.

## Role journeys and product navigation

| Journey | Supported by candidate | Boundaries to preserve |
|---|---|---|
| Platform admin | Native Organizations directory and optional first-Owner create, click into qualified workspace, then valid org reads | Admin must be reverified by the real API, default setup remains off, creating a group never silently adds the platform admin to that group |
| Personal | Callable models, visible clusters, own API keys and own request history through native console routes | No organization roster/admin ledger or org creation; personal identity is not an organization |
| Organization member | View scoped roster, owned-or-shared permitted clusters, callable routes, own keys and own request history | Cannot view/manage organization executions or organization usage audit; no org write buttons; backend must return appropriate denial if called directly |
| Effective Owner | Roster/read and explicitly confirmed ordinary-member promotion/removal, own org's key metadata and explicit revocation, organization token audit plus own request history | Existing live member keys can block removal (409); never automatically delete keys; no Owner demotion, group editing, quota edits, or rights inferred from frontend labels |
| Resource sharing recipient | List actual clusters granted to current org and models it can call | Shared is access-only: not manageable, not owned deployments. Deployment inventory is scoped to actual consumer/owner context under the existing backend contract |
| Mixed-role account switching | One workspace switcher and matching native sidebar; paths without object IDs may be retained and data is requalified | For deployment inventory switch, only a verified target Owner or qualified platform admin remains on deployments. An unqualified target opens callable models, with no reuse of prior filters/details. Clear scoped content on loss of authority. |
| New selected first Owner | Ordinary login, select created organization, verify real roster and effective role | Backend must atomically validate the current admin and target eligibility; 409 requires new lookup. Lost response is explicitly uncertain and is not automatically replayed. |

## API and rollout checkpoints

| UI | Contract |
|---|---|
| Organizations and key metadata | `/v2/organizations/{id}/members` and scoped `/v2/api-keys`. Existing scoped writes are deliberately narrow. Never display key values in inventory. |
| Usage | `/v2/usage/requests` for own rows, `/v2/usage/details` for administrator audit of consumer org rows. Successful isolated synthetic Postgres seed/UI verification does not certify gateway collection or billing. |
| Resources | `/v2/clusters` with explicit optional `mine=true`; `/v2/models` for authorized deployments, `/v2/my-models` for callable routes, with strict projections and pagination. The older experimental workspace-summary path is not used by the live list. |
| Creation | Require both `ENABLE_OSS_ORGANIZATION_WORKBENCH=true` and `ENABLE_OSS_ORGANIZATION_INITIALIZATION=true`, no Enterprise override, a positively revalidated platform admin, and a capable opted-in matching PostgreSQL backend. GET candidate directory must affirm the exact policy `active-local-human-password-ready-v1`; POST exactly once to the dedicated atomic initializer. No historical create fallback. |
| Quota, group/Owner lifecycle, deployment writes | No new frontend contract: do not expose UI for a backend draft, internal adapter, route absent from the validated runtime, or quota fixture. No quota controls, license bypass, or Enterprise code is added. Optional organization playground lab flags and transport remain separate and do not count as production inference acceptance. |

## Gate checklist

1. Full Node tests, local lint/locales, a clean diff, and frozen production build with workbench default disabled and with explicit pilot flags. Carry forward upstream startup, Assistant and current main routes unaffiliated with org scope.
2. Independently identify the final reviewer-approved backend/UI revisions; hosted CI and isolated browser PostgreSQL replay must be associated with those precise commits.
3. Use disposable actors and test data for Platform, Personal, Owner, Member, Mixed and revoked sessions. Separate actual authenticated API/browser confirmation from stubbed network loss and source-only assertions. No production organization data or credentials in tests.
4. Keep the organization pilot off until the paired release is reviewed. Do not state that review branches, a static build, or a route contract alone prove production rollout, inference, reliable metering or quotas.
