import langConfigMap, { type LangConfigType } from './lang-config-map';

export const isUiLocale = (value: string): value is LangConfigType =>
  Object.hasOwn(langConfigMap, value);

const byLanguage = new Map(
  (Object.keys(langConfigMap) as LangConfigType[]).map((tag) => [
    tag.split('-')[0],
    tag
  ])
);

// A new profile always opens in Simplified Chinese. Only an explicit choice
// changes the UI and its display currency, independent of browser settings.
export function resolveUiLocale(saved: string | null): LangConfigType {
  const language = saved?.trim().toLowerCase().split(/[-_]/)[0];
  return (language && byLanguage.get(language)) || 'zh-CN';
}

export function getUiLocale(): LangConfigType {
  if (typeof window === 'undefined') return 'zh-CN';
  let saved: string | null = null;
  try {
    saved = window.localStorage.getItem('umi_locale');
  } catch {
    return 'zh-CN';
  }
  const locale = resolveUiLocale(saved);
  if (saved && saved !== locale) {
    try {
      window.localStorage.setItem('umi_locale', locale);
    } catch {
      // A read-only browser profile can still use the resolved language.
    }
  }
  return locale;
}
