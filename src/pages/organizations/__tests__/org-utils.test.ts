import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  filterAvailablePrincipals,
  formatOrgDeleteConflict,
  isInheritedOrgMember
} from '../org-utils';

test('filterAvailablePrincipals excludes already-added principal IDs', () => {
  const directory = [
    { id: 1, name: 'alice', full_name: 'Alice Chen' },
    { id: 2, name: 'bob', full_name: 'Bob Li' },
    { id: 3, name: 'carol' }
  ];
  const existing = [{ principal_id: 2 }];
  assert.deepEqual(filterAvailablePrincipals(directory, existing), [
    { value: 1, label: 'Alice Chen (alice)' },
    { value: 3, label: 'carol' }
  ]);
});

test('isInheritedOrgMember returns true only when member is effective via a group', () => {
  assert.equal(isInheritedOrgMember({ effective_via_group: 'ml-team' }), true);
  assert.equal(isInheritedOrgMember({ effective_via_group: true }), true);
  assert.equal(isInheritedOrgMember({ effective_via_group: false }), false);
  assert.equal(isInheritedOrgMember({ effective_via_group: null }), false);
  assert.equal(isInheritedOrgMember({}), false);
});

test('formatOrgDeleteConflict formats blocking resource counts and fallback message', () => {
  assert.equal(
    formatOrgDeleteConflict({
      message: 'Cannot delete',
      blocking_resources: { models: 2, api_keys: 3, clusters: 0 }
    }),
    'Cannot delete (models: 2, api_keys: 3)'
  );
  assert.equal(formatOrgDeleteConflict({ message: 'Conflict' }), 'Conflict');
  assert.equal(formatOrgDeleteConflict(null), null);
});
