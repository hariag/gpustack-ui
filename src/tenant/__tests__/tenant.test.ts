import assert from 'node:assert/strict';
import { test } from 'node:test';
import { computeTenantAccess } from '../access';
import {
  getTenantRequestHeaders,
  injectTenantHeadersInterceptor
} from '../headers';
import {
  clearTenantScope,
  reconcileTenantScope,
  setCurrentTenantScope
} from '../scope-store';

test('reconcileTenantScope handles admin, owner, member, personal, and stale scopes', () => {
  const orgs = [
    {
      organization: {
        id: 10,
        name: 'acme',
        display_name: 'Acme',
        is_personal: false
      },
      role: 'owner' as const
    },
    {
      organization: {
        id: 11,
        name: 'beta',
        display_name: 'Beta',
        is_personal: false
      },
      role: 'member' as const
    },
    {
      organization: { id: 99, name: 'personal-1', is_personal: true },
      role: 'owner' as const
    }
  ];

  // Platform admin defaults to platform_all
  assert.deepEqual(reconcileTenantScope({ is_admin: true }, orgs, null), {
    kind: 'platform_all'
  });
  // Platform admin can keep selected org
  assert.deepEqual(
    reconcileTenantScope({ is_admin: true }, orgs, {
      kind: 'organization',
      id: 11,
      name: 'beta',
      role: 'owner'
    }),
    {
      kind: 'organization',
      id: 11,
      name: 'beta',
      displayName: 'Beta',
      role: 'member'
    }
  );
  // Non-admin with stale platform_all falls back to first non-personal org
  assert.deepEqual(
    reconcileTenantScope({ is_admin: false }, orgs, { kind: 'platform_all' }),
    {
      kind: 'organization',
      id: 10,
      name: 'acme',
      displayName: 'Acme',
      role: 'owner'
    }
  );
  // Non-admin with no org falls back to personal
  assert.deepEqual(reconcileTenantScope({ is_admin: false }, [orgs[2]], null), {
    kind: 'personal',
    id: 99,
    name: 'personal-1'
  });
});

test('computeTenantAccess enforces 5-role access matrix', () => {
  const base = {
    canSeeAdmin: false,
    canSeeOrgAdmin: false,
    canManageCurrentOrg: false,
    canSeeUser: true,
    canDelete: false,
    canLogin: true
  };

  const adminAll = computeTenantAccess(
    { ...base, canSeeAdmin: true },
    { kind: 'platform_all' }
  );
  assert.equal(adminAll.canSeeAdmin, true);
  assert.equal(adminAll.canSeeOrgAdmin, true);
  assert.equal(adminAll.canManageCurrentOrg, false);

  const adminInOrg = computeTenantAccess(
    { ...base, canSeeAdmin: true },
    { kind: 'organization', id: 1, name: 'org', role: 'member' }
  );
  assert.equal(adminInOrg.canSeeAdmin, true);
  assert.equal(adminInOrg.canSeeOrgAdmin, true);
  assert.equal(adminInOrg.canManageCurrentOrg, true);

  const ownerInOrg = computeTenantAccess(base, {
    kind: 'organization',
    id: 1,
    name: 'org',
    role: 'owner'
  });
  assert.equal(ownerInOrg.canSeeAdmin, false);
  assert.equal(ownerInOrg.canSeeOrgAdmin, true);
  assert.equal(ownerInOrg.canManageCurrentOrg, true);

  const memberInOrg = computeTenantAccess(base, {
    kind: 'organization',
    id: 1,
    name: 'org',
    role: 'member'
  });
  assert.equal(memberInOrg.canSeeAdmin, false);
  assert.equal(memberInOrg.canSeeOrgAdmin, false);
  assert.equal(memberInOrg.canManageCurrentOrg, false);

  const personal = computeTenantAccess(base, {
    kind: 'personal',
    id: 2,
    name: 'me'
  });
  assert.equal(personal.canSeeAdmin, false);
  assert.equal(personal.canSeeOrgAdmin, false);
  assert.equal(personal.canManageCurrentOrg, false);
});

test('getTenantRequestHeaders emits both org header names only for scoped contexts', () => {
  clearTenantScope();
  assert.deepEqual(getTenantRequestHeaders('GET'), {});

  setCurrentTenantScope(
    { kind: 'organization', id: 42, name: 'acme', role: 'owner' },
    { emit: false }
  );
  assert.deepEqual(getTenantRequestHeaders('GET'), {
    'X-Organization-Id': '42',
    'X-GPUStack-Organization-Id': '42'
  });

  const intercepted = injectTenantHeadersInterceptor('/v2/models', {
    method: 'GET',
    headers: { 'X-Custom': '1' }
  });
  assert.deepEqual(intercepted.options.headers, {
    'X-Organization-Id': '42',
    'X-GPUStack-Organization-Id': '42',
    'X-Custom': '1'
  });

  // Explicit header overrides default tenant header
  const overridden = injectTenantHeadersInterceptor('/v2/models', {
    method: 'GET',
    headers: { 'X-Organization-Id': '7' }
  });
  assert.equal(overridden.options.headers['X-Organization-Id'], '7');
  assert.equal(overridden.options.headers['X-GPUStack-Organization-Id'], '42');
  clearTenantScope();
});
