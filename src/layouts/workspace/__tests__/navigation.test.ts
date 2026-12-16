import assert from 'node:assert/strict';
import test from 'node:test';
import type { Scope } from '../contract';
import {
  destinationForWorkspaceChange,
  workspaceNavigationSections,
  workspaceOverviewPath
} from '../navigation';

const owner: Scope = { value: 'org:8', id: 8, label: 'A', role: 'owner' };
const member: Scope = { value: 'org:9', id: 9, label: 'B', role: 'member' };
const personal: Scope = { value: 'personal', id: 2, label: 'Personal' };
const platform: Scope = { value: 'platform', label: 'Platform' };
const limited = { deploymentSummaryVisible: false };

test('explicit switching retains eligible shared pages and drops unavailable routes', () => {
  assert.equal(
    destinationForWorkspaceChange(
      '/models/user-models',
      owner,
      member,
      limited
    ),
    '/models/user-models'
  );
  assert.equal(
    destinationForWorkspaceChange('/api-keys', platform, member, limited),
    '/access-control/api-keys'
  );
  for (const unavailable of [
    '/dashboard',
    '/playground/chat',
    '/models/deployments',
    '/usage/billing',
    '/resources/workers'
  ]) {
    assert.equal(
      destinationForWorkspaceChange(unavailable, owner, member, limited),
      workspaceOverviewPath(member)
    );
  }
  assert.equal(
    destinationForWorkspaceChange('/models/deployments', member, owner, {
      deploymentSummaryVisible: true
    }),
    '/models/deployments'
  );
  assert.equal(
    destinationForWorkspaceChange(
      '/models/user-models',
      member,
      platform,
      limited
    ),
    '/access-control/organizations'
  );
});

test('an explicit switch keeps Members only when both scope and current path match', () => {
  const memberPath = '/access-control/organizations/8/members';
  assert.equal(
    destinationForWorkspaceChange(memberPath, owner, member, limited),
    '/access-control/organizations/9/members'
  );
  assert.equal(
    destinationForWorkspaceChange(memberPath, undefined, member, limited),
    workspaceOverviewPath(member)
  );
  assert.equal(
    destinationForWorkspaceChange(memberPath, owner, personal, limited),
    workspaceOverviewPath(personal)
  );
});

test('deployments follow effective rights; arbitrary platform and playground links are absent', () => {
  const paths = (role: Scope, deploymentSummaryVisible: boolean) =>
    workspaceNavigationSections({
      scope: workspaceOverviewPath(role),
      deploymentSummaryVisible
    }).flatMap((section) => section.items.map((item) => item.path));
  assert(paths(owner, true).includes('/models/deployments'));
  assert(!paths(member, false).includes('/models/deployments'));
  assert(!paths(owner, true).includes('/playground/chat'));
  assert(!paths(owner, true).includes('/access-control/users'));
  assert(!paths(owner, true).includes('/usage/billing'));
});
