import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Scope } from '../contract';
import { resolvePlaygroundLabAuthority } from '../playground-lab-access';

const owner: Scope = { value: 'org:32', id: 32, label: 'A', role: 'owner' };
const member: Scope = { value: 'org:32', id: 32, label: 'A', role: 'member' };

test('the lab requires the opt-in and fully qualified explicit membership', () => {
  assert.equal(resolvePlaygroundLabAuthority(false, owner, 12, 1), undefined);
  assert.equal(
    resolvePlaygroundLabAuthority(true, undefined, 12, 1),
    undefined
  );
  assert.equal(
    resolvePlaygroundLabAuthority(true, { ...owner, value: 'personal' }, 12, 1),
    undefined
  );
  assert.equal(
    resolvePlaygroundLabAuthority(true, { ...owner, value: 'platform' }, 12, 1),
    undefined
  );
  assert.equal(
    resolvePlaygroundLabAuthority(true, { ...owner, role: undefined }, 12, 1),
    undefined
  );
  assert.equal(
    resolvePlaygroundLabAuthority(true, { ...owner, value: 'org:99' }, 12, 1),
    undefined
  );
  for (const scope of [owner, member]) {
    assert.deepEqual(resolvePlaygroundLabAuthority(true, scope, 12, 4), {
      kind: 'organization',
      organizationId: 32,
      actorId: 12,
      sessionEpoch: 4
    });
  }
  assert.equal(resolvePlaygroundLabAuthority(true, owner, 32, 1), undefined);
  assert.equal(resolvePlaygroundLabAuthority(true, owner, 12, -1), undefined);
});
