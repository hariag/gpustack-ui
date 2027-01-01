import SourceConfigDrawer from '@/pages/_components/source-config/drawer';
import { querySourceProbe } from '@/pages/_components/source-config/probe';
import type { SourceScopeConfig } from '@/pages/_components/source-config/types';
import { SettingOutlined } from '@ant-design/icons';
import { useBodyScroll } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Flex, Popover } from 'antd';
import React, { useState } from 'react';
import { catalogSourceTemplate } from '../../config';
import HFEndpointButton from './hf-endpoint-button';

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
  const [menuOpen, setMenuOpen] = useState(false);
  const { saveScrollHeight, restoreScrollHeight } = useBodyScroll();
  return (
    <>
      <Popover
        trigger="click"
        placement="bottomRight"
        open={menuOpen}
        onOpenChange={setMenuOpen}
        content={
          <Flex
            vertical
            gap={16}
            role="dialog"
            aria-label={intl.formatMessage({ id: 'common.source.manage' })}
          >
            <HFEndpointButton expanded />
            <Button
              block
              icon={<SettingOutlined />}
              onClick={() => {
                setMenuOpen(false);
                saveScrollHeight();
                setOpen(true);
              }}
            >
              {intl.formatMessage({ id: 'catalog.hub.builtinSources' })}
            </Button>
          </Flex>
        }
      >
        <Button
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          icon={<SettingOutlined />}
        >
          {intl.formatMessage({ id: 'common.source.manage' })}
        </Button>
      </Popover>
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
