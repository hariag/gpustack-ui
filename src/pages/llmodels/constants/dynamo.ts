export const PD_MODE_DYNAMO = 'dynamo-nixl';
export const PD_MODE_DYNAMO_LMCACHE = 'dynamo-nixl-lmcache';

export function isDynamoPDMode(mode?: string | null): boolean {
  return mode === PD_MODE_DYNAMO || mode === PD_MODE_DYNAMO_LMCACHE;
}
