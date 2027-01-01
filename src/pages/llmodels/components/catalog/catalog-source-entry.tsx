import SourceConfigDrawer from '@/pages/_components/source-config/drawer';
import { querySourceProbe } from '@/pages/_components/source-config/probe';
import type { SourceScopeConfig } from '@/pages/_components/source-config/types';
import { SettingOutlined } from '@ant-design/icons';
import { useBodyScroll } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Button } from 'antd';
import React, { useState } from 'react';
import { catalogSourceTemplate } from '../../config';

// The catalog is the one kind that accepts an inline file, so its custom branch
// offers YAML File beside URL. A single kind, so the drawer shows its form
// directly rather than in a panel.
export const catalogSourceScope: SourceScopeConfig = {
  titleKey: 'models.catalog.source.title',
  probe: querySourceProbe,
  slots: [
    {
      kind: 'catalog',
      allowFile: true,
      officialDescriptionKey: 'models.catalog.source.official',
      emptyHintKey: 'models.catalog.source.empty.hint',
      contentTemplate: catalogSourceTemplate
    }
  ]
};

const CatalogSourceEntry: React.FC<{ onSaved?: () => void }> = ({
  onSaved
}) => {
  const intl = useIntl();
  const [open, setOpen] = useState(false);
  const { saveScrollHeight, restoreScrollHeight } = useBodyScroll();
  return (
    <>
      <Button
        aria-haspopup="dialog"
        aria-expanded={open}
        icon={<SettingOutlined />}
        onClick={() => {
          saveScrollHeight();
          setOpen(true);
        }}
      >
        {intl.formatMessage({ id: 'common.source.manage' })}
      </Button>
      <SourceConfigDrawer
        open={open}
        config={catalogSourceScope}
        onSaved={onSaved}
        onCancel={() => {
          setOpen(false);
          restoreScrollHeight();
        }}
      />
    </>
  );
};

export default CatalogSourceEntry;
