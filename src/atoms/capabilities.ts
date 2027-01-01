import {
  queryCapabilities,
  type CapabilitiesPublic
} from '@/services/enterprise/apis';
import { atom } from 'jotai';

export const DEFAULT_CAPABILITIES: CapabilitiesPublic = {
  multi_tenancy: true,
  white_label: true,
  ldap: true,
  management_audit: true,
  ip_access_control: true,
  quotas: true,
  rate_limits: true,
  alerts: true,
  billing: true,
  resource_topology: true,
  ha: false,
  gateway_mode: 'unknown',
  redis_enabled: false,
  coordinator: 'local'
};

export const capabilitiesAtom = atom<CapabilitiesPublic>(DEFAULT_CAPABILITIES);

let latestCapabilities: CapabilitiesPublic = DEFAULT_CAPABILITIES;

export const getCapabilitiesSnapshot = (): CapabilitiesPublic =>
  latestCapabilities;

export const setCapabilitiesSnapshot = (next: CapabilitiesPublic): void => {
  latestCapabilities = next;
};

export async function loadCapabilities(): Promise<CapabilitiesPublic> {
  try {
    const data = await queryCapabilities();
    if (data && typeof data === 'object') {
      latestCapabilities = { ...DEFAULT_CAPABILITIES, ...data };
      return latestCapabilities;
    }
  } catch {
    // Keep safe defaults when the probe endpoint is unreachable.
  }
  return latestCapabilities;
}
