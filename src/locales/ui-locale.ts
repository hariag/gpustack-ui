import langConfigMap, { type LangConfigType } from './lang-config-map';

export const isUiLocale = (value: string): value is LangConfigType =>
  Object.hasOwn(langConfigMap, value);

const byLanguage = new Map(
  (Object.keys(langConfigMap) as LangConfigType[]).map((tag) => [
    tag.split('-')[0],
    tag
  ])
);

export function resolveUiLocale(
  saved: string | null,
  preferred: readonly string[]
): LangConfigType {
  for (const value of [saved, ...preferred]) {
    const language = value?.trim().toLowerCase().split(/[-_]/)[0];
    const locale = language && byLanguage.get(language);
    if (locale) return locale;
  }
  return 'en-US';
}

export function getUiLocale(): LangConfigType {
  const preferred =
    typeof navigator === 'undefined'
      ? []
      : [navigator.language, ...(navigator.languages ?? [])];
  if (typeof window === 'undefined') return resolveUiLocale(null, preferred);
  let saved: string | null = null;
  try {
    saved = window.localStorage.getItem('umi_locale');
  } catch {
    return resolveUiLocale(null, preferred);
  }
  const locale = resolveUiLocale(saved, preferred);
  if (saved && saved !== locale) {
    try {
      window.localStorage.setItem('umi_locale', locale);
    } catch {
      // A read-only browser profile can still use the resolved language.
    }
  }
  return locale;
}
