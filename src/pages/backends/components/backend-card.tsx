import PluginExtraFields from '@/components/plugin-extra-fields';
import sortVersions from '@/utils/sort-versions';
import {
  AutoTooltip,
  DropdownActions,
  IconFont,
  TagsWrapper,
  TemplateCard,
  ThemeTag
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Flex, Tag } from 'antd';
import _ from 'lodash';
import { useMemo } from 'react';
import {
  backendActions,
  BackendSourceLabelMap,
  BackendSourceValueMap,
  backendVisualIndex,
  builtInBackendLogos,
  customColors,
  customIcons,
  getGpuColor,
  TagColorMap
} from '../config';
import { ListItem } from '../config/types';
import styles from './backend-card.module.less';
interface BackendCardProps {
  onClick?: (data: any) => void;
  onSelect?: (item: any) => void;
  actionsRenderer?: (data: ListItem) => React.ReactNode;
  data: ListItem;
  layout?: 'default' | 'community';
  active?: boolean;
}

export const generateIcon = (data: ListItem, height?: number) => {
  const innHeight = height || 20;
  if (builtInBackendLogos[data.backend_name]) {
    return (
      <img
        alt=""
        src={builtInBackendLogos[data.backend_name]}
        height={innHeight}
      />
    );
  }
  if (data.icon) {
    return <img alt="" src={data.icon} height={innHeight} />;
  }
  // Hashed on the name so a backend keeps its identity across environments —
  // `data.id % n` re-rolled both the colour and the glyph whenever ids differed.
  const color =
    customColors[backendVisualIndex(data.backend_name, customColors.length)];
  const icon =
    customIcons[backendVisualIndex(data.backend_name, customIcons.length)];

  return (
    <Tag
      className={styles.icon}
      color={color}
      variant="filled"
      style={{ width: height || 28, height: height || 28 }}
    >
      {icon}
    </Tag>
  );
};

const BackendCard: React.FC<BackendCardProps> = ({
  data,
  onClick,
  onSelect,
  actionsRenderer,
  layout = 'default',
  active
}) => {
  const intl = useIntl();

  const handleOnSelect = (item: any) => {
    onSelect?.({ action: item.key, data });
  };

  const handleClick = () => {
    onSelect?.({ action: 'view_versions', data: data });
    onClick?.(data);
  };

  const renderIcon = () => {
    return generateIcon(data, 32);
  };

  const actions = useMemo(() => {
    return backendActions.filter((item) => !item.show || item.show(data));
  }, [data]);

  const handleonClickAction = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const renderTag = (item: any) => {
    const color = getGpuColor(item);
    return (
      <AutoTooltip
        ghost
        minWidth={20}
        showTitle
        title={
          _.join(
            [...(data.framework_index_map?.[item] || [])].sort(sortVersions),
            ', '
          ) || false
        }
      >
        <ThemeTag
          key={item}
          opacity={1}
          style={{
            marginRight: 0,
            color: `color-mix(in srgb, var(--ant-${color}-7, var(--ant-color-primary-text)) 56%, var(--ant-color-text))`
          }}
          color={color}
        >
          {item}
        </ThemeTag>
      </AutoTooltip>
    );
  };

  const renderFrameworks = () => {
    const frameworks = _.keys(data.framework_index_map || {});

    return (
      <div className={styles.info}>
        <Flex align="center" gap={4}>
          <IconFont className="icon" type="icon-gpu1" />
          <span>
            {intl.formatMessage({ id: 'backend.availableFrameworks' })}:{' '}
          </span>
        </Flex>
        <TagsWrapper
          gap={8}
          dataList={frameworks}
          renderTag={renderTag}
        ></TagsWrapper>
      </div>
    );
  };

  const renderSource = () => {
    if (layout === 'community') {
      return null;
    }
    const source = data.is_built_in
      ? BackendSourceLabelMap[BackendSourceValueMap.BUILTIN] || ''
      : BackendSourceLabelMap[data.backend_source] || '';
    const ownerTag = (
      <PluginExtraFields
        name="BackendOwnerTag"
        context={{ ownerPrincipalId: data.owner_principal_id }}
      />
    );
    if (!source) {
      return ownerTag;
    }
    return (
      <Flex gap={6} align="center">
        <ThemeTag
          color={
            TagColorMap[
              data.is_built_in
                ? BackendSourceValueMap.BUILTIN
                : data.backend_source
            ]
          }
          className="font-400"
          opacity={1}
          variant="filled"
          style={{
            borderRadius: 'var(--ant-border-radius)',
            margin: 0,
            color: 'var(--ant-color-primary-text)',
            width: 'max-content'
          }}
        >
          {intl.formatMessage({
            id: source
          })}
        </ThemeTag>
        {ownerTag}
      </Flex>
    );
  };

  const renderActions = () => {
    return actionsRenderer ? (
      actionsRenderer(data)
    ) : actions.length ? (
      <span onClick={handleonClickAction} className="operations">
        <DropdownActions
          menu={{
            items: actions,
            onClick: handleOnSelect
          }}
        >
          <Button
            icon={<IconFont type="icon-more"></IconFont>}
            size="small"
            type="text"
            // Icon-only: without this the button has no accessible name at all.
            aria-label={intl.formatMessage({ id: 'common.button.more' })}
            title={intl.formatMessage({ id: 'common.button.more' })}
          ></Button>
        </DropdownActions>
      </span>
    ) : null;
  };

  return (
    <TemplateCard
      className={styles.card}
      onClick={handleClick}
      clickable={true}
      hoverable={true}
      disabled={false}
      active={active}
      height="100%"
      header={
        <Flex
          align="center"
          justify="space-between"
          gap={8}
          style={{ width: '100%' }}
        >
          <Flex align="center" gap={8}>
            <span className={styles.logo}>{renderIcon()}</span>
            {data.backend_family && (
              <ThemeTag
                opacity={1}
                title={intl.formatMessage({ id: 'backend.form.family' })}
              >
                {data.backend_family}
              </ThemeTag>
            )}
          </Flex>
          {renderActions()}
        </Flex>
      }
    >
      <Flex vertical gap={12} className={styles.content}>
        <Flex align="center" gap={8} wrap className={styles.name}>
          <span>
            {data.backend_source === BackendSourceValueMap.CUSTOM
              ? data.backend_name.replace(/-custom$/g, '')
              : data.backend_name}
          </span>
          {renderSource()}
        </Flex>
        {renderFrameworks()}
      </Flex>
    </TemplateCard>
  );
};

export default BackendCard;
