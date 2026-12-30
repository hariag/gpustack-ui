import { useState } from 'react';
import styles from '../style/model-surface.module.less';
import {
  defaultModelLogo,
  getCategoryLogo,
  getModelLogo,
  isInvertibleModelLogo
} from '../utils/model-logo';

interface ModelMarkProps {
  name: string;
  categories?: string[];
  icon?: string;
  size?: number;
}

/** Share the catalog / deployment identity, including for a failed custom icon. */
const ModelMark = ({ name, categories, icon, size = 44 }: ModelMarkProps) => {
  const [failed, setFailed] = useState<string>();
  const brand = getModelLogo(name || '') || getCategoryLogo(categories);
  const image = (icon && icon !== failed ? icon : brand) || defaultModelLogo;
  return (
    <span
      className={styles.mark}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img
        src={image}
        alt=""
        className={
          isInvertibleModelLogo(image) ? styles.invertOnLight : undefined
        }
        onError={icon && image === icon ? () => setFailed(icon) : undefined}
      />
    </span>
  );
};
export default ModelMark;
