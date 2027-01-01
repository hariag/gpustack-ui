import PluginExtraFields from '@/components/plugin-extra-fields';
import { getTokenFlashPlugin } from '@/plugins';
import { ApiOutlined, PlayCircleOutlined } from '@ant-design/icons';
import {
  AutoTooltip,
  DropdownActions,
  IconFont,
  StatusDot,
  TagsWrapper,
  TemplateCard,
  ThemeTag
} from '@tokenflash/core-ui';
import { useIntl, useNavigate } from '@umijs/max';
import { Button, Flex, Tooltip, Typography } from 'antd';
import classNames from 'classnames';
import _ from 'lodash';
import React, { useMemo } from 'react';
import ModelTag, { categoryConfig } from '../../_components/model-tag';
import {
  modelCategoriesMap,
  MyModelsStatusLabelMap,
  MyModelsStatusMap
} from '../config';
import {
  categoryToPathMap,
  myModelActions,
  type MyModelAction
} from '../config/button-actions';
import styles from '../style/model-surface.module.less';
import { formatAccessPolicy } from '../utils/model-routes';
import ModelMark from './model-mark';

const renderTag = (item: any, index = 0) => {
  return (
    <ThemeTag key={item} className="tag-item" color="purple">
      {item}
    </ThemeTag>
  );
};

