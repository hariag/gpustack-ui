import { userAtom } from '@/atoms/user';
import { clearAtomStorage } from '@/atoms/utils';
import { getIntl, history, RequestConfig } from '@umijs/max';
import { message } from 'antd';
import { DEFAULT_ENTER_PAGE } from './config/settings';
import ErrorMessageContent from './pages/_components/error-message-content';
import { AUTH_CONFIG_API, resetSchedulerValidation } from './pages/login/apis';
import {
  extraRequestInterceptors,
  extraResponseInterceptors
} from './request.extensions';

//  these APIs do not via the TOKENFLASH_API_BASE_URL
const NoBaseURLAPIs = ['/auth', '/v1', '/version', '/proxy', '/update'];

/**
 * Extracts a human-readable message from a FastAPI error `detail`.
 * Handles the string form and the array form (objects with `msg`, or plain
 * strings). For discriminated-union validation errors, Pydantic emits one
 * `literal_error` per non-matching schema (its `loc` ends with the
 * discriminator field, e.g. `type`); those are noise — skip them and prefer
 * the first entry about the actual field that failed.
 */
const getFastApiDetailMessage = (detail: unknown): string | undefined => {
  if (typeof detail === 'string') {
    return detail || undefined;
  }
  if (!Array.isArray(detail) || detail.length === 0) {
    return undefined;
  }
  if (detail.every((item) => typeof item === 'string')) {
    return (detail[0] as string) || undefined;
  }
  const relevant = detail.find(
    (item: any) =>
      Array.isArray(item?.loc) && item.loc[item.loc.length - 1] !== 'type'
  ) as any;
  return (relevant ?? detail[0])?.msg;
};

export const requestConfig: RequestConfig = {
  errorConfig: {
    errorThrower: (res: any) => {
      // to do something
    },
    errorHandler: (error: any, opts: any) => {
      const { message: errorMessage, response } = error;
      // FastAPI validation errors arrive as `{ detail: [{ msg, ... }, ...] }`.
      // `config` is validated as a discriminated union across all provider
      // types, so the array also carries one `literal_error` per non-matching
      // provider `type`. Skip those and surface the first relevant entry as a
      // readable message instead of dumping the whole array.
      const detail = response?.data?.detail;
      const firstDetailMsg = getFastApiDetailMessage(detail);
      const serverMessage =
        firstDetailMsg ||
        response?.data?.error?.message ||
        response?.data?.message;

      // A feature probe may fall back to an older API. Preserve the rejection
      // and the usual handling of authentication, permissions and server errors.
      const optionalEndpointMissing =
        opts?.ignoreNotFound === true && response?.status === 404;
      if (
        !opts?.skipErrorHandler &&
        !optionalEndpointMissing &&
        response?.status
      ) {
        const { status } = response;
        // A page may load several independent lists at once. Group only
        // identical gateway failures, keeping operation-specific messages.
        const unavailableRead =
          [502, 503, 504].includes(status) &&
          String(
            response.config?.method ?? opts?.method ?? 'GET'
          ).toUpperCase() === 'GET' &&
          !serverMessage &&
          (!errorMessage ||
            errorMessage === `Request failed with status code ${status}`);
        const invalidLogin =
          status === 401 && serverMessage === 'Incorrect username or password';
        const errMsg = invalidLogin
          ? getIntl().formatMessage({ id: 'enterprise.accounts.loginFailed' })
          : unavailableRead
            ? getIntl().formatMessage(
                { id: 'common.request.readUnavailable' },
                { status }
              )
            : serverMessage || errorMessage;
        message.error({
          ...(unavailableRead && { key: `read-unavailable-${status}` }),
          content: <ErrorMessageContent errMsg={errMsg} />
        });
      }
      if (
        response?.status === 401 &&
        !(opts?.skipErrorHandler && response.config?.url === AUTH_CONFIG_API)
      ) {
        resetSchedulerValidation();
        clearAtomStorage(userAtom);

        history.push(DEFAULT_ENTER_PAGE.login, { replace: true });
      }
    }
  },
  requestInterceptors: [
    (url, options) => {
      if (NoBaseURLAPIs.some((api) => url.startsWith(api))) {
        options.baseURL = '';
        return { url, options };
      }
      return { url, options };
    },
    // Build-time tooling can plug additional interceptors via
    // `request.extensions.ts`. Default is an empty list.
    ...extraRequestInterceptors
  ],
  responseInterceptors: [
    (response) => {
      // to do something
      return response;
    },
    // Build-time tooling can plug additional response interceptors via
    // `request.extensions.ts`. Default is an empty list.
    ...extraResponseInterceptors
  ]
};
