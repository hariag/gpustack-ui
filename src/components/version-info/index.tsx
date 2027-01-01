import { TokenFlashVersionAtom, UpdateCheckAtom, userAtom } from '@/atoms/user';
import {
  COMPANY_WEBSITE,
  PRODUCT_NAME,
  PRODUCT_TAGLINE
} from '@/constants/brand';
import { useLogo } from '@/hooks/use-logo';
import { Typography } from 'antd';
import { useAtom } from 'jotai';
import React from 'react';
import './index.less';

const VersionInfo: React.FC<{ intl: any }> = ({ intl }) => {
  const [tokenFlashVersionAtom] = useAtom(TokenFlashVersionAtom);
  const [userDataAtom] = useAtom(userAtom);
  const [updateCheck] = useAtom(UpdateCheckAtom);

  // current version info
  const {
    version: currentVersion,
    git_commit,
    isProd,
    isDev
  } = tokenFlashVersionAtom;
  const { sidebarLogo, customWordmark } = useLogo();
  // user info
  const { is_admin } = userDataAtom || {};

  // update check latest version info
  const { latest_version: latestVersion } = updateCheck;

  const uiVersion = document.documentElement.getAttribute('data-version');
  const releaseVersion =
    currentVersion && !/^v?0\.0\.0$/.test(currentVersion)
      ? currentVersion
      : undefined;
  const serverBuild = releaseVersion || git_commit || '—';

  return (
    <div className="version-box">
      <div className="img">
        <img src={sidebarLogo} alt={customWordmark ? 'Logo' : PRODUCT_NAME} />
        {!customWordmark && <span lang="en">{PRODUCT_TAGLINE}</span>}
      </div>
      <div className="ver">
        <span className="val dev">
          <span className="item">
            <span className="tl">
              {intl.formatMessage({ id: 'common.footer.version.web' })}
            </span>
            <span className="build">{uiVersion || '—'}</span>
          </span>
          <span className="item">
            <span className="tl">{PRODUCT_NAME}</span>
            <span className="build">{serverBuild}</span>
          </span>
        </span>
      </div>
      <Typography.Link
        href={COMPANY_WEBSITE}
        target="_blank"
        rel="noopener noreferrer"
      >
        © {new Date().getFullYear()}{' '}
        {intl.formatMessage({ id: 'settings.company' })}
      </Typography.Link>
      {is_admin && isProd && releaseVersion && latestVersion && (
        <div className="upgrade-text">
          <span className="m-l-5">
            {latestVersion && latestVersion !== currentVersion && !isDev
              ? intl.formatMessage(
                  { id: 'users.version.update' },
                  { version: latestVersion }
                )
              : intl.formatMessage(
                  { id: 'users.version.islatest' },
                  { version: currentVersion }
                )}
          </span>
        </div>
      )}
    </div>
  );
};

export const modalConfig = {
  icon: null,
  centered: true,
  closable: true,
  mask: {
    closable: true
  },
  footer: null,
  width: 400
};

export default VersionInfo;
