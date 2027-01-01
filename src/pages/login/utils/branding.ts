export interface LoginBrandingInput {
  product_name?: string | null;
  product_tagline?: string | null;
  company_name?: string | null;
  login_layout?: 'split' | 'centered' | string | null;
  login_title?: string | null;
  login_subtitle?: string | null;
  show_login_footer?: boolean | null;
  assets?: Record<string, string | null | undefined>;
}

export interface LoginBrandingFallback {
  productName: string;
  tagline: string;
  wordmark: string;
}

export interface ResolvedLoginBranding {
  productName: string;
  tagline: string;
  logoSrc: string;
  loginBg: string | null;
  loginTitle: string | null;
  loginSubtitle: string | null;
  isCentered: boolean;
  showDefaultArtwork: boolean;
  showFooter: boolean;
}

export function resolveLoginBranding(
  branding: LoginBrandingInput | null | undefined,
  dark: boolean,
  fallback: LoginBrandingFallback
): ResolvedLoginBranding {
  const loginBg = branding?.assets?.login_bg || null;
  const customLogo = dark
    ? branding?.assets?.logo_dark
    : branding?.assets?.logo_light;
  const isCentered = branding?.login_layout === 'centered';
  return {
    productName: branding?.product_name || fallback.productName,
    tagline: branding?.product_tagline || fallback.tagline,
    logoSrc: customLogo || fallback.wordmark,
    loginBg,
    loginTitle: branding?.login_title || null,
    loginSubtitle: branding?.login_subtitle || null,
    isCentered,
    showDefaultArtwork: !isCentered && !loginBg,
    showFooter: branding?.show_login_footer !== false
  };
}
