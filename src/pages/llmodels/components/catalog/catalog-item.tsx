import ModelTag, { categoryConfig } from '@/pages/_components/model-tag';
import { PlusOutlined } from '@ant-design/icons';
import {
  AutoTooltip,
  CopyButton,
  IconFont,
  TemplateCard,
  ThemeTag
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Flex, Typography } from 'antd';
import classNames from 'classnames';
import styles from '../../style/model-surface.module.less';
import ModelMark from '../model-mark';
import { NvidiaIcon, providers } from './catalog-sources';
import css from './catalog-sources.module.less';
import {
  catalogBlockReason,
  catalogCategoryLabels,
  catalogImageLabel,
  deploymentTarget,
  type CatalogRow
} from './external-catalog';

interface CatalogItemProps {
  row: CatalogRow;
  onDetails: () => void;
  onDeploy: () => void;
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

const CatalogItem = ({
  row,
  onDetails,
  onDeploy,
  compact
}: CatalogItemProps) => {
  const intl = useIntl();
  const data = row.item;
  const builtin = row.origin === 'builtin' ? row.item : undefined;
  const external = row.origin === 'builtin' ? undefined : row.item;
  const origin = builtin?.source_name || builtin?.source_type;
  const image = external?.source === 'nvcr' ? external.image_name : undefined;
  const label = image ? catalogImageLabel(image) : undefined;
  const categories = catalogCategoryLabels(data.categories);
  const address = image || external?.repo_id;
  const source = image
    ? 'NVIDIA NIM'
    : external
      ? [providers[external.source], external.author]
          .filter(Boolean)
          .join(' · ')
      : origin === 'builtin'
        ? intl.formatMessage({ id: 'models.catalog.builtin' })
        : origin;
  const licenses = builtin?.licenses?.join(' · ');
  const size =
    builtin && builtin.size > 0
      ? `${builtin.size}${builtin.size_unit || 'B'}${builtin.activated_size ? `-A${builtin.activated_size}B` : ''}`
      : undefined;
  const target = external && deploymentTarget(external);
  const unavailable = !!external && !target;
  const action =
    target?.kind === 'version'
      ? 'catalog.hub.chooseVersion'
      : unavailable
        ? 'catalog.hub.notSupported'
        : 'common.button.deploy';
  const tags = label
    ? [label.tag || label.digest]
    : target?.kind === 'repository' && target.model.isGGUF
      ? ['GGUF']
      : [];
  return (
    <TemplateCard
      className={classNames(styles.tile, compact && styles.compact)}
      hoverable
      height="100%"
      header={
        <Flex align="center" gap={12} style={{ width: '100%', minWidth: 0 }}>
          {image ? (
            <span className={css.provider}>
              <NvidiaIcon size={28} />
            </span>
          ) : (
            <ModelMark
              icon={builtin?.icon}
              name={data.name}
              categories={data.categories}
            />
          )}
          <Flex vertical gap={4} className={styles.title}>
            <button
              type="button"
              className={css.titleLink}
              onClick={onDetails}
              title={data.name}
            >
              <AutoTooltip ghost>{data.name}</AutoTooltip>
            </button>
            {source && (
              <Flex className={styles.subTitle} align="center" gap={8}>
                <AutoTooltip ghost>{source}</AutoTooltip>
                {label?.domestic && (
                  <span className={css.domestic}>
                    {intl.formatMessage({ id: 'catalog.hub.domestic' })}
                  </span>
                )}
              </Flex>
            )}
          </Flex>
          {builtin?.experimental && (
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
            {address && (
              <CopyButton
                type="link"
                size="small"
                text={address}
                btnText={intl.formatMessage({
                  id: image ? 'catalog.hub.copyImage' : 'catalog.hub.copyRepo'
                })}
              />
            )}
            {builtin?.release_date && (
              <Flex
                align="center"
                gap={4}
                title={intl.formatMessage({
                  id: 'models.catalog.release.date'
                })}
              >
                <IconFont type="icon-new_release_outlined" />
                <span className="tabular-nums" style={{ whiteSpace: 'nowrap' }}>
                  {builtin.release_date}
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
          <Button
            type="text"
            className={styles.cta}
            icon={unavailable ? undefined : <PlusOutlined />}
            onClick={onDeploy}
            disabled={unavailable}
            title={
              external && !target
                ? intl.formatMessage({ id: catalogBlockReason(external) })
                : target?.kind === 'version'
                  ? intl.formatMessage({ id: 'catalog.hub.versionHint' })
                  : undefined
            }
          >
            {intl.formatMessage({ id: action })}
          </Button>
        </Flex>
      }
    >
      <Flex vertical className={styles.body} gap={8}>
        {label && image ? (
          <div className={css.image} title={image}>
            {label.namespace && (
              <span className={css.namespace}>{label.namespace}/</span>
            )}
            <span className={css.imageName}>{label.name}</span>
          </div>
        ) : (
          (data.description || address) && (
            <Typography.Paragraph
              className={styles.description}
              ellipsis={{ rows: 2, tooltip: data.description }}
            >
              {data.description || address}
            </Typography.Paragraph>
          )
        )}
        <Flex wrap align="center" gap={4} className={styles.metadata}>
          {!categories.length && (!!external || !!data.categories?.length) && (
            <ThemeTag opacity={1}>
              {intl.formatMessage({ id: 'catalog.hub.unclassified' })}
            </ThemeTag>
          )}
          {categories.map((key) =>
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
          {tags.map(
            (tag) =>
              tag && (
                <ThemeTag
                  key={tag}
                  opacity={1}
                  style={{
                    whiteSpace: 'normal',
                    overflowWrap: 'anywhere',
                    maxWidth: '100%'
                  }}
                >
                  {tag}
                </ThemeTag>
              )
          )}
          {builtin?.capabilities?.map((item) => (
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
