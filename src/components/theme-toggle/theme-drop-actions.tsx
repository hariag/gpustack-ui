import useUserSettings from '@/hooks/use-user-settings';
import { MoonOutlined, SunOutlined } from '@ant-design/icons';
import { IconFont } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Dropdown } from 'antd';
import { createStyles } from 'antd-style';

const useStyles = createStyles(({ token, css }) => ({
  inner: css`
    display: flex;
    align-items: center;
    border: 0;
    background: transparent;
    border-radius: 50%;
    min-width: 36px;
    height: 36px;
    justify-content: center;
    cursor: pointer;
    color: ${token.colorText};
    font-size: var(--font-size-base);
    padding: 0 8px;
    &:hover {
      color: ${token.colorPrimaryText};
      .anticon {
        color: ${token.colorPrimaryText};
      }
    }
    .anticon {
      font-size: 16px;
      color: ${token.colorText};
    }
    .icon-auto {
      font-size: 20px;
    }
  `
}));

const ThemeDropActions = () => {
  const { setTheme, userSettings } = useUserSettings();
  const { styles } = useStyles();
  const intl = useIntl();

  const ThemeOptions = [
    {
      key: 'light',
      label: intl.formatMessage({ id: 'common.appearance.light' }),
      icon: <SunOutlined />
    },
    {
      key: 'realDark',
      label: intl.formatMessage({ id: 'common.appearance.dark' }),
      icon: <MoonOutlined />
    },
    {
      key: 'auto',
      label: intl.formatMessage({ id: 'common.appearance.system' }),
      icon: <IconFont type="icon-dark_theme" className="icon-auto"></IconFont>
    }
  ];

  const handleOnChange = (item: any) => {
    const value = item.key as 'light' | 'realDark' | 'auto';
    setTheme(value);
  };

  return (
    <Dropdown
      trigger={['hover', 'click']}
      placement="bottomRight"
      menu={{
        items: ThemeOptions,
        onClick: handleOnChange,
        selectable: true,
        selectedKeys: [userSettings.mode || 'auto']
      }}
    >
      <button
        className={styles.inner}
        type="button"
        aria-label={intl.formatMessage({ id: 'common.appearance.theme' })}
        aria-haspopup="menu"
        title={intl.formatMessage({ id: 'common.appearance.theme' })}
      >
        {userSettings.mode === 'auto' ? (
          <IconFont type="icon-dark_theme" className="icon-auto"></IconFont>
        ) : userSettings.mode === 'realDark' ? (
          <MoonOutlined />
        ) : (
          <SunOutlined />
        )}
      </button>
    </Dropdown>
  );
};

export default ThemeDropActions;
