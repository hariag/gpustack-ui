import { setAtomStorage } from '@/atoms/utils';
import {
  COMPANY_WEBSITE,
  PRODUCT_NAME,
  PRODUCT_TAGLINE
} from '@/constants/brand';
import {
  queryBranding,
  type BrandingPublic
} from '@/services/enterprise/apis';
import { atom } from 'jotai';

const STORAGE_KEY = 'tokenflash:branding';
const DEFAULT_FAVICON_URL = '/static/tokenflash/mark.svg';

export const DEFAULT_BRANDING: BrandingPublic = {
  product_name: PRODUCT_NAME,
  product_tagline: PRODUCT_TAGLINE,
  company_name: 'FANTTEC',
  copyright_text: null,
  login_layout: 'split',
  login_title: null,
  login_subtitle: null,
  show_login_footer: true,
  color_primary: null,
  color_link: null,
  color_accent: null,
  custom_domain: null,
  default_theme_mode: 'auto',
  custom_css: null,
  docs_url: null,
  website_url: COMPANY_WEBSITE,
  support_url: null,
  changelog_url: null,
  hide_community_links: false,
  hide_version_info: false,
  hide_update_check: false,
  assets: {},
  etag: ''
};

export function readInitialBranding(): BrandingPublic {
  if (typeof window === 'undefined') {
    return DEFAULT_BRANDING;
  }
  const injected = (window as any).__TOKENFLASH_BRANDING__;
  if (injected && typeof injected === 'object') {
    return { ...DEFAULT_BRANDING, ...injected };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_BRANDING, ...JSON.parse(raw) };
    }
  } catch {
    // Ignore corrupt localStorage entries.
  }
  return DEFAULT_BRANDING;
}

export function persistBrandingCache(branding: BrandingPublic): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(branding));
  } catch {
    // Ignore storage quota errors.
  }
}

export function applyBrandingToDocument(branding: BrandingPublic): void {
  if (typeof document === 'undefined') {
    return;
  }
  if (branding.product_name) {
    document.title = branding.product_name;
  }
  const faviconUrl = branding.assets?.favicon;
  let link = document.querySelector<HTMLLinkElement>('link[rel*="icon"]');
  if (faviconUrl) {
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = faviconUrl;
  } else if (link && link.getAttribute('href')?.includes('/v2/branding/assets/favicon')) {
    link.href = DEFAULT_FAVICON_URL;
  }
  const root = document.documentElement;
  if (branding.color_primary) {
    root.style.setProperty('--tokenflash-brand-primary', branding.color_primary);
  }
  if (branding.color_link) {
    root.style.setProperty('--tokenflash-brand-link', branding.color_link);
  }
  if (branding.color_accent) {
    root.style.setProperty('--tokenflash-brand-accent', branding.color_accent);
  }
  const styleId = 'tokenflash-branding-css';
  let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
  if (branding.custom_css && branding.custom_css.trim()) {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = branding.custom_css;
  } else if (styleEl) {
    styleEl.remove();
  }
}

export const brandingAtom = atom<BrandingPublic>(readInitialBranding());

export async function refreshBranding(): Promise<BrandingPublic> {
  try {
    const remote = await queryBranding();
    if (remote && typeof remote === 'object') {
      const merged = { ...DEFAULT_BRANDING, ...remote };
      persistBrandingCache(merged);
      try {
        setAtomStorage(brandingAtom, merged);
      } catch {
        // Ignore if store is unavailable in isolated test contexts.
      }
      applyBrandingToDocument(merged);
      return merged;
    }
  } catch {
    // Keep hydrated/default branding when endpoint fails.
  }
  const fallback = readInitialBranding();
  try {
    setAtomStorage(brandingAtom, fallback);
  } catch {
    // Ignore if store is unavailable in isolated test contexts.
  }
  applyBrandingToDocument(fallback);
  return fallback;
}
