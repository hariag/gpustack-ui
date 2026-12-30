import { NoResult } from '@gpustack/core-ui';
import type { ComponentProps } from 'react';
import FeatureFigure from './feature-figure';
import css from './feature-figure.module.less';

export default function InventoryEmpty({
  image,
  title,
  subTitle,
  ...props
}: ComponentProps<typeof NoResult>) {
  return (
    <div className={css.inventory}>
      <NoResult
        {...props}
        image={image ? <FeatureFigure>{image}</FeatureFigure> : image}
        title={title && <span className={css.title}>{title}</span>}
        subTitle={
          subTitle && <span className={css.description}>{subTitle}</span>
        }
      />
    </div>
  );
}
