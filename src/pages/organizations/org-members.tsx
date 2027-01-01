import { tenantScopeAtom } from '@/tenant/atoms';
import { useIntl } from '@umijs/max';
import { Empty, Typography } from 'antd';
import { useAtomValue } from 'jotai';
import { OrganizationMembersPanel } from './index';

const OrgMembersPage: React.FC = () => {
  const intl = useIntl();
  const scope = useAtomValue(tenantScopeAtom);

  if (scope.kind !== 'organization') {
    return (
      <div style={{ padding: 48 }}>
        <Empty
          description={intl.formatMessage({
            id: 'enterprise.org.selectOrgFirst'
          })}
        />
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Typography.Title level={4} style={{ marginTop: 0 }}>
        {intl.formatMessage({ id: 'menu.accessControl.orgMembers' })} —{' '}
        {scope.displayName || scope.name}
      </Typography.Title>
      <OrganizationMembersPanel orgId={scope.id} />
    </div>
  );
};

export default OrgMembersPage;
