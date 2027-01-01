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
  sameTenantIdentity,
  scopeAfterMembershipUpdate,
  setCurrentTenantScope
} from '../scope-store';

test('a membership refresh distinguishes a rename, a downgrade and a removal', () => {
  const owner = {
    kind: 'organization',
    id: 7,
    role: 'owner',
    name: 'team'
  } as const;
  const personal = {
    organization: { id: 4, name: 'me', is_personal: true },
    role: 'owner'
  } as const;
  const other = {
    organization: { id: 6, name: 'other' },
    role: 'owner'
  } as const;
  const renamed = {
    organization: { id: 7, name: 'new name' },
    role: 'owner'
  } as const;
  const choices = [other, personal];
  assert.equal(
    sameTenantIdentity(
      owner,
      scopeAfterMembershipUpdate(owner, [renamed, ...choices], false)
    ),
    true
  );
  const member = scopeAfterMembershipUpdate(
    owner,
    [{ ...renamed, role: 'member' }, ...choices],
    false
  );
  assert.deepEqual(member, {
    ...owner,
    role: 'member',
    name: 'new name',
    displayName: undefined
  });
  assert.equal(sameTenantIdentity(owner, member), false);
  assert.equal(sameTenantIdentity(owner, null), false);
  assert.equal(sameTenantIdentity(owner, { ...owner, id: 6 }), false);
  const personalScope = scopeAfterMembershipUpdate(owner, choices, false);
  assert.deepEqual(personalScope, { kind: 'personal', id: 4, name: 'me' });
  assert.equal(sameTenantIdentity(owner, personalScope), false);
  assert.equal(
    sameTenantIdentity({ kind: 'platform_all' }, personalScope),
    false
  );
  assert.equal(
    sameTenantIdentity({ kind: 'platform_all' }, { kind: 'platform_all' }),
    true
  );
});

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
  assert.equal(adminAll.canSeeAccessAudit, true);
  assert.equal(
    computeTenantAccess(
      { ...base, canSeeAdmin: true },
      { kind: 'personal', id: 8, name: 'Admin' }
    ).canSeeAccessAudit,
    false
  );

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
  assert.equal(ownerInOrg.canSeeAccessAudit, true);

  const memberInOrg = computeTenantAccess(base, {
    kind: 'organization',
    id: 1,
    name: 'org',
    role: 'member'
  });
  assert.equal(memberInOrg.canSeeAdmin, false);
  assert.equal(memberInOrg.canSeeOrgAdmin, false);
  assert.equal(memberInOrg.canManageCurrentOrg, false);
  assert.equal(memberInOrg.canSeeAccessAudit, false);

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
    'X-TokenFlash-Organization-Id': '42'
  });

  const intercepted = injectTenantHeadersInterceptor('/v2/models', {
    method: 'GET',
    headers: { 'X-Custom': '1' }
  });
  assert.deepEqual(intercepted.options.headers, {
    'X-Organization-Id': '42',
    'X-TokenFlash-Organization-Id': '42',
    'X-Custom': '1'
  });

  // Explicit header overrides default tenant header
  const overridden = injectTenantHeadersInterceptor('/v2/models', {
    method: 'GET',
    headers: { 'X-Organization-Id': '7' }
  });
  assert.equal(overridden.options.headers['X-Organization-Id'], '7');
  assert.equal(overridden.options.headers['X-TokenFlash-Organization-Id'], '42');
  clearTenantScope();
});
