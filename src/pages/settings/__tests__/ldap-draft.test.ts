import assert from 'node:assert/strict';
import { test } from 'node:test';
import { groupFields } from '../config';
import {
  availableProviders,
  buildUpdate,
  editDraft,
  initialDraft,
  validateDraft
} from '../config/draft';
import type { Setting } from '../config/types';

const ldapSetting: Setting = {
  key: 'authentication',
  revision: 3,
  source: 'settings',
  editable: true,
  secrets_set: ['ldap_bind_password'],
  value: {
    enabled: true,
    provider: 'ldap',
    ldap_url: 'ldaps://ldap.example.com:636',
    ldap_starttls: false,
    ldap_user_base_dn: 'ou=users,dc=example,dc=com',
    ldap_username_attribute: 'uid',
    ldap_group_sync_enabled: true
  }
};

test('availableProviders includes ldap when ldap_url is advertised', () => {
  assert.deepEqual(availableProviders(['ldap_url', 'oidc_issuer']), [
    'oidc',
    'ldap'
  ]);
});

test('validateDraft validates ldap_url scheme and required ldap_user_base_dn', () => {
  const fields = groupFields.authentication;
  const draft = initialDraft(ldapSetting, fields);
  assert.deepEqual(validateDraft(ldapSetting, fields, draft), {});

  const badUrl = editDraft(
    ldapSetting,
    fields,
    draft,
    'ldap_url',
    'https://not-ldap.example.com',
    'https://ui.example'
  );
  assert.equal(validateDraft(ldapSetting, fields, badUrl).ldap_url, 'invalidLdapUrl');

  const missingBase = editDraft(
    ldapSetting,
    fields,
    draft,
    'ldap_user_base_dn',
    null,
    'https://ui.example'
  );
  assert.equal(
    validateDraft(ldapSetting, fields, missingBase).ldap_user_base_dn,
    'required'
  );
});

test('buildUpdate keeps ldap boolean fields as false when cleared', () => {
  const fields = groupFields.authentication;
  const draft = initialDraft(ldapSetting, fields);
  const update = buildUpdate(ldapSetting, fields, {
    ...draft,
    ldap_group_sync_enabled: null,
    ldap_starttls: null
  });
  assert.deepEqual(update.changes, {
    ldap_group_sync_enabled: false,
    ldap_starttls: false
  });
});
