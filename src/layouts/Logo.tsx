import { PRODUCT_NAME } from '@/constants/brand';
import { useLogo } from '@/hooks/use-logo';

export const LogoIcon = () => {
  const { sidebarLogo, customWordmark } = useLogo();
  return (
    <img
      src={sidebarLogo}
      alt={customWordmark ? 'Logo' : PRODUCT_NAME}
      className={[
        'sider-brand-logo',
        'sider-brand-logo-full',
        !customWordmark && 'tokenflash-wordmark'
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};

export const SLogoIcon = () => {
  const { miniLogo } = useLogo();
  return (
    <img
      src={miniLogo}
      alt=""
      className="sider-brand-logo sider-brand-logo-mini"
    />
  );
};
