import Logo from '@/assets/aistack/fantec.png';
import { GPUStackVersionAtom, UpdateCheckAtom, userAtom } from '@/atoms/user';
import externalLinks from '@/constants/external-links';
import { useLogo } from '@/hooks/use-logo';
import { getGPUStackPlugin } from '@/plugins';
import { Button, Flex, Typography } from 'antd';
import { useAtom } from 'jotai';
import React from 'react';
import './index.less';

const VersionInfo: React.FC<{ intl: any }> = ({ intl }) => {
  const [gpuStackVersionAtom] = useAtom(GPUStackVersionAtom);
  const [userDataAtom] = useAtom(userAtom);
  const [updateCheck] = useAtom(UpdateCheckAtom);

  // current version info
  const {
    version: currentVersion,
    git_commit,
    isProd,
    isDev
  } = gpuStackVersionAtom;
  const { sidebarLogo } = useLogo();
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
  const plugin = getGPUStackPlugin();

  return (
    <div className="version-box">
      <Flex className="img" align="center" gap={12}>
        <img
          src={plugin ? sidebarLogo || Logo : Logo}
          alt={plugin ? '' : 'FANTEC'}
        />
        {!plugin && <strong>AIStack</strong>}
      </Flex>
      <div className="ver">
        <span className="val dev">
          <span className="item">
            <span className="tl">
              {intl.formatMessage({ id: 'common.footer.version.web' })}
            </span>
            <span className="build">{uiVersion || '—'}</span>
          </span>
          <span className="item">
            <span className="tl">GPUStack</span>
            <span className="build">{serverBuild}</span>
          </span>
        </span>
      </div>
      <Typography.Link
        href={externalLinks.site}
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
          <Button
            type="link"
            href={externalLinks.release}
            target="_blank"
            style={{ paddingInline: 0 }}
          >
            {intl.formatMessage({ id: 'common.text.changelog' })}
          </Button>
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
