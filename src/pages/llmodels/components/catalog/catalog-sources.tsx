import nvidia from '@/assets/providers-logo/nvidia.svg';
import { ArrowUpOutlined, SearchOutlined } from '@ant-design/icons';
import { IconFont, icons } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Segmented, Space } from 'antd';
import type { ReactNode } from 'react';
import styles from './catalog-sources.module.less';
import type { CatalogSource, ExternalSource } from './external-catalog';
import HFEndpointButton from './hf-endpoint-button';

const links: Record<ExternalSource, string> = {
  model_scope: 'https://modelscope.cn/models',
  huggingface: 'https://huggingface.co/models',
  nvcr: 'https://catalog.ngc.nvidia.com/containers'
};
export const providers = {
  model_scope: 'ModelScope',
  huggingface: 'Hugging Face',
  nvcr: 'NVCR'
};

// The horizontal wordmark becomes unreadable in a square icon slot.
export function NvidiaIcon({ size = 18 }: { size?: number }) {
  return (
    <img
      src={nvidia}
      width={size}
      height={size}
      alt=""
      className={styles.nvidia}
    />
  );
}

type Props = {
  source: CatalogSource;
  onChange: (next: CatalogSource) => void;
  onExplore: () => void;
  children?: ReactNode;
};

export default function CatalogSources({
  source,
  onChange,
  onExplore,
  children
}: Props) {
  const intl = useIntl();
  return (
    <Space size={12} wrap>
      <Segmented<CatalogSource>
        className={styles.sources}
        aria-label={intl.formatMessage({ id: 'models.form.source' })}
        value={source}
        onChange={onChange}
        options={[
          {
            value: 'builtin',
            label: intl.formatMessage({ id: 'catalog.hub.builtin' }),
            icon: <IconFont type="icon-layers" />
          },
          {
            value: 'model_scope',
            label: providers.model_scope,
            icon: icons.ModelScope
          },
          {
            value: 'huggingface',
            label: providers.huggingface,
            icon: icons.HF
          },
          { value: 'nvcr', label: providers.nvcr, icon: <NvidiaIcon /> }
        ]}
      />
      {source === 'huggingface' && <HFEndpointButton />}
      {children}
      {source === 'builtin' ? (
        <Button icon={<SearchOutlined />} type="primary" onClick={onExplore}>
          {intl.formatMessage({ id: 'models.catalog.button.explore' })}
        </Button>
      ) : (
        <Button
          type="default"
          href={links[source]}
          target="_blank"
          rel="noopener noreferrer"
          icon={<ArrowUpOutlined rotate={45} />}
          iconPlacement="end"
        >
          {intl.formatMessage(
            { id: 'catalog.hub.visit' },
            { name: source === 'nvcr' ? 'NVIDIA NGC' : providers[source] }
          )}
        </Button>
      )}
    </Space>
  );
}
