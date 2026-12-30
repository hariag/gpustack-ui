import { useIntl } from '@umijs/max';
export const useResourceIntl = () => {
  const intl = useIntl();
  return (key: string, values?: Record<string, string | number>) =>
    intl.formatMessage({ id: `resourceDetail.${key}` }, values);
};

export const resourceSampleCopy = (
  state: string,
  t: ReturnType<typeof useResourceIntl>
) => {
  const ready = state === 'ready';
  return {
    label: t(ready ? 'current' : 'lastReported'),
    help: t(ready ? 'inventoryHelp' : 'lastReportedHint')
  };
};
