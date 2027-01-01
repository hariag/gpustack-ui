import type { GeneralKey, GroupKey, Provider } from './types';

export const commonFields = [
  'enabled',
  'provider',
  'external_auth_provider_name',
  'external_auth_default_inactive'
];
export const mappings = [
  'external_auth_name',
  'external_auth_full_name',
  'external_auth_avatar_url',
  'external_auth_groups',
  'external_auth_group_sync'
];
export const providerFields = {
  oidc: [
    'oidc_issuer',
    'oidc_client_id',
    'oidc_client_secret',
    'oidc_redirect_uri',
    'oidc_pkce',
    'oidc_skip_userinfo',
    ...mappings
  ],
  saml: [
    'saml_idp_entity_id',
    'saml_idp_server_url',
    'saml_idp_logout_url',
    'saml_idp_x509_cert',
    'saml_sp_entity_id',
    'saml_sp_acs_url',
    'saml_sp_slo_url',
    'saml_sp_x509_cert',
    'saml_sp_private_key',
    'saml_sp_attribute_prefix',
    ...mappings
  ],
  cas: [
    'cas_server_url',
    'cas_callback_url',
    'cas_validate_endpoint',
    'cas_username_attribute',
    'cas_full_name_attribute',
    'cas_avatar_attribute'
  ],
  ldap: [
    'ldap_url',
    'ldap_starttls',
    'ldap_ca_cert',
    'ldap_bind_dn',
    'ldap_bind_password',
    'ldap_user_base_dn',
    'ldap_user_filter',
    'ldap_username_attribute',
    'ldap_full_name_attribute',
    'ldap_email_attribute',
    'ldap_group_base_dn',
    'ldap_group_filter',
    'ldap_group_name_attribute',
    'ldap_group_member_attribute',
    'ldap_group_sync_enabled'
  ]
};
export const providers = Object.keys(providerFields) as Provider[];
export const generalFields = {
  server_external_url: ['server_external_url'],
  system_default_container_registry: ['system_default_container_registry'],
  server_logging: ['log_level']
};
export function isGeneralKey(key: GroupKey): key is GeneralKey {
  return key in generalFields;
}
export const observabilityFields = {
  trace_export: ['enabled', 'endpoint', 'tls', 'authorization'],
  log_export: ['enabled', 'endpoint', 'authorization'],
  log_query: ['enabled', 'url', 'authorization']
};
export const groupFields = {
  ...generalFields,
  authentication: [
    ...commonFields,
    ...new Set(Object.values(providerFields).flat())
  ],
  ...observabilityFields
};
export const groupKeys = Object.keys(groupFields) as GroupKey[];
export const secrets = [
  'oidc_client_secret',
  'saml_sp_private_key',
  'ldap_bind_password',
  'authorization'
];
export const bindings = {
  oidc: ['oidc_issuer', 'oidc_client_id'],
  saml: ['saml_idp_server_url', 'saml_idp_entity_id', 'saml_sp_entity_id'],
  cas: ['cas_server_url'],
  ldap: ['ldap_url', 'ldap_user_base_dn'],
  trace_export: ['endpoint', 'tls'],
  log_export: ['endpoint'],
  log_query: ['url']
};
export const callbacks = {
  oidc: 'oidc_redirect_uri',
  saml: 'saml_sp_acs_url',
  cas: 'cas_callback_url'
};
