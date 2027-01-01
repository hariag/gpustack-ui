import ModelTag, { categoryConfig } from '@/pages/_components/model-tag';
import { PlusOutlined } from '@ant-design/icons';
import {
  AutoTooltip,
  IconFont,
  TemplateCard,
  ThemeTag
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Flex, Typography } from 'antd';
import classNames from 'classnames';
import type { CatalogItem as CatalogItemType } from '../../config/types';
import styles from '../../style/model-surface.module.less';
import ModelMark from '../model-mark';

interface CatalogItemProps {
  data: CatalogItemType;
  onClick: (data: CatalogItemType) => void;
  compact?: boolean;
}

const capabilityKeys: Record<string, string> = {
  'sync audio': 'models.catalog.syncAudio',
  vision: 'models.catalog.vision',
  tools: 'models.catalog.tools',
  reasoning: 'models.catalog.reasoning',
  thinking: 'models.catalog.reasoning'
};

function capabilityLabel(
  value: string,
  t: ReturnType<typeof useIntl>['formatMessage']
) {
  const label = value.split('/').reverse().join(' ').replace(/_/g, ' ');
  if (capabilityKeys[label]) return t({ id: capabilityKeys[label] });
  const dimensions = label.match(/^(\d+) dimensions$/);
  if (dimensions)
    return t({ id: 'models.catalog.dimensions' }, { size: dimensions[1] });
  const tokens = label.match(/^([\d.]+[kKmM]?) max tokens$/);
  if (tokens) return t({ id: 'models.catalog.maxTokens' }, { size: tokens[1] });
  const context = label.match(/^([\d.]+[kKmM]?) context$/);
  return context
    ? t({ id: 'models.catalog.context' }, { size: context[1] })
    : label;
}

const CatalogItem = ({ data, onClick, compact }: CatalogItemProps) => {
  const intl = useIntl();
  const origin = data.source_name || data.source_type;
  const source =
    origin === 'builtin'
      ? intl.formatMessage({ id: 'models.catalog.builtin' })
      : origin;
  const licenses = data.licenses?.join(' · ');
  const size =
    data.size > 0
      ? `${data.size}${data.size_unit || 'B'}${data.activated_size ? `-A${data.activated_size}B` : ''}`
      : undefined;
  return (
    <TemplateCard
      className={classNames(styles.tile, compact && styles.compact)}
      clickable
      hoverable
      height="100%"
      onClick={() => onClick(data)}
      header={
        <Flex align="center" gap={12} style={{ width: '100%', minWidth: 0 }}>
          <ModelMark
            icon={data.icon}
            name={data.name}
            categories={data.categories}
          />
          <Flex vertical gap={4} className={styles.title}>
            <AutoTooltip ghost>{data.name}</AutoTooltip>
            {source && (
              <div className={styles.subTitle}>
                <AutoTooltip ghost>{source}</AutoTooltip>
              </div>
            )}
          </Flex>
          {data.experimental && (
            <ThemeTag color="blue" opacity={1}>
              {intl.formatMessage({ id: 'common.tag.experimental' })}
            </ThemeTag>
          )}
        </Flex>
      }
      footer={
        <Flex
          align="center"
          justify="space-between"
          className={styles.footer}
          gap={8}
          wrap
        >
          <Flex
            align="center"
            gap={12}
            className={styles.subTitle}
            style={{ flex: 1 }}
          >
            {data.release_date && (
              <Flex
                align="center"
                gap={4}
                title={intl.formatMessage({
                  id: 'models.catalog.release.date'
                })}
              >
                <IconFont type="icon-new_release_outlined" />
                <span className="tabular-nums" style={{ whiteSpace: 'nowrap' }}>
                  {data.release_date}
                </span>
              </Flex>
            )}
            {licenses && (
              <Flex align="center" gap={4} style={{ minWidth: 0 }}>
                <IconFont type="icon-license" />
                <AutoTooltip ghost>{licenses}</AutoTooltip>
              </Flex>
            )}
          </Flex>
          <Flex className={styles.cta} align="center" gap={4}>
            <PlusOutlined />
            {intl.formatMessage({ id: 'common.button.deploy' })}
          </Flex>
        </Flex>
      }
    >
      <Flex vertical className={styles.body} gap={8}>
        {data.description && (
          <Typography.Paragraph
            className={styles.description}
            ellipsis={{ rows: 2, tooltip: data.description }}
          >
            {data.description}
          </Typography.Paragraph>
        )}
        <Flex wrap align="center" gap={4} className={styles.metadata}>
          {data.categories?.map((key) =>
            categoryConfig[key] ? (
              <ModelTag key={key} categories={[key]} />
            ) : (
              <ThemeTag key={key} opacity={1}>
                {key}
              </ThemeTag>
            )
          )}
          {size && (
            <ThemeTag
              opacity={1}
              style={{ color: 'var(--ant-color-text-secondary)' }}
            >
              {size}
            </ThemeTag>
          )}
          {data.capabilities?.map((item) => (
            <ThemeTag
              key={item}
              color="purple"
              opacity={1}
              style={{
                color: 'var(--ant-color-primary-text)',
                backgroundColor: 'var(--ais-soft)'
              }}
            >
              {capabilityLabel(item, intl.formatMessage)}
            </ThemeTag>
          ))}
        </Flex>
      </Flex>
    </TemplateCard>
  );
};

export default CatalogItem;
