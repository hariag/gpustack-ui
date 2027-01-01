import {
  ClearOutlined,
  ExclamationCircleOutlined,
  ReloadOutlined,
  SearchOutlined
} from '@ant-design/icons';
import { NoResult } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import type { ComponentProps } from 'react';
import FeatureFigure from './feature-figure';
import css from './feature-figure.module.less';

export type EmptyActions = {
  loadError?: 'failed' | 'forbidden';
  onReset?: () => void;
  onRetry?: () => void;
};

export default function InventoryEmpty({
  loadError,
  onReset,
  onRetry,
  filters,
  filterHint,
  noFoundText,
  image,
  title,
  subTitle,
  buttonIcon,
  buttonText,
  onClick,
  ...props
}: ComponentProps<typeof NoResult> & EmptyActions & { filterHint?: string }) {
  const intl = useIntl();
  const filtered = Object.entries(filters || {}).some(([key, value]) => {
    if (['page', 'perPage', 'sort_by'].includes(key)) return false;
    return Array.isArray(value) ? value.length > 0 : !!value;
  });
  if (loadError) {
    const forbidden = loadError === 'forbidden';
    image = <ExclamationCircleOutlined />;
    title = intl.formatMessage({
      id: forbidden ? 'noresult.load.forbidden' : 'noresult.load.failed'
    });
    subTitle = forbidden
      ? null
      : intl.formatMessage({ id: 'noresult.load.hint' });
    buttonIcon = <ReloadOutlined aria-hidden="true" />;
    buttonText = intl.formatMessage({ id: 'common.button.retry' });
    onClick = forbidden ? undefined : onRetry;
  } else if (filtered) {
    image = <SearchOutlined />;
    title = noFoundText;
    subTitle = filterHint ?? intl.formatMessage({ id: 'noresult.filter.hint' });
    buttonIcon = <ClearOutlined aria-hidden="true" />;
    buttonText = intl.formatMessage({ id: 'noresult.filter.clear' });
    onClick = onReset ? () => onReset() : undefined;
  }
  return (
    <div className={css.inventory} role="status">
      <NoResult
        {...props}
        image={image ? <FeatureFigure>{image}</FeatureFigure> : image}
        title={title && <span className={css.title}>{title}</span>}
        subTitle={
          subTitle && <span className={css.description}>{subTitle}</span>
        }
        buttonText={buttonText}
        buttonIcon={buttonIcon}
        onClick={onClick}
      />
    </div>
  );
}
