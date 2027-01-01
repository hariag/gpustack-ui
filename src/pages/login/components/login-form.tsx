import { brandingAtom } from '@/atoms/branding';
import { userAtom } from '@/atoms/user';
import { PRODUCT_NAME } from '@/constants/brand';
import { ldapLogin } from '@/services/enterprise/apis';
import { history, useIntl, useModel } from '@umijs/max';
import { Alert, Button, Flex, Form, Input, Segmented, Spin, message } from 'antd';
import { createStyles } from 'antd-style';
import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocalAuth } from '../hooks/use-local-auth';
import { useSSOAuth } from '../hooks/use-sso-auth';
import { checkDefaultPage } from '../utils';
import LocalUserForm from './local-user-form';

const useStyles = createStyles(({ token, css }) => ({
  configWarning: css`
    margin: -12px 0 24px;
    .ant-btn-link {
      min-height: 32px;
      white-space: nowrap;
    }
  `,
  errorMessage: css`
    color: ${token.colorText};
    .title {
      font-weight: var(--font-weight-semibold);
    }
  `
}));

const LoginForm = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const { styles } = useStyles();
  const [, setUserInfo] = useAtom(userAtom);
  const { initialState, setInitialState } = useModel('@@initialState') || {};
  const [authError, setAuthError] = useState<Error | null>(null);
  const intl = useIntl();
  const [form] = Form.useForm();
  const [isPassword, setIsPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ldapSubmitting, setLdapSubmitting] = useState(false);
  const [authMode, setAuthMode] = useState<'ldap' | 'local'>('ldap');
  const [ldapForm] = Form.useForm();
  const branding = useAtomValue(brandingAtom);
  const productName = branding.product_name || PRODUCT_NAME;

  const title = (
    <h2>
      {intl.formatMessage({ id: 'users.login.title' })} {productName}
    </h2>
  );

  const gotoDefaultPage = async (userInfo: any) => {
    checkDefaultPage(userInfo, true);
  };

  const fetchUserInfo = async () => {
    const userInfo = await initialState?.fetchUserInfo?.();

    if (userInfo) {
      flushSync(() => {
        setInitialState((s: any) => ({
          ...s,
          currentUser: userInfo
        }));
      });
    }
    return userInfo;
  };

  // error handling for authentication
  const handleOnError = (error: Error) => {
    setAuthError(error);
    messageApi.error({
      duration: 5,
      content: (
        <Flex vertical align="start" className={styles.errorMessage}>
          <div className="title">
            {intl.formatMessage({ id: 'common.login.auth.failed' })}
          </div>
          <div className="message">{error?.message || 'Unknown error'}</div>
        </Flex>
      )
    });
  };

  // SSO callbacks (CAS / OIDC / SAML) are full-page IdP redirects, so
  // a JSON exception raised in the callback lands the browser on a
  // raw error page rather than this form. The backend instead
  // redirects to ``/login?error=<code>`` on the failure modes that
  // deserve user-facing copy — read the code on mount, route it
  // through the existing toast, and clear the param from the URL so
  // a refresh doesn't re-fire the toast.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const errorCode = params.get('error');
    if (!errorCode) return;
    // Codes recognised by the backend's SSO callback wrapper. Map to
    // an i18n key per code; an unknown code is silently ignored so a
    // future server release adding a code doesn't render a bare key.
    const messageIdByCode: Record<string, string> = {
      source_conflict: 'common.login.error.source_conflict',
      auth_failed: 'common.login.error.auth_failed'
    };
    const messageId = messageIdByCode[errorCode];
    if (messageId) {
      handleOnError(new Error(intl.formatMessage({ id: messageId })));
    }
    params.delete('error');
    const newQuery = params.toString();
    // Route through ``@umijs/max``'s ``history`` rather than
    // ``window.history.replaceState`` so the router's internal
    // location stays in sync with the address bar — any other code
    // that reads it (route guards, ``useLocation``, …) sees the
    // cleaned URL on the same render.
    history.replace(
      window.location.pathname + (newQuery ? `?${newQuery}` : '')
    );
  }, []);

  // local user authentication
  const { handleLogin, submitLoading } = useLocalAuth({
    fetchUserInfo,
    form,
    onSuccess: async (userInfo) => {
      setUserInfo(userInfo);
      if (!userInfo?.require_password_change) {
        gotoDefaultPage(userInfo);
      }
    },

    onError: (error) => {
      // tokenflash handle in the interceptor
    }
  });

  // SSO hook
  const SSOAuth = useSSOAuth({
    fetchUserInfo,
    handleConfigErrorInline: true,
    onSuccess: (userInfo) => {
      setUserInfo(userInfo);
      gotoDefaultPage({});
    },
    onLoading: (loading) => {
      setLoading(loading);
    },
    onError: handleOnError
  });

  const retrying = SSOAuth.configState === 'retrying';
  const reloadLabel = intl.formatMessage({ id: 'common.button.reload' });
  const restoreLoginFocus = useRef(false);
  const externalButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (SSOAuth.configState !== 'ready' || !restoreLoginFocus.current) return;
    restoreLoginFocus.current = false;
    // The retry action has disappeared. Leave any subsequent interaction alone.
    if (document.activeElement !== document.body) return;
    if (externalButton.current) {
      externalButton.current.focus();
    } else {
      const nextField = form.getFieldValue('username')
        ? 'password'
        : 'username';
      form.getFieldInstance(nextField)?.focus();
    }
  }, [SSOAuth.configState, form]);

  const handleLoginWithPassword = () => {
    setIsPassword(true);
  };

  const handleLoginWithThirdParty = () => {
    setLoading(true);
    setAuthError(null);
    SSOAuth.loginWithExternalAuth();
  };

  const hasThirdPartyLogin = !!SSOAuth.options.external_auth;
  const hasLdapLogin = !!SSOAuth.options.ldap_enabled;

  const handleLdapSubmit = async (values: {
    username: string;
    password: string;
  }) => {
    setLdapSubmitting(true);
    setAuthError(null);
    try {
      await ldapLogin(values);
      const userInfo = await fetchUserInfo();
      if (userInfo) {
        setUserInfo(userInfo);
        gotoDefaultPage(userInfo);
      }
    } catch (error: any) {
      handleOnError(
        error instanceof Error
          ? error
          : new Error(error?.message || 'LDAP login failed')
      );
    } finally {
      setLdapSubmitting(false);
    }
  };

  const isThirdPartyAuthHandling = useMemo(() => {
    return loading && !authError;
  }, [loading, authError]);

  const renderLoginButtons = () => {
    // do not render login buttons if using password login or no third-party login
    if (!hasThirdPartyLogin || isPassword) return null;

    return (
      <Flex vertical gap={24}>
        <Button
          ref={externalButton}
          type="primary"
          block
          onClick={SSOAuth.loginWithExternalAuth}
        >
          {intl.formatMessage(
            { id: 'common.external.login' },
            { type: SSOAuth.displayName }
          )}
        </Button>
        <Button type="link" block onClick={handleLoginWithPassword}>
          {intl.formatMessage({ id: 'common.login.password' })}
        </Button>
      </Flex>
    );
  };

  return (
    <div>
      {contextHolder}
      <div>
        {isThirdPartyAuthHandling ? (
          <Flex vertical gap={24}>
            {title}
            <div>
              <Spin
                description={intl.formatMessage({ id: 'common.login.auth' })}
                size="middle"
              >
                <div style={{ minHeight: 160 }} />
              </Spin>
            </div>
          </Flex>
        ) : (
          <>
            {title}
            {(SSOAuth.configState === 'unavailable' || retrying) && (
              <Alert
                className={styles.configWarning}
                type="warning"
                showIcon
                title={intl.formatMessage({
                  id: 'common.login.optionsUnavailable'
                })}
                action={
                  <Button
                    size="small"
                    type="link"
                    htmlType="button"
                    aria-label={reloadLabel}
                    aria-busy={retrying}
                    loading={retrying}
                    onClick={() => {
                      restoreLoginFocus.current = true;
                      SSOAuth.retryConfig();
                    }}
                  >
                    {reloadLabel}
                  </Button>
                }
              />
            )}
            {renderLoginButtons()}
            {(!hasThirdPartyLogin || isPassword) &&
              (hasLdapLogin ? (
                <Flex vertical gap={20}>
                  <Segmented
                    block
                    value={authMode}
                    onChange={(v) => setAuthMode(v as 'ldap' | 'local')}
                    options={[
                      {
                        value: 'ldap',
                        label: intl.formatMessage({ id: 'enterprise.ldap.login' })
                      },
                      {
                        value: 'local',
                        label: intl.formatMessage({
                          id: 'enterprise.ldap.localAccount'
                        })
                      }
                    ]}
                  />
                  {authMode === 'ldap' ? (
                    <Form
                      form={ldapForm}
                      layout="vertical"
                      onFinish={(vals) => void handleLdapSubmit(vals)}
                    >
                      <Form.Item
                        name="username"
                        label={intl.formatMessage({
                          id: 'common.form.username'
                        })}
                        rules={[{ required: true }]}
                      >
                        <Input autoComplete="username" />
                      </Form.Item>
                      <Form.Item
                        name="password"
                        label={intl.formatMessage({
                          id: 'common.form.password'
                        })}
                        rules={[{ required: true }]}
                      >
                        <Input.Password autoComplete="current-password" />
                      </Form.Item>
                      <Button
                        type="primary"
                        htmlType="submit"
                        block
                        loading={ldapSubmitting}
                      >
                        {intl.formatMessage({ id: 'common.button.login' })}
                      </Button>
                    </Form>
                  ) : (
                    <LocalUserForm
                      handleLogin={handleLogin}
                      form={form}
                      loading={submitLoading}
                      loginOption={SSOAuth.options}
                    />
                  )}
                </Flex>
              ) : (
                <LocalUserForm
                  handleLogin={handleLogin}
                  form={form}
                  loading={submitLoading}
                  loginOption={SSOAuth.options}
                />
              ))}
            {hasThirdPartyLogin && isPassword && (
              <Button
                type="link"
                block
                style={{ marginTop: 24 }}
                onClick={handleLoginWithThirdParty}
              >
                {intl.formatMessage(
                  { id: 'common.external.login' },
                  { type: SSOAuth.displayName }
                )}
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LoginForm;
