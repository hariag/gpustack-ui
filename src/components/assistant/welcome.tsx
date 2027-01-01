// Offer starter prompts for the current page. The composer owns the editable draft.

import {
  ArrowRightOutlined,
  BarChartOutlined,
  DownOutlined,
  RocketOutlined,
  SearchOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { TemplateCard } from '@tokenflash/core-ui';
import { useIntl, useLocation } from '@umijs/max';
import { Button, Col, Flex, Row, Typography, theme } from 'antd';
import { useId, useState } from 'react';
import type { InspectionKind } from './api';
import FlashMascot from './flash-mascot';
import { groups } from './skill-catalog';
import type { HubTab } from './use-workspace';
import styles from './welcome.module.less';

const pageChecks: Record<string, InspectionKind> = {
  '/resources/cpus': 'cpu',
  '/resources/networks': 'network',
  '/resources/storage': 'storage',
  '/resources/gpus': 'gpu',
  '/resources/clusters/list': 'clusters',
  '/gateway/routes': 'routes',
  '/models/kv-cache': 'cache',
  '/models/modelfiles': 'files',
  '/models/benchmark': 'benchmarks',
  '/usage/overview': 'usage',
  '/usage/billing': 'billing',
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
  skillsOnly,
  onHub,
  skills,
  favorites,
  temporary,
  canSeeOrgAdmin,
  canSeeAdmin,
  onCheck,
  onChoose
}: {
  compact: boolean;
  skillsOnly: boolean;
  skills: InspectionKind[];
  favorites?: InspectionKind[];
  onHub: (tab: HubTab) => void;
  temporary: boolean;
  canSeeOrgAdmin: boolean;
  canSeeAdmin: boolean;
  onCheck?: (kind: InspectionKind) => void;
  onChoose: (prompt: string) => void;
}) {
  const intl = useIntl();
  const { pathname } = useLocation();
  const buddy = (name: string) =>
    intl.formatMessage({ id: 'assistant.buddy.' + name });
  const hub = (name: string) =>
    intl.formatMessage({ id: 'assistant.hub.' + name });
  const primary =
    [pageChecks[pathname], 'overview', 'usage', 'access'].find(
      (k): k is InspectionKind => skills.includes(k as InspectionKind)
    ) || 'access';
  const shortcuts = Array.from(
    new Set<InspectionKind>([
      ...(favorites || []),
      'alerts',
      'gpu',
      'instances',
      'overview',
      'available_models',
      'media',
      'billing',
      'access',
      ...skills
    ])
  )
    .filter(
      (kind) =>
        kind !== primary && skills.includes(kind) && Object.hasOwn(groups, kind)
    )
    .slice(0, 3)
    .map((kind) => ({ kind, Icon: groups[kind][1] }));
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
            <p>
              {temporary
                ? hub('privateIntro')
                : canManage
                  ? t('intro')
                  : hub('memberIntro')}
            </p>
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
            {shortcuts.map(({ kind, Icon }) => (
              <button
                key={kind}
                type="button"
                onClick={() => onCheck(kind)}
                className={styles.quickItem}
              >
                <Icon aria-hidden />
                <span>
                  {['overview', 'alerts', 'gpu', 'instances'].includes(kind)
                    ? buddy('quick.' + kind)
                    : hub('skill.' + kind)}
                </span>
              </button>
            ))}
          </div>
        )}
        <div className={styles.links}>
          {onCheck && (
            <button type="button" onClick={() => onHub('skills')}>
              {hub('allSkills')} · {skills.length}
              <ArrowRightOutlined aria-hidden />
            </button>
          )}
          <button type="button" onClick={() => onHub('sessions')}>
            {hub('sessions')}
          </button>
          <button type="button" onClick={() => onHub('memory')}>
            {hub('memory')}
          </button>
        </div>
        {!skillsOnly && (
          <div className={styles.suggestions}>{buddy('examples')}</div>
        )}
        {!skillsOnly && (
          <Row gutter={[marginXS, marginXS]}>
            {(canManage
              ? scenes
              : [
                  { id: 'docs', Icon: SearchOutlined, orgAdmin: false },
                  { id: 'personal', Icon: BarChartOutlined, orgAdmin: false }
                ]
            )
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
        )}
        {!skillsOnly && canManage && (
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
        )}
      </Flex>
    </section>
  );
}
