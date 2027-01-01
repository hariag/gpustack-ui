import { IconFont } from '@tokenflash/core-ui';
import React, { useState } from 'react';

// Cache provider definitions reference the server's catalog. Standalone web
// builds also ship these five marks under the frontend's own static root.
const builtIn =
  /^\/static\/catalog_icons\/(lmcache\.png|mooncake\.png|xsky\.png|redis\.svg|s3\.svg)(?:[?#].*)?$/i;

const CacheIcon: React.FC<{
  icon?: string | null;
  size?: number;
  fallbackGlyph?: string;
  fallbackClassName?: string;
}> = ({
  icon,
  size = 16,
  fallbackGlyph = 'icon-storage-outlined',
  fallbackClassName
}) => {
  const original = icon?.trim();
  const file = original?.match(builtIn)?.[1];
  const src = file
    ? '/static/tokenflash/cache/' + file.toLowerCase()
    : original;
  const [failed, setFailed] = useState<string>();
  if (!src || src === failed) {
    return <IconFont type={fallbackGlyph} className={fallbackClassName} />;
  }
  return (
    <img
      key={src}
      src={src}
      alt=""
      width={size}
      height={size}
      style={{ objectFit: 'contain', flexShrink: 0 }}
      onError={() => setFailed(src)}
    />
  );
};

export default CacheIcon;
