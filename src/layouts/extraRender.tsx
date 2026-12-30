import { GPUStackVersionAtom, UpdateCheckAtom } from '@/atoms/user';
import PluginExtraField from '@/components/plugin-extra-fields';
import ThemeDropActions from '@/components/theme-toggle/theme-drop-actions';
import VersionInfo, { modalConfig } from '@/components/version-info';
import { documentationPaths } from '@/constants/documentation';
import externalLinks from '@/constants/external-links';
import { logout } from '@/pages/login/apis';
import { getGPUStackPlugin } from '@/plugins';
import { getDocumentationUrl } from '@/utils/documentation';
import { useModel } from '@@/plugin-model';
import {
  DiscordOutlined,
  GithubOutlined,
  InfoCircleOutlined,
  LogoutOutlined,
  UpOutlined,
  UserOutlined
} from '@ant-design/icons';
import { DropdownActions, IconFont, useBodyScroll } from '@gpustack/core-ui';
import { history, useIntl, useNavigate } from '@umijs/max';
import { Avatar, Button, Dropdown, Flex, Modal } from 'antd';
import { useAtom } from 'jotai';
import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { DEFAULT_ENTER_PAGE } from '../config/settings';
import styles from './extra-render.module.less';

// A tinted pill, not a solid orange block. `#fff` on `--ant-orange-5` measured
// 1.91:1 — the one element on the page whose whole job is to be noticed was the
// least legible thing on it. The warning status pair clears AA (4.76:1) and
// brings its own dark-mode values, so this no longer needs a theme branch.
// The nested `transform: scale(0.9)` / `scale(0.8)` is gone too: it faked a
// small font size and left the text on fractional pixels, which is why it read
// blurry. Font size is now just a font size.
const NewLabel = styled.span`
  display: inline-flex;
  align-items: center;
  height: 16px;
  margin-left: 4px;
  padding-inline: 6px;
  border-radius: 8px;
  font-size: 10px;
  color: var(--color-status-warning-text);
  background-color: var(--color-status-warning-bg);

  .text {
    line-height: 1;
  }
`;

const IconWrapper = styled.button`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background-color: var(--ant-color-bg-container);
  color: var(--ant-color-text-secondary);
  transition: background-color 0.2s;

  &:hover {
    background-color: var(--ant-control-item-bg-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--ant-color-primary);
    outline-offset: 2px;
  }
`;

// 12, not 24: the icon triggers now carry their own 28px hover box, so the gap
// no longer has to stand in for one. Not 8, because this row is not a uniform
// icon cluster — it also holds an org switcher, the GitHub star widget and the
// version string, and those have no internal padding to borrow from.
const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 32px;
`;
const DropdownWrapper = styled.div`
  min-width: 160px;
  box-shadow: var(--ant-box-shadow-secondary);
  background-color: var(--ant-color-bg-elevated);
  border-radius: var(--ant-border-radius-lg);
  padding: var(--ant-padding-xs);

  html[data-theme='realDark'] & {
    border: 1px solid var(--color-border-overlay);

    .ant-dropdown-menu {
      border: none;
    }
  }

  .ant-dropdown-menu {
    padding: 0;
    box-shadow: none;
    background-color: transparent;
    border-radius: 0;
    a {
      color: var(--ant-color-text);
    }
  }
