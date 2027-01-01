type Option = Global.BaseOption<string>;

export const isExternal = (option?: Option) =>
  option?.meta?.external_provider === true;

// The API id (including any owning organization) is the only value we submit.
// A mixed route can send prompts outside TokenFlash and is presented as external.
export function chatOptions(
  routes: { id: string; meta?: Option['meta'] }[],
  externalLabel: string
): Option[] {
  const local: Option[] = [];
  const providers: Option[] = [];
  for (const { id, meta } of routes) {
    const option = { value: id, label: id, meta };
    if (isExternal(option)) {
      providers.push({ ...option, label: `${externalLabel} · ${id}` });
    } else {
      local.push(option);
    }
  }
  return [...local, ...providers];
}

export const usesProvider = (list: Option[], model?: string) =>
  isExternal(list.find(({ value }) => value === model));

// Sending one message to multiple columns must never silently add a paid route.
export const automaticComparisons = <T extends Option>(list: T[]) =>
  list.filter((entry) => !isExternal(entry));

const serviceErrors: Record<number, string> = {
  400: 'playground.provider.params',
  401: 'playground.provider.credential',
  402: 'playground.provider.balance',
  403: 'playground.provider.denied',
  404: 'playground.provider.model',
  422: 'playground.provider.params',
  429: 'playground.provider.rate',
  504: 'playground.provider.timeout'
};

export function providerErrorKey(result: any): string | undefined {
  const error = result?.data?.error ?? result?.error ?? result;
  if (error?.type === 'provider_error') {
    return serviceErrors[Number(error.code)] || 'playground.provider.failed';
  }
  return undefined;
}
