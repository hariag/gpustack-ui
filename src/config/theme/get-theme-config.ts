import { theme, type ThemeConfig } from 'antd';
import { COLOR_PRIMARY } from './constants';
import dark from './dark';
import light from './light';

export default function getThemeConfig(settings: {
  theme: 'light' | 'realDark';
  colorPrimary?: string;
  colorLink?: string;
}): ThemeConfig {
  const isDark = settings.theme === 'realDark';
  const base = isDark ? dark : light;
  const baseToken = settings.colorLink
    ? Object.fromEntries(
        Object.entries(base.token).filter(
          ([key]) => key !== 'colorLinkHover' && key !== 'colorLinkActive'
        )
      )
    : base.token;

  return {
    ...base,
    // Ant caches component variables under the provider key. Keep the palettes
    // separate without remounting forms or losing in-progress edits.
    cssVar: { key: isDark ? 'ais-theme-dark' : 'ais-theme-light' },
    algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      ...baseToken,
      colorPrimary: settings.colorPrimary || COLOR_PRIMARY,
      ...(!settings.colorPrimary || settings.colorPrimary === COLOR_PRIMARY
        ? {
            colorPrimaryHover: isDark ? '#4067df' : '#294cda',
            colorPrimaryActive: isDark ? '#304bc4' : '#1d40bd'
          }
        : {}),
      ...(settings.colorLink ? { colorLink: settings.colorLink } : {})
    }
  };
}