const ModelItem: React.FC<{
  compact?: boolean;
  model: Record<string, any>;
  onClick?: (model: Record<string, any>) => void;
}> = (props) => {
  const { model, onClick, compact } = props;
  const intl = useIntl();
  const navigate = useNavigate();
  // A plugin may contribute extra card actions (enterprise adds
  // "Pricing", which opens a drawer it owns) via
  // `myModels.useGenerateActions` — same seam as the cluster list's
  // row actions. Without the plugin the menu holds just the built-ins.
  const { useGenerateActions, useExtraVisible } =
    getTokenFlashPlugin()?.myModels || {};
  // Whether the plugin's block below the tags actually renders content.
  // Only the plugin can answer (its own context decides), and the host
  // needs it because the layout around the slot changes: with content
  // the group grows from the top, without it the tags hug the card's
  // bottom edge. No plugin, or no answer → nothing there.
  const hasExtra = useExtraVisible?.() ?? false;
  const actionList: MyModelAction[] =
    useGenerateActions?.({ actions: myModelActions }) || myModelActions;
  const actions = actionList.filter((item) =>
    item.show ? item.show(model) : true
  );

  const handleCardClick = () => {
    onClick?.(model);
  };

  // ``model.name`` from ``/v2/my-models`` is the OpenAI-style id
  // (org-prefixed for non-platform routes, bare for platform). Use it
  // verbatim — the playground / dispatcher both key off that exact id.
  const openPlayground = () => {
    const modelName = encodeURIComponent(model.name);
    for (const [category, path] of Object.entries(categoryToPathMap)) {
      if (
        model.categories?.includes(category) &&
        [
          modelCategoriesMap.text_to_speech,
          modelCategoriesMap.speech_to_text
        ].includes(category)
      ) {
        navigate(`${path}&model=${modelName}`);
        return;
      }
      if (model.categories?.includes(category)) {
        navigate(`${path}?model=${modelName}`);
        return;
      }
    }
    navigate(`/playground/chat?model=${modelName}`);
  };

  const handleSelectAction = ({ key }: { key: string }) => {
    const action = actions.find((item) => item.key === key);
    // A plugin action is self-contained (it opens the overlay the
    // plugin owns); built-ins are dispatched by key here.
    if (action?.onClick) {
      action.onClick(model);
      return;
    }
    if (key === 'playground') {
      openPlayground();
    }
  };

  // The card itself is clickable (opens API access info); keep the
  // menu isolated so opening it doesn't also trigger the card click.
  const handleActionsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  // context length
  const maxToken = useMemo(() => {
    const meta = model.meta || {};
    const { max_model_len, n_ctx, n_slot, max_total_tokens } = meta || {};

    let max_tokens: number = 0;

    if (n_ctx && n_slot) {
      max_tokens = _.divide(n_ctx, n_slot);
    } else if (max_model_len) {
      max_tokens = max_model_len;
    } else if (max_total_tokens) {
      max_tokens = max_total_tokens;
    }

    return _.round(max_tokens / 1024);
  }, [model]);

  const accessLabel = formatAccessPolicy(model.access_policy, intl);
  const hasTargets =
    Number.isFinite(model.ready_targets) && Number.isFinite(model.targets);
  const playground = actions.some((item) => item.key === 'playground');
  return (
    <TemplateCard
      height="100%"
      className={classNames(styles.tile, compact && styles.compact)}
      clickable
      hoverable
      onClick={handleCardClick}
      header={
        <Flex align="center" gap={12} style={{ width: '100%', minWidth: 0 }}>
          <ModelMark name={model.name} categories={model.categories} />
          <Flex vertical gap={4} className={styles.title}>
            <AutoTooltip ghost>{model.name}</AutoTooltip>
            <Tooltip title={model.state_message}>
              <span className={styles.subTitle}>
                <StatusDot
                  statusValue={{
                    status: MyModelsStatusMap[model.status],
                    text: MyModelsStatusLabelMap[model.status]
                      ? intl.formatMessage({
                          id: MyModelsStatusLabelMap[model.status]
                        })
                      : ''
                  }}
                />
              </span>
            </Tooltip>
          </Flex>
          {actions.length > 0 && (
            <span
              className={styles.action}
              onClick={handleActionsClick}
              onKeyDown={(e) => e.stopPropagation()}
            >
              <DropdownActions
                menu={{
                  // Strip the card-side fields before antd sees them:
                  // it treats a menu item's own `onClick` as a click
                  // callback and would fire a plugin action a second
                  // time, with a menu-info arg instead of the model.
                  items: actions.map((item) =>
                    _.omit(item, ['show', 'order', 'onClick'])
                  ),
                  onClick: handleSelectAction
                }}
              >
                <Button
                  aria-label={intl.formatMessage({ id: 'common.button.more' })}
                  icon={<IconFont type="icon-more"></IconFont>}
                  size="small"
                  type="text"
                ></Button>
              </DropdownActions>
            </span>
          )}
        </Flex>
      }
      footer={
        <Flex
          className={styles.footer}
          align="center"
          justify="space-between"
          wrap
          gap={8}
        >
          <Flex align="center" gap={4} className={styles.cta}>
            <ApiOutlined />
            {intl.formatMessage({ id: 'models.table.button.apiAccessInfo' })}
          </Flex>
          {playground && (
            <Button
              type="link"
              size="small"
              icon={<PlayCircleOutlined />}
              onKeyDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                handleSelectAction({ key: 'playground' });
              }}
            >
              {intl.formatMessage({ id: 'menu.playground' })}
            </Button>
          )}
        </Flex>
      }
    >
      <Flex vertical className={styles.body} gap={8}>
        {(accessLabel || hasTargets) && (
          <Flex gap={16} align="center" wrap className={styles.serviceFacts}>
            {hasTargets && (
              <Flex align="center" gap={8}>
                <span>
                  {intl.formatMessage({ id: 'models.square.readyTargets' })}
                </span>
                <strong>
                  {model.ready_targets} / {model.targets}
                </strong>
              </Flex>
            )}
            {accessLabel && (
              <Flex align="center" gap={8}>
                <span>
                  {intl.formatMessage({ id: 'modelMonitoring.access' })}
                </span>
                <strong>{accessLabel}</strong>
              </Flex>
            )}
          </Flex>
        )}
        {model.description && (
          <Typography.Paragraph
            className={styles.description}
            ellipsis={{ rows: 2, tooltip: model.description }}
          >
            {model.description}
          </Typography.Paragraph>
        )}
        <Flex
          wrap
          align="center"
          gap={4}
          className={hasExtra ? undefined : styles.metadata}
        >
          {model.categories?.map((key: string) =>
            categoryConfig[key] ? (
              <ModelTag key={key} categories={[key]} />
            ) : (
              <ThemeTag key={key}>{key}</ThemeTag>
            )
          )}
          {maxToken > 0 && (
            <ThemeTag color="purple">
              {intl.formatMessage(
                { id: 'models.catalog.context' },
                { size: `${maxToken}K` }
              )}
            </ThemeTag>
          )}
          {model.meta?.voices?.length > 0 && (
            <TagsWrapper
              gap={8}
              dataList={model.meta.voices}
              renderTag={renderTag}
            />
          )}
        </Flex>
        <PluginExtraFields
          name="ModelPriceSummary"
          context={{
            model,
            styles: {
              wrapper: {
                marginTop: 12,
                paddingTop: 12,
                borderTop: '1px solid var(--ant-color-border-secondary)'
              }
            }
          }}
        />
      </Flex>
    </TemplateCard>
  );
};

export default ModelItem;
