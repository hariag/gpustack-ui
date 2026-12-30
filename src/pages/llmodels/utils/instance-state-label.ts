import type { useIntl } from '@umijs/max';

/** Localize the display value only. Filtering and updates still use the API state. */
export function instanceStateLabel(
  intl: Pick<ReturnType<typeof useIntl>, 'formatMessage'>,
  state: string | null | undefined,
  fallback?: string
) {
  return intl.formatMessage({
    id: 'models.instance.state.' + (state || 'unknown'),
    defaultMessage: fallback || state || 'Unknown'
  });
}
