// Offer starter prompts for the current page. The composer owns the editable draft.

import {
  ArrowRightOutlined,
  BarChartOutlined,
  DownOutlined,
  RocketOutlined,
  SearchOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { TemplateCard } from '@gpustack/core-ui';
import { useIntl, useLocation } from '@umijs/max';
import { Button, Col, Flex, Row, Typography, theme } from 'antd';
import { useId, useState } from 'react';
import type { InspectionKind } from './api';
import FlashMascot from './flash-mascot';
import styles from './welcome.module.less';

const pageChecks: Record<string, InspectionKind> = {
  '/resources/cpus': 'cpu',
  '/resources/networks': 'network',
  '/resources/storage': 'storage',
  '/resources/gpus': 'gpu',
  '/models/deployments': 'instances'
};

const scenes = [
  { id: 'deploy', Icon: RocketOutlined, orgAdmin: true },
  { id: 'troubleshoot', Icon: SearchOutlined },
  { id: 'optimize', Icon: ThunderboltOutlined, orgAdmin: true },
  { id: 'resources', Icon: BarChartOutlined }
];

const moreCapabilities = [
  { id: 'benchmark', access: 'orgAdmin' },
  { id: 'trace', access: 'orgAdmin' },
  { id: 'docs' },
  { id: 'platform', access: 'platformAdmin' }
];

export default function AssistantWelcome({
  compact,
  canSeeOrgAdmin,
  canSeeAdmin,
  onCheck,
  onChoose
}: {
  compact: boolean;
  canSeeOrgAdmin: boolean;
  canSeeAdmin: boolean;
  onCheck?: (kind: InspectionKind) => void;
  onChoose: (prompt: string) => void;
}) {
  const intl = useIntl();
  const { pathname } = useLocation();
  const buddy = (name: string) =>
    intl.formatMessage({ id: 'assistant.buddy.' + name });
  const primary = pageChecks[pathname] || 'overview';
  const shortcuts: { kind: InspectionKind; Icon: typeof SearchOutlined }[] = [
    { kind: 'alerts', Icon: SearchOutlined },
    { kind: 'gpu', Icon: ThunderboltOutlined },
    { kind: 'instances', Icon: BarChartOutlined },
    { kind: 'overview', Icon: RocketOutlined }
  ];
  const t = (id: string) =>
    intl.formatMessage({ id: 'assistant.welcome.' + id });
  const {
    token: { marginXS }
  } = theme.useToken();
  const titleId = useId();
  const moreId = useId();
  const [expanded, setExpanded] = useState(false);
  const canManage = canSeeOrgAdmin || canSeeAdmin;

  return (
    <section className={styles.welcome} aria-labelledby={titleId}>
      <Flex vertical gap="middle">
        <div className={styles.intro}>
          <div className={styles.copy}>
            <h2 id={titleId} className={styles.title}>
              {t('title')}
            </h2>
            <p>{t('intro')}</p>
            {onCheck && (
              <Button
                type="primary"
                size="middle"
                icon={<ArrowRightOutlined aria-hidden />}
                iconPlacement="end"
                onClick={() => onCheck(primary)}
              >
                {buddy('start.' + primary)}
              </Button>
            )}
          </div>
          <div className={styles.character}>
            <FlashMascot face="happy" size={96} />
          </div>
        </div>
        {onCheck && (
          <div className={styles.quick}>
            {shortcuts
              .filter(({ kind }) => kind !== primary)
              .slice(0, 3)
              .map(({ kind, Icon }) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => onCheck(kind)}
                  className={styles.quickItem}
                >
                  <Icon aria-hidden />
                  <span>{buddy('quick.' + kind)}</span>
                </button>
              ))}
          </div>
        )}
        <div className={styles.suggestions}>{buddy('examples')}</div>
        <Row gutter={[marginXS, marginXS]}>
          {scenes
            .filter(({ orgAdmin }) => !orgAdmin || canManage)
            .map(({ id, Icon }) => {
              const example = t(id + '.example');
              return (
                <Col key={id} span={compact ? 24 : 12}>
                  <TemplateCard
                    className={styles.scenario}
                    height="100%"
                    header={
                      <Flex
                        align="center"
                        gap="small"
                        className={styles.scenarioTitle}
                      >
                        <span className={styles.scenarioIcon}>
                          <Icon aria-hidden="true" />
                        </span>
                        <span>{t(id + '.title')}</span>
                        <ArrowRightOutlined
                          aria-hidden
                          style={{ marginInlineStart: 'auto', fontSize: 12 }}
                        />
                      </Flex>
                    }
                    onClick={() => onChoose(example)}
                  >
                    <Typography.Text
                      type="secondary"
                      className={styles.description}
                    >
                      {example}
                    </Typography.Text>
                  </TemplateCard>
                </Col>
              );
            })}
        </Row>
        <div>
          <Button
            type="text"
            icon={
              <DownOutlined aria-hidden="true" rotate={expanded ? 180 : 0} />
            }
            className={styles.moreButton}
            aria-expanded={expanded}
            aria-controls={moreId}
            onClick={() => setExpanded(!expanded)}
          >
            {t('more')}
          </Button>
          <div id={moreId}>
            {expanded && (
              <Flex vertical className={styles.moreList}>
                {moreCapabilities
                  .filter(({ access }) =>
                    access === 'platformAdmin'
                      ? canSeeAdmin
                      : access !== 'orgAdmin' || canManage
                  )
                  .map(({ id }) => {
                    const title = t(id + '.title');
                    const example = t(id + '.example');
                    return (
                      <Button
                        key={id}
                        aria-label={title}
                        type="text"
                        block
                        className={styles.moreRow}
                        onClick={() => onChoose(example)}
                      >
                        <Flex
                          vertical
                          align="start"
                          gap={2}
                          className={styles.moreContent}
                        >
                          <Flex
                            align="center"
                            justify="space-between"
                            gap="small"
                            className={styles.moreRowHeader}
                          >
                            <Typography.Text strong>{title}</Typography.Text>
                            <ArrowRightOutlined aria-hidden="true" />
                          </Flex>
                          <Typography.Text
                            type="secondary"
                            className={styles.moreExample}
                          >
                            {example}
                          </Typography.Text>
                        </Flex>
                      </Button>
                    );
                  })}
              </Flex>
            )}
          </div>
        </div>
      </Flex>
    </section>
  );
}
