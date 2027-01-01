import { brandingAtom } from '@/atoms/branding';
import crystal from '@/assets/tokenflash/crystal.svg';
import Footer from '@/components/footer';
import LangSelect from '@/components/lang-select';
import ThemeDropActions from '@/components/theme-toggle/theme-drop-actions';
import { PRODUCT_NAME, PRODUCT_TAGLINE, brandArtwork } from '@/constants/brand';
import langConfigMap from '@/locales/lang-config-map';
import { DownOutlined } from '@ant-design/icons';
import { IconFont } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Col, Divider, Flex, Row } from 'antd';
import { useAtomValue } from 'jotai';
import { type ReactNode } from 'react';
import { resolveLoginBranding } from '../utils/branding';
import { loginCapabilities } from './capabilities';
import styles from './entry-layout.module.less';

// The traces follow the isometric edges of the product mark.
const traces = (
  <svg
    className={styles.traces}
    viewBox="0 0 1036 1080"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="entry-fade" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset=".54" stopColor="#fff" stopOpacity=".2" />
        <stop offset="1" stopColor="#b7eaff" stopOpacity=".85" />
      </linearGradient>
      <radialGradient id="entry-dot">
        <stop stopColor="white" />
        <stop offset=".28" stopColor="#bdffff" stopOpacity=".85" />
        <stop offset="1" stopColor="#aaffff" stopOpacity="0" />
      </radialGradient>
    </defs>
    <g stroke="url(#entry-fade)" opacity=".23">
      {Array.from({ length: 13 }, (_, i) => (
        <path
          key={i}
          d={`M-240 ${395 + i * 69} l1520 726 M-240 ${1121 + i * 69} l1520 -726`}
        />
      ))}
    </g>
    <path
      stroke="#b9efff"
      strokeOpacity=".5"
      strokeWidth="1.5"
      d="M-10 713l260 124 84-40 150 72 M25 1100l328-157 87 42 174-83 M1035 625L730 770l75 36-184 89 M1040 1020L834 922l-75 36-95-45 M0 561l178 85-90 43 216 103"
    />
    {[
      [250, 837],
      [353, 943],
      [730, 770],
      [834, 922],
      [178, 646],
      [759, 958],
      [334, 797]
    ].map(([x, y]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <circle r="13" fill="url(#entry-dot)" />
        <circle r="3" fill="white" />
      </g>
    ))}
  </svg>
);

export function EntryToolbar() {
  const { locale } = useIntl();
  const language = langConfigMap[locale as keyof typeof langConfigMap];
  return (
    <Flex align="center" gap={8} className={styles.toolbar}>
      <ThemeDropActions />
      <Divider orientation="vertical" />
      <Flex gap={8} align="center" className={styles.language}>
        <LangSelect>
          <span>{language?.label || locale}</span>
          <DownOutlined />
        </LangSelect>
      </Flex>
    </Flex>
  );
}

export function EntryLayout({
  children,
  dark
}: {
  children: ReactNode;
  dark: boolean;
}) {
  const { locale, formatMessage } = useIntl();
  const branding = useAtomValue(brandingAtom);
  const {
    productName,
    tagline,
    logoSrc,
    loginBg,
    loginTitle,
    loginSubtitle,
    isCentered,
    showDefaultArtwork,
    showFooter
  } = resolveLoginBranding(branding, dark, {
    productName: PRODUCT_NAME,
    tagline: PRODUCT_TAGLINE,
    wordmark: brandArtwork(dark).wordmark
  });

  if (isCentered) {
    return (
      <Flex
        vertical
        align="center"
        justify="center"
        className={styles.page}
        data-dark={dark}
        lang={locale}
        style={
          loginBg
            ? {
                backgroundImage: `url(${loginBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }
            : undefined
        }
      >
        <EntryToolbar />
        <Flex
          vertical
          align="center"
          gap={24}
          style={{
            width: '100%',
            maxWidth: 440,
            padding: 32,
            borderRadius: 'var(--border-radius-container)',
            background: 'var(--ant-color-bg-container)',
            boxShadow: 'var(--ant-box-shadow-secondary)'
          }}
        >
          <img
            src={logoSrc}
            alt={productName}
            style={{ maxHeight: 40, objectFit: 'contain' }}
          />
          <main style={{ width: '100%' }}>{children}</main>
        </Flex>
        {showFooter && (
          <footer className={styles.footer} style={{ marginTop: 24 }}>
            <Footer />
          </footer>
        )}
      </Flex>
    );
  }

  return (
    <Row wrap={false} className={styles.page} data-dark={dark} lang={locale}>
      <Col
        flex="0 0 54%"
        className={styles.art}
        style={
          loginBg
            ? {
                backgroundImage: `url(${loginBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }
            : undefined
        }
      >
        <div className={styles.brand}>
          <img src={logoSrc} alt={productName} />
          <span lang="en">{tagline}</span>
        </div>
        <div className={styles.copy}>
          <h1>
            {loginTitle ||
              formatMessage(
                { id: 'users.login.headline' },
                { accent: (words: ReactNode[]) => <span>{words}</span> }
              )}
          </h1>
          <p>
            {loginSubtitle ||
              formatMessage({ id: 'users.login.positioning' })}
          </p>
          <dl className={styles.capabilities}>
            {loginCapabilities.map(({ title, icon, items }) => (
              <div key={title}>
                <dt>
                  <IconFont type={icon} aria-hidden="true" />
                  {formatMessage({ id: title })}
                </dt>
                <dd>
                  <ul>
                    {items.map((id) => (
                      <li key={id}>{formatMessage({ id })}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {showDefaultArtwork && traces}
        {showDefaultArtwork && (
          <img className={styles.crystal} src={crystal} alt="" />
        )}
      </Col>
      <Col flex="auto" className={styles.side}>
        <Flex
          vertical
          align="center"
          justify="center"
          className={styles.container}
        >
          <EntryToolbar />
          <main className={styles.content}>{children}</main>
          {showFooter && (
            <footer className={styles.footer}>
              <Footer />
            </footer>
          )}
        </Flex>
      </Col>
    </Row>
  );
}
