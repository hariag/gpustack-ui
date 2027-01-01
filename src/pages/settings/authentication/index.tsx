import { EyeOutlined } from '@ant-design/icons';
import {
  Button,
  Col,
  Collapse,
  Flex,
  Input,
  Modal,
  Row,
  Typography
} from 'antd';
import { useState } from 'react';
import { EditorPanels } from '../components/editor-layout';
import { useFields, useSettingText } from '../components/fields';
import { callbacks } from '../config';
import { availableProviders, callbackUrl, editDraft } from '../config/draft';
import type { FormProps, Values } from '../config/types';

export default function Authentication(
  props: FormProps & {
    externalUrl?: string | null;
    open: string[];
    setOpen: (keys: string[]) => void;
    signing: boolean;
    setSigning: (value: boolean) => void;
  }
) {
  const { fields, externalUrl } = props;
  const origin = window.location.origin;
  const providers = availableProviders(fields);
  // Preview the same fields that enabling SSO will select. Keep the actual
  // draft untouched until the administrator changes a setting.
  const draft =
    !props.draft.enabled && !props.draft.provider && providers.length
      ? editDraft(
          props.base,
          fields,
          props.draft,
          'provider',
          providers[0],
          origin,
          externalUrl
        )
      : props.draft;
  const { provider } = draft;
  const { input, select, toggle, secret } = useFields({ ...props, draft });
  const t = useSettingText();
  const { open, setOpen, signing, setSigning } = props;
  const oidc = provider === 'oidc';
  const saml = provider === 'saml';
  const cas = provider === 'cas';
  const ldap = provider === 'ldap';
  const mapping = ldap
    ? [
        'ldap_username_attribute',
        'ldap_full_name_attribute',
        'ldap_email_attribute'
      ]
    : cas
      ? [
          'cas_username_attribute',
          'cas_full_name_attribute',
          'cas_avatar_attribute'
        ]
      : [
          'external_auth_name',
          'external_auth_full_name',
          'external_auth_avatar_url'
        ];
  const callback =
    provider && provider in callbacks
      ? callbacks[provider as keyof typeof callbacks]
      : undefined;
  const target =
    draft.oidc_issuer ||
    draft.saml_idp_server_url ||
    draft.cas_server_url ||
    draft.ldap_url;
  const requirements = { required: true };
  const columns = (items: React.ReactNode[]) => (
    <Row gutter={[24, 20]}>
      {items.map(
        (item, index) =>
          item && (
            <Col key={index} xs={24} lg={12}>
              {item}
            </Col>
          )
      )}
    </Row>
  );
  const panels = [
    {
      key: 'basic',
      icon: 'icon-shield',
      label: t('basic'),
      summary: (
        <>
          {t(
            draft.enabled ? 'common.status.enabled' : 'common.status.disabled'
          )}{' '}
          {provider?.toUpperCase()}
        </>
      ),
      children: (
        <Flex vertical gap={20}>
          {toggle('enabled', 'localLogin', 'enableSSO')}
          {columns([
            select('provider', providers),
            input('external_auth_provider_name', {
              placeholder: provider?.toUpperCase()
            })
          ])}
          {toggle('external_auth_default_inactive', 'inactiveHint')}
        </Flex>
      )
    },
    {
      key: 'identity',
      icon: 'icon-key',
      label: t('identity'),
      summary: target,
      children: (
        <Flex vertical gap={20}>
          {oidc && (
            <>
              {input('oidc_issuer', {
                ...requirements,
                placeholder: 'https://idp.example.com'
              })}
              {columns([
                input('oidc_client_id', requirements),
                secret('oidc_client_secret', true)
              ])}
            </>
          )}
          {saml && (
            <>
              {input('saml_idp_server_url', requirements)}
              {columns([
                input('saml_idp_entity_id', requirements),
                input('saml_sp_entity_id', requirements)
              ])}
              {input('saml_idp_x509_cert', {
                ...requirements,
                area: true,
                placeholder: 'PEM'
              })}
            </>
          )}
          {cas && (
            <>
              {input('cas_server_url', requirements)}
              {select(
                'cas_validate_endpoint',
                Array.from(
                  new Set([
                    '/p3/serviceValidate',
                    '/serviceValidate',
                    String(draft.cas_validate_endpoint || '/p3/serviceValidate')
                  ])
                )
              )}
            </>
          )}
          {ldap && (
            <>
              {input('ldap_url', {
                ...requirements,
                placeholder: 'ldaps://ldap.example.com:636'
              })}
              {toggle('ldap_starttls')}
              {input('ldap_ca_cert', { area: true, placeholder: 'PEM' })}
              {columns([
                input('ldap_bind_dn', {
                  placeholder: 'cn=readonly,dc=example,dc=com'
                }),
                secret('ldap_bind_password', false)
              ])}
              {columns([
                input('ldap_user_base_dn', {
                  ...requirements,
                  placeholder: 'ou=users,dc=example,dc=com'
                }),
                input('ldap_user_filter', {
                  placeholder: '(uid={username})'
                })
              ])}
            </>
          )}
          {callback &&
            provider &&
            input(callback, {
              required: !cas || !callbackUrl('cas', {}, origin, externalUrl),
              callback: callbackUrl(provider, draft, origin, externalUrl)
            })}
          {oidc &&
            columns([
              toggle('oidc_pkce', 'pkceHint'),
              toggle('oidc_skip_userinfo', 'skipHint')
            ])}
          {saml &&
            [
              'saml_idp_logout_url',
              'saml_sp_slo_url',
              'saml_sp_x509_cert',
              'saml_sp_private_key'
            ].some((key) => fields.includes(key)) && (
              <Collapse
                ghost
                activeKey={signing ? ['signing'] : []}
                onChange={(keys) => setSigning(!!keys.length)}
                items={[
                  {
                    key: 'signing',
                    label: t('signing'),
                    children: (
                      <Flex vertical gap="middle">
                        {columns([
                          input('saml_idp_logout_url'),
                          input('saml_sp_slo_url')
                        ])}
                        {input('saml_sp_x509_cert', {
                          area: true,
                          placeholder: 'PEM'
                        })}
                        {secret(
                          'saml_sp_private_key',
                          !!draft.saml_sp_x509_cert
                        )}
                      </Flex>
                    )
                  }
                ]}
              />
            )}
        </Flex>
      )
    },
    {
      key: 'mapping',
      icon: 'icon-user_group',
      label: t('mapping'),
      description: t('mappingHint'),
      children: (
        <Flex vertical gap="middle">
          {saml && input('saml_sp_attribute_prefix')}
          <Row gutter={[24, 20]}>
            {mapping.map(
              (name, index) =>
                fields.includes(name) && (
                  <Col key={name} xs={24} lg={8}>
                    {input(name, {
                      label: ldap
                        ? ['username', 'fullName', 'email'][index]
                        : ['username', 'fullName', 'avatar'][index]
                    })}
                  </Col>
                )
            )}
          </Row>
          {ldap ? (
            <>
              {toggle('ldap_group_sync_enabled')}
              {columns([
                input('ldap_group_base_dn', {
                  placeholder: 'ou=groups,dc=example,dc=com'
                }),
                input('ldap_group_filter', {
                  placeholder: '(objectClass=groupOfNames)'
                })
              ])}
              {columns([
                input('ldap_group_name_attribute', { placeholder: 'cn' }),
                input('ldap_group_member_attribute', { placeholder: 'member' })
              ])}
            </>
          ) : (
            columns([
              toggle('external_auth_group_sync'),
              input('external_auth_groups', { placeholder: 'groups' })
            ])
          )}
        </Flex>
      )
    }
  ];
  return <EditorPanels panels={panels} open={open} setOpen={setOpen} />;
}

export function LoginPreview({ draft }: { draft: Values }) {
  const t = useSettingText();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button icon={<EyeOutlined />} onClick={() => setOpen(true)}>
        {t('preview')}
      </Button>
      <Modal
        title={t('preview')}
        footer={null}
        open={open}
        onCancel={() => setOpen(false)}
        destroyOnHidden
        width={420}
      >
        <Flex vertical gap="middle">
          {draft.enabled && draft.provider ? (
            <>
              <Button block disabled type="primary">
                {t('common.external.login', {
                  type: String(
                    draft.external_auth_provider_name ||
                      draft.provider.toUpperCase()
                  )
                })}
              </Button>
              <Button block type="link" disabled>
                {t('common.login.password')}
              </Button>
            </>
          ) : (
            <>
              <Input disabled placeholder={t('common.form.username')} />
              <Input
                disabled
                type="password"
                placeholder={t('common.form.password')}
              />
              <Button disabled block type="primary">
                {t('common.button.login')}
              </Button>
            </>
          )}
          <Typography.Text type="secondary">{t('previewHint')}</Typography.Text>
        </Flex>
      </Modal>
    </>
  );
}
