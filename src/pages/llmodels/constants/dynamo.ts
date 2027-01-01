export const DYNAMO_BACKEND = 'Dynamo';
export const DYNAMO_SGLANG_BACKEND = 'Dynamo SGLang';
export const CATALOG_DYNAMO_SGLANG_PD = 'dynamo-sglang-pd';
export const CATALOG_DYNAMO_PD = 'dynamo-pd';
export const PD_MODE_DYNAMO = 'dynamo-nixl';
export const PD_MODE_DYNAMO_SGLANG = 'dynamo-sglang-nixl';
export const PD_MODE_DYNAMO_LMCACHE = 'dynamo-nixl-lmcache';

export function isDynamoPDMode(mode?: string | null): boolean {
  return (
    mode === PD_MODE_DYNAMO ||
    mode === PD_MODE_DYNAMO_LMCACHE ||
    mode === PD_MODE_DYNAMO_SGLANG
  );
}

export function getDynamoPDMode(backend?: string | null): string | undefined {
  if (backend === DYNAMO_BACKEND) return PD_MODE_DYNAMO;
  if (backend === DYNAMO_SGLANG_BACKEND) return PD_MODE_DYNAMO_SGLANG;
  return undefined;
}

export function dynamoBackendForMode(mode?: string | null): string | undefined {
  if (!isDynamoPDMode(mode)) return undefined;
  return mode === PD_MODE_DYNAMO_SGLANG
    ? DYNAMO_SGLANG_BACKEND
    : DYNAMO_BACKEND;
}
