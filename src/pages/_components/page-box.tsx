import { PRODUCT_NAME } from '@/constants/brand';
import useUserSettings from '@/hooks/use-user-settings';
import { ExtraContent } from '@/layouts/extraRender';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  RightOutlined
} from '@ant-design/icons';
import {
  PageContainer,
  RouteContext,
  type PageContainerProps
} from '@ant-design/pro-components';
import {
  HeaderLeft,
  HeaderSlotContext,
  useOverlayScroller,
  type HeaderSlotContextValue
} from '@gpustack/core-ui';
import { useIntl, useLocation } from '@umijs/max';
import { Button, Divider, Flex } from 'antd';
import classNames from 'classnames';
import {
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import pageBoxCss from './styles/page-box.less';

// The header-slot bridge (HeaderSlotContext, HeaderLeft, HeaderRight,
// usePageContentStyle) lives in @gpustack/core-ui so the host and the
// enterprise plugin share the SAME context instance and can portal into this
// layout-owned header bar. Re-exported here so existing host import sites
// keep working.
export {
  HeaderLeft,
  HeaderRight,
  usePageContentStyle
} from '@gpustack/core-ui';

const paddingInlinePageContainerContent = 24;
const groups: Record<string, string> = {
  models: 'menu.models',
  playground: 'menu.playground',
  gateway: 'menu.gateway',
  resources: 'menu.resources',
  'gpu-service': 'menu.gpuService',
  'access-control': 'menu.accessControl',
  usage: 'menu.billingAndUsage',
  billing: 'menu.billingAndUsage'
};
function CommandBar({
  title,
  children
}: {
  title?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { userSettings, setUserSettings } = useUserSettings();
  const { collapsed } = userSettings;
  const intl = useIntl();
  const path = useLocation().pathname.split('/')[1];
  const section = groups[path];
  const label = intl.formatMessage({
    id: collapsed ? 'common.button.expand' : 'common.button.collapse'
  });
  return (
    <Flex justify="space-between" align="center" className={pageBoxCss.command}>
      <Flex align="center" gap="small">
        <Button
          type="text"
          size="middle"
          aria-label={label}
          title={label}
          aria-expanded={!collapsed}
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() =>
            setUserSettings({ ...userSettings, collapsed: !collapsed })
          }
        />
        <Divider orientation="vertical" />
        <span>
          {section ? intl.formatMessage({ id: section }) : PRODUCT_NAME}
        </span>
        {title && (
          <>
            <RightOutlined style={{ fontSize: 10 }} />
            <strong>{title}</strong>
          </>
        )}
      </Flex>
      {children}
    </Flex>
  );
}

export const PageContainerInner: React.FC<
  PageContainerProps & {
    assistantActionRef?: (element: HTMLSpanElement | null) => void;
    styles?: {
      containerWrapper?: React.CSSProperties;
    };
  }
> = ({ children, styles, title, assistantActionRef, ...rest }) => {
  const { initialize: initialize } = useOverlayScroller({
    defer: false
  });
  const pageContext = useContext(RouteContext);
  const contentWrapperRef = useRef<HTMLDivElement | null>(null);
  const [contentEl, setContentEl] = useState<HTMLDivElement | null>(null);
  const [leftEl, setLeftEl] = useState<HTMLDivElement | null>(null);
  const [rightEl, setRightEl] = useState<HTMLDivElement | null>(null);
  const [footerEl, setFooterEl] = useState<HTMLDivElement | null>(null);
  const [contentStyleOverride, setContentStyleOverride] = useState<
    React.CSSProperties | undefined
  >(undefined);

  const handleContentRef = useCallback((node: HTMLDivElement | null) => {
    contentWrapperRef.current = node;
    setContentEl(node);
  }, []);

  useEffect(() => {
    if (contentWrapperRef.current) {
      const ins = initialize(contentWrapperRef.current);
      window.__GPUSTACK_BODY_SCROLLER__ = ins;
    }
  }, [initialize, contentWrapperRef]);

  const setContentStyle = useCallback(
    (style: React.CSSProperties | undefined) => {
      setContentStyleOverride(style);
      return () => setContentStyleOverride(undefined);
    },
    []
  );

  const slotOwnersRef = useRef<{ left: number; right: number }>({
    left: 0,
    right: 0
  });

  const registerSlot = useCallback((slot: 'left' | 'right') => {
    const owners = slotOwnersRef.current;
    owners[slot] += 1;
    if (process.env.NODE_ENV !== 'production' && owners[slot] > 1) {
      const name = slot === 'left' ? 'HeaderLeft' : 'HeaderRight';
      console.warn(
        `[PageContainerInner] ${owners[slot]} <${name}> are mounted at once; their content stacks in the same header slot. Only one page/component should own each slot at a time.`
      );
    }
    return () => {
      owners[slot] -= 1;
    };
  }, []);

  const slotValue = useMemo<
    HeaderSlotContextValue & {
      footerEl?: HTMLElement | null;
      contentEl?: HTMLElement | null;
    }
  >(
    () => ({
      leftEl,
      rightEl,
      footerEl,
      contentEl,
      setContentStyle,
      registerSlot
    }),
    [leftEl, rightEl, footerEl, contentEl, setContentStyle, registerSlot]
  );

  return (
    <HeaderSlotContext.Provider value={slotValue}>
      <div className={pageBoxCss.containerWrapper}>
        <PageContainer
          {...rest}
          fixedHeader={false}
          title={false}
          pageHeaderRender={false}
          style={{
            flex: 1
          }}
          token={{
            paddingInlinePageContainerContent: paddingInlinePageContainerContent
          }}
        >
          <CommandBar title={pageContext.title}>
            <ExtraContent assistantActionRef={assistantActionRef} />
          </CommandBar>
          <div className={pageBoxCss.title}>
            <div className={pageBoxCss.left}>
              <div ref={setLeftEl} className={pageBoxCss.leftSlot} />
              <span className={pageBoxCss.defaultTitle}>
                {pageContext.title}
              </span>
            </div>
            <div className={pageBoxCss.right}>
              <div ref={setRightEl} className={pageBoxCss.rightSlot} />
            </div>
          </div>
          <div
            className={classNames(pageBoxCss.contentWrapper, 'ais-workspace')}
            style={{ ...styles?.containerWrapper, ...contentStyleOverride }}
            ref={handleContentRef}
          >
            {children}
          </div>
          <div ref={setFooterEl} className={pageBoxCss.footerSlot} />
        </PageContainer>
      </div>
    </HeaderSlotContext.Provider>
  );
};

const PageBox: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  total?: number;
  filterKey?: number;
}> = ({ children, style, total, filterKey }) => {
  const { title } = useContext(RouteContext);
  const container = useRef<HTMLDivElement>(null);
  const previousKey = useRef(filterKey);
  useLayoutEffect(() => {
    if (previousKey.current === filterKey) return;
    previousKey.current = filterKey;
    const root = container.current;
    if (!root || filterKey == null) return;
    // Reset remounts the uncontrolled toolbar and removes its recovery button.
    // Keep focus inside this list, including when it is nested in a cluster.
    const active = root.ownerDocument.activeElement;
    if (active !== root.ownerDocument.body && !root.contains(active)) return;
    const inputs = root.querySelectorAll<HTMLInputElement>(
      'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not(:disabled)'
    );
    Array.from(inputs)
      .find((input) => input.getClientRects().length > 0)
      ?.focus({ preventScroll: true });
  }, [filterKey]);

  return (
    <div ref={container} style={style}>
      {typeof total === 'number' && title && (
        <HeaderLeft>
          <Flex gap="middle" align="center">
            <h1 className={pageBoxCss.listTitle}>{title}</h1>
            <span className={pageBoxCss.total}>{total.toLocaleString()}</span>
          </Flex>
        </HeaderLeft>
      )}
      {children}
    </div>
  );
};

export default PageBox;
