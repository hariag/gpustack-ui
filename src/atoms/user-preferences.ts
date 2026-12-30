export type UserSettings = {
  theme: 'light' | 'realDark';
  mode: 'light' | 'realDark' | 'auto';
  colorPrimary: string;
  colorLink?: string;
  isDarkTheme: boolean;
  collapsed: boolean;
  hideAddResourceModal?: boolean;
};

/** A first login or an upgrade can leave only a partial preference record.
 * Jotai reads that record again on mount, after the initial storage lookup. */
export function resolveUserSettings(
  defaults: UserSettings,
  value: unknown
): UserSettings {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    return defaults;
  const saved = value as Partial<UserSettings>;
  const hasTheme = saved.theme === 'light' || saved.theme === 'realDark';
  const mode =
    saved.mode === 'auto' || saved.mode === 'light' || saved.mode === 'realDark'
      ? saved.mode
      : hasTheme
        ? saved.theme!
        : defaults.mode;
  const theme =
    mode === 'auto' ? (hasTheme ? saved.theme! : defaults.theme) : mode;
  return {
    ...defaults,
    ...saved,
    mode,
    theme,
    isDarkTheme: theme === 'realDark',
    colorPrimary: saved.colorPrimary || defaults.colorPrimary,
    colorLink: saved.colorLink || undefined,
    collapsed:
      typeof saved.collapsed === 'boolean'
        ? saved.collapsed
        : defaults.collapsed
  };
}
