export const PRODUCT_NAME = 'TokenFlash';
export const PRODUCT_TAGLINE = 'Fast Inference. Tokens at Scale.';
export const COMPANY_WEBSITE = 'https://www.fanttec.com/';

export const brandArtwork = (dark = false) => {
  const variant = dark ? '-dark' : '';
  return {
    wordmark: '/static/tokenflash/wordmark' + variant + '.svg',
    mark: '/static/tokenflash/mark' + variant + '.svg'
  };
};

/** Only map outbound product links. API endpoints, image tags and IDs stay intact. */
export function productLink(href: string): string {
  try {
    const { hostname, pathname, protocol } = new URL(href);
    if (protocol !== 'http:' && protocol !== 'https:') return href;
    if (
      /(^|\.)tokenflash\.(ai|com)$/i.test(hostname) ||
      (/^(?:www\.)?(?:github\.com|raw\.githubusercontent\.com|huggingface\.co|modelscope\.cn)$/i.test(
        hostname
      ) &&
        /^\/(?:models\/)?tokenflash(?:\/|$)/i.test(pathname)) ||
      (/^(?:www\.)?(?:hub\.docker\.com|pypi\.org|quay\.io)$/i.test(hostname) &&
        /^\/(?:r|u|project|repository)\/tokenflash(?:\/|$)/i.test(pathname)) ||
      (hostname === 'discord.gg' && pathname === '/VXYJzuaqwD')
    )
      return COMPANY_WEBSITE;
  } catch {
    // Leave relative links to the local documentation server alone.
  }
  return href;
}

/** Only apply to human-facing server notices. Do not alter identifiers or API data. */
export function productNotice(text: string): string {
  if (typeof text !== 'string') return text;
  return text
    .replace(/https?:\/\/[^\s<>"'()，。]+/gi, productLink)
    .replace(/(^|[^\w./@-])TokenFlash\.ai\b/gi, '$1范特科技')
    .replace(/数澈软件/g, '范特科技')
    .replace(
      /(^|[^\w./@-])(?:TokenFlash|AIStack)(?![\w/-])/g,
      '$1' + PRODUCT_NAME
    );
}
