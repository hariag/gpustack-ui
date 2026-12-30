import fantec from '@/assets/aistack/fantec.png';
import GpustackLogo from '@/assets/images/gpustack-logo.png';
import SmallLogo from '@/assets/images/small-logo-200x200.png';
import { useLogo } from '@/hooks/use-logo';
import { Flex } from 'antd';
import React from 'react';

const LogoIcon: React.FC = () => {
  const { sidebarLogo } = useLogo();

  if (sidebarLogo !== GpustackLogo) {
    return (
      <img
        src={sidebarLogo}
        alt="logo"
        className="sider-brand-logo sider-brand-logo-full"
      />
    );
  }
  return (
    <Flex
      align="center"
      gap="middle"
      className="sider-brand-logo-full ais-wordmark"
    >
      <img src={fantec} alt="FANTEC" />
      <span>AIStack</span>
    </Flex>
  );
};

const SLogoIcon: React.FC = () => {
  const { miniLogo } = useLogo();

  return (
    <img
      src={miniLogo === SmallLogo ? fantec : miniLogo}
      alt="logo"
      className="sider-brand-logo sider-brand-logo-mini"
    />
  );
};

export { LogoIcon, SLogoIcon };
