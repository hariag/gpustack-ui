import { brandArtwork } from '@/constants/brand';
import useUserSettings from '@/hooks/use-user-settings';
import { getGPUStackPlugin } from '@/plugins';

const useLogo = () => {
  const { isDarkTheme, userSettings } = useUserSettings();

  const enterprisePlugin = getGPUStackPlugin();
  const resolved =
    enterprisePlugin?.branding?.resolveLogos?.(userSettings, isDarkTheme) ?? {};

  const artwork = brandArtwork(isDarkTheme);
  return {
    sidebarLogo: resolved.sidebarLogo || artwork.wordmark,
    miniLogo: resolved.miniLogo || artwork.mark,
    customWordmark: Boolean(resolved.sidebarLogo)
  };
};

export { useLogo };