`;

export function AccountMenu({ collapsed }: { collapsed?: boolean }) {
  const { initialState } = useModel('@@initialState') || {};
  const account = initialState?.currentUser;
  const navigate = useNavigate();
  const intl = useIntl();
  const [open, setOpen] = useState(false);
  const username = account?.username || '';
  const role = intl.formatMessage({
    id: account?.is_admin ? 'users.form.admin' : 'users.form.user'
  });
  return (
    <Dropdown
      placement="topLeft"
      trigger={['click']}
      open={open}
      onOpenChange={setOpen}
      menu={{
        items: [
          {
            key: 'preferences',
            icon: <IconFont type="icon-preferences" />,
            label: intl.formatMessage({ id: 'common.preferences' })
          },
          { type: 'divider' },
          {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: intl.formatMessage({ id: 'common.button.logout' })
          }
        ],
        onClick: async ({ key }) => {
          setOpen(false);
          if (key === 'logout') {
            await logout();
            navigate(DEFAULT_ENTER_PAGE.login);
            return;
          }
          if (key === 'preferences') history.push('/preferences');
        }
      }}
    >
      <Button
        type="text"
        className="ais-profile"
        aria-haspopup="menu"
        aria-expanded={open}
        title={collapsed ? `${username} · ${role}` : undefined}
        aria-label={username || intl.formatMessage({ id: 'menu.profile' })}
      >
        <Avatar
          className="ais-avatar"
          src={account?.avatar_url}
          icon={!username ? <UserOutlined /> : undefined}
        >
          {username.slice(0, 1).toUpperCase()}
        </Avatar>
        {!collapsed && (
          <Flex vertical align="start" className="ais-account">
            <strong title={username}>{username}</strong>
            <small>{role}</small>
          </Flex>
        )}
        {!collapsed && (
          <UpOutlined aria-hidden className={styles.accountArrow} />
        )}
      </Button>
    </Dropdown>
  );
}

export const ExtraContent = ({
  isDarkTheme,
  assistantActionRef
}: {
  isDarkTheme?: boolean;
  assistantActionRef?: (element: HTMLSpanElement | null) => void;
}) => {
  const plugin = getGPUStackPlugin();
  const { saveScrollHeight, restoreScrollHeight } = useBodyScroll();
  const [modal, contextHolder] = Modal.useModal();
  const [version] = useAtom(GPUStackVersionAtom);
  const [updateCheck] = useAtom(UpdateCheckAtom);
  const intl = useIntl();
  const initialInfo = useModel('@@initialState') || {
    initialState: undefined,
    loading: false,
    setInitialState: null
  };

  const { initialState } = initialInfo;

  // only admin can see upgrade info, and current version is a prod version(exclude dev/rc)
  const showUpgrade = useMemo(() => {
    return (
      initialState?.currentUser?.is_admin &&
      updateCheck.latest_version &&
      updateCheck.latest_version !== version?.version &&
      version?.isProd &&
      !/^v?0\.0\.0$/.test(version.version)
    );
  }, [
    updateCheck.latest_version,
    version.version,
    version.isProd,
    initialState?.currentUser?.is_admin
  ]);

  const showVersion = () => {
    saveScrollHeight();
    modal.info({
      ...modalConfig,
      width: 460,
      content: <VersionInfo intl={intl} />,
      onCancel: restoreScrollHeight
    });
  };

  const helpList = [
    {
      key: 'repository',
      icon: <GithubOutlined />,
      label: 'GitHub',
      url: externalLinks.github
    },
    {
      key: 'site',
      icon: <IconFont type="icon-home"></IconFont>,
      label: 'GPUStack',
      url: externalLinks.site
    },
    {
      key: 'github',
      icon: <GithubOutlined />,
      label: intl.formatMessage({ id: 'common.issue.report' }),
      url: externalLinks.reportIssue
    },
    {
      key: 'faq',
      icon: <IconFont type="icon-fankuifaqs"></IconFont>,
      label: intl.formatMessage({ id: 'common.button.faq' }),
      url: getDocumentationUrl(documentationPaths.faq, intl.locale)
    },
    {
      key: 'Discord',
      icon: <DiscordOutlined />,
      label: 'Discord',
      url: externalLinks.discord
    },
    {
      key: 'docs',
      icon: <IconFont type="icon-docs" />,
      label: intl.formatMessage({ id: 'common.button.docs' }),
      url: getDocumentationUrl(documentationPaths.home, intl.locale)
    },
    {
      key: 'imageSelector',
      icon: <IconFont type="icon-docker"></IconFont>,
      label: intl.formatMessage({ id: 'common.button.imageSelector' }),
      url: getDocumentationUrl(documentationPaths.imageSelector, intl.locale)
    }
  ];

  const helpMenu = {
    items: [
      {
        key: 'version',
        icon: <InfoCircleOutlined />,
        label: intl.formatMessage({ id: 'common.footer.version.title' }),
        onClick: showVersion
      },
      ...helpList.map((item) => ({
        key: item.key,
        label: (
          <a
            className="flex flex-center gap-8"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.icon}
            {item.label}
          </a>
        )
      }))
    ]
  };

  const helpPopupRender = (originNode: React.ReactNode) => {
    return <DropdownWrapper>{originNode}</DropdownWrapper>;
  };

  return (
    <Wrapper className={styles.actions}>
      {contextHolder}
      {assistantActionRef && (
        <span ref={assistantActionRef} className={styles.assistantActionSlot} />
      )}
      <PluginExtraField name="OrgSwitcher" isDarkTheme={isDarkTheme} />
      {(plugin || showUpgrade) && (
        <Button type="text" size="small" onClick={showVersion}>
          {intl.formatMessage({ id: 'common.footer.version.title' })}
          {showUpgrade && (
            <NewLabel>
              <span className="text">
                {intl.formatMessage({ id: 'common.text.new' })}
              </span>
            </NewLabel>
          )}
        </Button>
      )}
      <span className={styles.appearance}>
        <ThemeDropActions />
      </span>
      {!plugin && (
        <DropdownActions
          menu={{ ...helpMenu }}
          popupRender={helpPopupRender}
          trigger={['hover', 'click']}
        >
          <IconWrapper
            type="button"
            title={intl.formatMessage({ id: 'common.button.help' })}
            aria-label={intl.formatMessage({ id: 'common.button.help' })}
          >
            <IconFont type="icon-help" className="font-size-16" />
          </IconWrapper>
        </DropdownActions>
      )}
      {/* Generic right-header slot, between the org picker and the settings
          gear. A plugin mounts whatever header-level control it owns here;
          the host neither knows nor cares what that is, and renders nothing
          when no plugin is registered. Distinct from `GlobalSettings`, which
          is admin-gated — this slot carries no visibility rule of its own, so
          what it hosts is free to be visible to every signed-in user. */}
      <PluginExtraField name="HeaderExtra" />
      <PluginExtraField
        name="GlobalDocs"
        documentationUrl={getDocumentationUrl(
          documentationPaths.home,
          intl.locale
        )}
      />
      {/* The host's Settings page, which a plugin extends through
          `AppPlugin.settings` rather than by owning the page. A plugin that
          still ships a `GlobalSettings` component -- the enterprise plugin
          before it moved its sections onto this page -- draws its own gear
          here, so the host draws one only when none does, never two. For
          platform administrators only, as the page is. */}
      {!plugin?.components?.GlobalSettings &&
        initialState?.currentUser?.is_admin && (
          <IconWrapper
            type="button"
            title={intl.formatMessage({ id: 'common.button.settings' })}
            aria-label={intl.formatMessage({ id: 'common.button.settings' })}
            onClick={() => history.push('/settings')}
          >
            <IconFont type="icon-settings-02" className="font-size-16" />
          </IconWrapper>
        )}
      <PluginExtraField name="GlobalSettings" />
    </Wrapper>
  );
};
