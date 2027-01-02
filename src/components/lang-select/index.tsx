import langConfigMap from '@/locales/lang-config-map';
import { ensureLocaleMessages } from '@/locales/load-messages';
import { GlobalOutlined } from '@ant-design/icons';
import { getAllLocales, setLocale, useIntl } from '@umijs/max';
import { Dropdown } from 'antd';
import { createStyles } from 'antd-style';
import { get } from 'lodash';
import type { ReactNode } from 'react';

const useStyles = createStyles(({ token, css }) => ({
  button: css`
    border: 0;
    background: transparent;
    font: inherit;
    color: ${token.colorText};
    padding: 0 12px;
    cursor: pointer;
    .anticon {
      color: ${token.colorText};
    }
    &:hover {
      .anticon {
        color: ${token.colorTextTertiary};
      }
    }
  `
}));

const LangSelect = ({ children }: { children?: ReactNode }) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const loadedLocales = getAllLocales();
  const allLocals = Object.keys(langConfigMap).filter((key) =>
    loadedLocales.includes(key)
  );
  const items = allLocals.map((key) => {
    return {
      key,
      label: (
        <span
          className="flex flex-center font-size-12"
          style={{ paddingInline: 8 }}
        >
          <span>{get(langConfigMap, [key, 'label'])}</span>
        </span>
      ),
      onClick: async () => {
        // setLocale(..., false) re-renders in place rather than reloading, so the
        // messages have to be registered before the switch, not after it. Hold the
        // switch back if the pack could not be fetched — the user then stays on a
        // language they can read instead of landing on English under a new label.
        if (await ensureLocaleMessages(key)) {
          setLocale(key, false);
        }
      }
    };
  });

  return (
    <Dropdown
      trigger={['hover', 'click']}
      placement="bottomRight"
      menu={{ items, selectable: true, selectedKeys: [intl.locale] }}
    >
      <button
        type="button"
        className={styles.button}
        aria-label={
          intl.formatMessage({ id: 'common.settings.language' }) +
          ' · ' +
          get(langConfigMap, [intl.locale, 'label'], intl.locale)
        }
        aria-haspopup="menu"
      >
        <span className="flex-center gap-8">
          <GlobalOutlined />
          {children}
        </span>
      </button>
    </Dropdown>
  );
};

export default LangSelect;
