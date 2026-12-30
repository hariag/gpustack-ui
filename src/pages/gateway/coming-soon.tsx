import FeatureNotice from '@/pages/_components/feature-notice';
import PageBox from '@/pages/_components/page-box';
import { ApiOutlined, AppstoreAddOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import React from 'react';

/**
 * Placeholder for a Gateway menu entry whose page is still being built
 * (MCP / plugins).
 *
 * The menu ships ahead of the pages so the information architecture can be
 * reviewed in place. Each entry's file is one line over this component, so
 * replacing a placeholder with the real page touches nothing else — not the
 * routes, not the locale keys it already owns.
 */
const ComingSoon: React.FC<{ nameId: string }> = ({ nameId }) => {
  const intl = useIntl();
  return (
    <PageBox>
      <FeatureNotice
        icon={
          nameId.toLowerCase().includes('mcp') ? (
            <ApiOutlined />
          ) : (
            <AppstoreAddOutlined />
          )
        }
        title={intl.formatMessage({ id: 'gateway.comingSoon.title' })}
        description={intl.formatMessage(
          { id: 'gateway.comingSoon.subtitle' },
          { name: intl.formatMessage({ id: nameId }) }
        )}
        links={[
          { to: '/gateway/routes', labelId: 'menu.gateway.routes' },
          { to: '/gateway/providers', labelId: 'menu.gateway.providers' }
        ]}
      />
    </PageBox>
  );
};

export default ComingSoon;
