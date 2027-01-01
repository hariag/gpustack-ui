import { initialPasswordAtom, USER_INFO_KEY, userAtom } from '@/atoms/user';
import { resetStorageUserSettings } from '@/atoms/utils';
import { getCoreUIProviderProps } from '@/components/core-ui-provider-props';
import DarkMask from '@/components/dark-mask';
import { PasswordReg } from '@/config';
import { brandArtwork } from '@/constants/brand';
import { documentationPaths } from '@/constants/documentation';
import useUserSettings from '@/hooks/use-user-settings';
import useUserSettingsStorage from '@/hooks/use-user-settings-storage';
import { getTokenFlashPlugin } from '@/plugins';
import { getDocumentationUrl } from '@/utils/documentation';
import {
  CRYPT_TEXT,
  IS_FIRST_LOGIN,
  writeState
} from '@/utils/localstore/index';
import { CoreUIProvider } from '@tokenflash/core-ui';
import { nsKey } from '@tokenflash/core-ui/utils';
import { request, useIntl, useModel, useNavigate } from '@umijs/max';
import { ConfigProvider } from 'antd';
import CryptoJS from 'crypto-js';
import { useAtom } from 'jotai';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef
} from 'react';
import { flushSync } from 'react-dom';
import { updatePassword as updatePasswordApi } from './apis';
import Background from './components/background';
import { EntryLayout, EntryToolbar } from './components/entry-layout';
import LoginForm from './components/login-form';
import PasswordForm from './components/password-form';
import { useInitialPasswordGuard } from './hooks/use-initial-password-guard';
import { useLocalAuth } from './hooks/use-local-auth';
import { useSSOAuth } from './hooks/use-sso-auth';
import { checkDefaultPage } from './utils';

const decryptInitialPassword = (password: string) => {
  const bytes = CryptoJS.AES?.decrypt?.(password, CRYPT_TEXT);
  return bytes.toString(CryptoJS.enc.Utf8);
};

const Login = () => {
  const intl = useIntl();
  const navigate = useNavigate();
  const userSettingsStorage = useUserSettingsStorage();
  const { themeData, userSettings, isDarkTheme } = useUserSettings();
  const coreUIProviderProps = getCoreUIProviderProps(userSettings, intl);
  const [userInfo, setUserInfo] = useAtom(userAtom);
  const [initialPassword, setInitialPassword] = useAtom(initialPasswordAtom);
  const { initialState, setInitialState } = useModel('@@initialState') || {};

  // Runs ahead of the render branch below so the custom-login path gets
  // the same recovery — its component reads `userInfo` off `kit`, which
  // the logout clears.
  const credentialLost = useInitialPasswordGuard();

  const plugin = getTokenFlashPlugin();

  const CustomLoginComponent = plugin?.login?.CustomLoginComponent;
  const shouldUseCustomLogin = plugin?.login?.shouldUseCustomLogin;

  const useCustomLogin = useMemo(
    () => shouldUseCustomLogin?.(userSettings),
    [shouldUseCustomLogin, userSettings]
  );

  // A login in a sibling tab shares the session cookie, but did not run
  // fetchUserInfo or hydrate the memberships in this copy of the app.
  // Start a normal authenticated bootstrap before atom subscriptions
  // can navigate with an empty user and the default platform scope.
  const resumingSession = useRef(false);
  useLayoutEffect(() => {
    const resume = (event: StorageEvent) => {
      if (
        resumingSession.current ||
        (event.key !== USER_INFO_KEY && event.key !== nsKey(USER_INFO_KEY)) ||
        !event.newValue
      )
        return;
      try {
        const next = JSON.parse(event.newValue);
        if (!next?.id || next.require_password_change) return;
      } catch {
        return;
      }
      resumingSession.current = true;
      window.location.replace('/');
    };
    window.addEventListener('storage', resume, true);
    return () => window.removeEventListener('storage', resume, true);
  }, []);

  const gotoDefaultPage = async (info: any) => {
    if (resumingSession.current || !info?.id || info?.require_password_change) {
      return;
    }

    checkDefaultPage(info, true);
    if (!initialState?.currentUser) {
      setInitialState((preState: any) => ({
        ...preState,
        currentUser: info
      }));
    }
  };

  useEffect(() => {
    gotoDefaultPage(userInfo);
  }, [userInfo]);

  const fetchUserInfo = useCallback(async () => {
    const info = await initialState?.fetchUserInfo?.();
    if (info) {
      flushSync(() => {
        setInitialState((s: any) => ({
          ...s,
          currentUser: info
        }));
      });
    }
    return info;
  }, [initialState, setInitialState]);

  const onPasswordChanged = useCallback(() => {
    resetStorageUserSettings();
    writeState(IS_FIRST_LOGIN, null);
  }, []);

  const kit = useMemo(
    () => ({
      useLocalAuth,
      useSSOAuth,
      userInfo,
      setUserInfo,
      fetchUserInfo,
      checkDefaultPage,
      initialPassword,
      setInitialPassword,
      decryptInitialPassword,
      updatePassword: updatePasswordApi,
      passwordReg: PasswordReg,
      onPasswordChanged,
      resetPasswordUrl: getDocumentationUrl(
        documentationPaths.resetPassword,
        intl.locale
      ),
      formLogoUrl: brandArtwork(isDarkTheme).mark
    }),
    [
      userInfo,
      setUserInfo,
      fetchUserInfo,
      initialPassword,
      setInitialPassword,
      onPasswordChanged,
      isDarkTheme,
      intl.locale
    ]
  );
  return (
    <ConfigProvider componentSize="large" theme={themeData}>
      <CoreUIProvider
        {...coreUIProviderProps}
        hooks={
          {
            ...coreUIProviderProps.hooks,
            useUserSettingsStorage: () => userSettingsStorage
            // useCurrentUser / useTableFetch are required by the
            // 1.0.10 CoreHooks type but the login page doesn't use
            // either — nothing here lists data or reads the current
            // user. Cast away rather than mounting stubs that would
            // never run.
          } as any
        }
        services={{
          request: request,
          router: {
            push: (path: string) => navigate(path),
            replace: (path: string) => navigate(path, { replace: true }),
            goBack: () => navigate(-1)
          }
        }}
      >
        <DarkMask />
        {useCustomLogin && CustomLoginComponent ? (
          <>
            <EntryToolbar />
            <Background isDarkTheme={isDarkTheme} />
            <CustomLoginComponent kit={kit} />
          </>
        ) : (
          <EntryLayout dark={isDarkTheme}>
            {userInfo?.require_password_change && !credentialLost ? (
              <PasswordForm />
            ) : (
              <LoginForm />
            )}
          </EntryLayout>
        )}
      </CoreUIProvider>
    </ConfigProvider>
  );
};

export default Login;
