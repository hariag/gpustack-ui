import PageBox from '@/pages/_components/page-box';
import { tenantScopeAtom } from '@/tenant/atoms';
import { useIntl } from '@umijs/max';
import { Empty } from 'antd';
import { useAtomValue } from 'jotai';
import { OrganizationMembersPanel } from './index';

const OrgMembersPage: React.FC = () => {
  const intl = useIntl();
  const scope = useAtomValue(tenantScopeAtom);

  if (scope.kind !== 'organization') {
    return (
      <PageBox>
        <Empty
          description={intl.formatMessage({
            id: 'enterprise.org.selectOrgFirst'
          })}
        />
      </PageBox>
    );
  }

  return (
    <PageBox>
      <OrganizationMembersPanel key={scope.id} orgId={scope.id} />
    </PageBox>
  );
};

export default OrgMembersPage;
