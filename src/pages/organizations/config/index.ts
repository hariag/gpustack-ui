export const ORGANIZATIONS_PATH = '/access-control/organizations';
export const ORGANIZATION_HEADER = 'X-Organization-Id';
export const ORGANIZATION_PAGE_SIZE = 10;

export const isPrincipalId = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
