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

const CatalogItem = ({ data, onClick, compact }: CatalogItemProps) => {
  const intl = useIntl();
  const source = data.source_name || data.source_type;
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
              <AutoTooltip ghost className={styles.subTitle}>
                {source}
              </AutoTooltip>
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
              <ModelTag key={key} categoryKey={key} />
            ) : (
              <ThemeTag key={key}>{key}</ThemeTag>
            )
          )}
          {size && <ThemeTag>{size}</ThemeTag>}
          {data.capabilities?.map((item) => (
            <ThemeTag key={item} color="purple" opacity={1}>
              {item.split('/').reverse().join(' ').replace(/_/g, ' ')}
            </ThemeTag>
          ))}
        </Flex>
      </Flex>
    </TemplateCard>
  );
};

export default CatalogItem;
