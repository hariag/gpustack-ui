// hooks/useSSOAuth.ts
import { history, useIntl } from '@umijs/max';
import { useEffect, useRef, useState } from 'react';
import { ExternalAuth, fetchAuthConfig } from '../apis';

type LoginOption = {
  // Active external auth provider, or ``null`` when only local login is
  // configured. Drives the SSO button: when set, render a button that
  // navigates to ``external_auth.login_url``.
  external_auth: ExternalAuth | null;
  ldap_enabled?: boolean;
  first_time_setup: boolean;
  get_initial_password_command: string;
};

export function useSSOAuth({
  fetchUserInfo,
  onSuccess,
  onLoading,
  handleConfigErrorInline = false,
  onError
}: {
  fetchUserInfo: () => Promise<any>;
  onSuccess?: (userInfo: any) => void;
  handleConfigErrorInline?: boolean;
  onError?: (err: Error) => void;
  onLoading?: (loading: boolean) => void;
}) {
  const [loginOption, setLoginOption] = useState<LoginOption>({
    external_auth: null,
    first_time_setup: false,
    get_initial_password_command: ''
  });

  const [configState, setConfigState] = useState<
    'loading' | 'ready' | 'unavailable' | 'retrying'
  >('loading');
  const pendingConfig = useRef<AbortController | null>(null);
  const intl = useIntl();

  const { location } = history;
  const params = new URLSearchParams(location.search);
  const sso = params.get('sso');

  const loginWithExternalAuth = (auth: ExternalAuth | null) => {
    if (!auth) return;
    // The browser must be able to store the Secure state cookie before
    // navigating to the identity provider, including on an SSO deep link.
    if (auth.requires_https && window.location.protocol !== 'https:') {
      onLoading?.(false);
      onError?.(
        new Error(intl.formatMessage({ id: 'common.sso.requiresHttps' }))
      );
      return;
    }
    window.location.href = auth.login_url;
  };

  const loadConfig = async (retry = false) => {
    if (pendingConfig.current) return;
    const controller = new AbortController();
    pendingConfig.current = controller;
    if (retry) setConfigState('retrying');
    let config: Awaited<ReturnType<typeof fetchAuthConfig>>;
    try {
      config = await fetchAuthConfig({
        skipErrorHandler: true,
        signal: controller.signal
      });
      if (!config || typeof config !== 'object' || Array.isArray(config)) {
        throw new Error(
          intl.formatMessage({ id: 'common.login.optionsUnavailable' })
        );
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      setConfigState('unavailable');
      onLoading?.(false);
      // Custom login plugins can still use the original error callback.
      if (!handleConfigErrorInline) onError?.(error as Error);
      return;
    } finally {
      if (pendingConfig.current === controller) pendingConfig.current = null;
    }
    if (controller.signal.aborted) return;
    const { external_auth } = config;
    setLoginOption({ ...config, external_auth: external_auth ?? null });
    setConfigState('ready');
    if (!sso) return;
    onLoading?.(true);
    if (external_auth) {
      loginWithExternalAuth(external_auth);
    } else {
      // A valid configuration without an SSO provider is a separate error.
      onLoading?.(false);
      onError?.(new Error(intl.formatMessage({ id: 'common.sso.noConfig' })));
    }
  };

  useEffect(() => {
    loadConfig();
    return () => {
      pendingConfig.current?.abort();
      pendingConfig.current = null;
    };
  }, []);

  return {
    configState,
    retryConfig: async () => {
      if (configState === 'unavailable') await loadConfig(true);
    },
    isSSOLogin: !!sso,
    options: loginOption,
    displayName:
      loginOption.external_auth?.display_name ||
      loginOption.external_auth?.type ||
      'SSO',
    loginWithExternalAuth: () =>
      loginWithExternalAuth(loginOption.external_auth)
  };
}
