import crystal from '@/assets/tokenflash/crystal.svg';
import Assistant from '@/components/assistant';
import chat from '@/components/assistant/index.module.less';
import welcome from '@/components/assistant/welcome.module.less';
import { createStyles } from 'antd-style';

// Only the standalone route owns this surface. The docked assistant keeps its
// native narrow layout, composer, action cards and keyboard interactions.
const useStyles = createStyles(({ css, token }) => ({
  workspace: css`
    height: 100%;
    min-height: 0;
    box-sizing: border-box;
    padding: ${token.paddingLG}px;
    border: 1px solid var(--color-border-container);
    border-radius: var(--border-radius-container);
    background: ${token.colorBgContainer};
    --assistant-body-pad-x: ${token.paddingXS}px;
    --assistant-body-pad-y: ${token.paddingSM}px;

    .${welcome.welcome} {
      flex: none;
      width: 100%;
      margin-block: auto;
    }

    .${welcome.title} {
      font-size: ${token.fontSizeHeading3}px;
      line-height: ${token.lineHeightHeading3};
      text-align: center;
      margin-bottom: ${token.marginXS}px;
      &::before {
        content: '';
        display: block;
        height: 96px;
        margin: 0 auto ${token.marginSM}px;
        background: url(${crystal}) 50% 50% / auto 100% no-repeat;
      }
      + .ant-typography {
        text-align: center;
        margin-bottom: ${token.margin}px;
      }
    }

    .${welcome.welcome} .${welcome.scenario} {
      padding: ${token.padding}px ${token.paddingLG}px;
      border-radius: var(--border-radius-lg);
      background: ${token.colorFillQuaternary};
      &:hover,
      &:focus-visible {
        border-color: ${token.colorPrimaryBorderHover};
        background: ${token.colorPrimaryBg};
      }
    }
    .${welcome.welcome} .${welcome.scenarioIcon} {
      color: ${token.colorPrimary};
      font-size: ${token.fontSizeHeading5}px;
    }
    .${welcome.welcome} .${welcome.description} {
      color: ${token.colorTextSecondary};
      font-size: ${token.fontSize}px;
    }
    .${welcome.welcome} .${welcome.example} {
      color: ${token.colorLink};
    }
    .${chat.onboarding} {
      padding: ${token.paddingXL}px;
      border-radius: var(--border-radius-container);
    }
    .${chat.userBubble} {
      padding: ${token.paddingSM}px ${token.padding}px;
      background: ${token.colorPrimaryBg};
      border-radius: var(--border-radius-container) var(--border-radius-mini)
        var(--border-radius-container) var(--border-radius-container);
    }
    .${chat.composerCard} {
      padding: ${token.padding}px;
      gap: ${token.paddingSM}px;
      border-radius: var(--border-radius-container);
    }
  `
}));

export default function AssistantPage() {
  const { styles } = useStyles();
  return (
    <section className={styles.workspace}>
      <Assistant mode="standalone" />
    </section>
  );
}
