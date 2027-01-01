import { capabilitiesAtom } from '@/atoms/capabilities';
import {
  myOrganizationsAtom,
  setCurrentTenantScope,
  tenantScopeAtom,
  type TenantScope
} from '@/tenant/atoms';
import { GlobalOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons';
import { useIntl, useModel } from '@umijs/max';
import { Select, Space, Tag } from 'antd';
import { useAtom, useAtomValue } from 'jotai';
import { useMemo } from 'react';
import { useMembershipSync } from './use-membership-sync';

const encodeScope = (scope: TenantScope): string => {
  if (scope.kind === 'platform_all') return 'all';
  return `${scope.kind}:${scope.id}`;
};

const OrgSwitcher: React.FC = () => {
  const intl = useIntl();
  const { initialState, setInitialState } = useModel('@@initialState');
  const capabilities = useAtomValue(capabilitiesAtom);
  const myOrgs = useAtomValue(myOrganizationsAtom);
  const [scope, setScope] = useAtom(tenantScopeAtom);

  const isAdmin = !!initialState?.currentUser?.is_admin;
  const { loading, failed, refresh } = useMembershipSync(
    scope,
    initialState?.currentUser?.id,
    isAdmin,
    !!capabilities.multi_tenancy
  );

  const options = useMemo(() => {
    const groups: any[] = [];
    if (isAdmin) {
      groups.push({
        label: intl.formatMessage({ id: 'enterprise.tenant.global' }),
        options: [
          {
            value: 'all',
            label: (
              <Space size={6}>
                <GlobalOutlined />
                <span>
                  {intl.formatMessage({ id: 'enterprise.tenant.platformAll' })}
                </span>
              </Space>
            ),
            searchText:
              'all global platform ' +
              intl.formatMessage({ id: 'enterprise.tenant.platformAll' })
          }
        ]
      });
    }
    const orgEntries = myOrgs.filter(
      (entry) => !entry.organization.is_personal
    );
    if (orgEntries.length > 0) {
      groups.push({
        label: intl.formatMessage({ id: 'enterprise.tenant.organizations' }),
        options: orgEntries.map((entry) => {
          const title =
            entry.organization.display_name || entry.organization.name;
          return {
            value: `organization:${entry.organization.id}`,
            label: (
              <Space size={6}>
                <TeamOutlined />
                <span
                  style={{
                    display: 'block',
                    maxWidth: 155,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                  title={title}
                >
                  {title}
                </span>
              </Space>
            ),
            role: entry.role,
            searchText: `${title} ${entry.organization.name}`
          };
        })
      });
    }
    const personal = myOrgs.find((entry) => entry.organization.is_personal);
    if (personal) {
      const title =
        personal.organization.display_name || personal.organization.name;
      groups.push({
        label: intl.formatMessage({ id: 'enterprise.tenant.personal' }),
        options: [
          {
            value: `personal:${personal.organization.id}`,
            label: (
              <Space size={6}>
                <UserOutlined />
                <span
                  style={{
                    display: 'block',
                    maxWidth: 155,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                  title={title}
                >
                  {title}
                </span>
              </Space>
            ),
            searchText: title
          }
        ]
      });
    }
    return groups;
  }, [intl, isAdmin, myOrgs]);

  if (!capabilities.multi_tenancy || !initialState?.currentUser) {
    return null;
  }

  const handleChange = (val: string) => {
    if (loading || failed || (val === 'all' && !isAdmin)) return;
    let next: TenantScope = { kind: 'platform_all' };
    if (val.startsWith('organization:')) {
      const id = Number(val.split(':')[1]);
      const match = myOrgs.find((item) => item.organization.id === id);
      if (match) {
        next = {
          kind: 'organization',
          id: match.organization.id,
          name: match.organization.name,
          displayName: match.organization.display_name,
          role: match.role
        };
      }
    } else if (val.startsWith('personal:')) {
      const id = Number(val.split(':')[1]);
      const match = myOrgs.find((item) => item.organization.id === id);
      if (match) {
        next = {
          kind: 'personal',
          id: match.organization.id,
          name: match.organization.display_name || match.organization.name
        };
      }
    }
    if (encodeScope(next) !== val || encodeScope(next) === encodeScope(scope))
      return;
    setScope(next);
    setCurrentTenantScope(next);
    setInitialState((prev) => (prev ? { ...prev } : prev));
    window.location.reload();
  };

  return (
    <Select
      showSearch
      optionFilterProp="searchText"
      value={encodeScope(scope)}
      options={options}
      loading={loading}
      onOpenChange={(open) => {
        if (open) void refresh(true);
      }}
      popupRender={(menu) =>
        failed && !loading ? (
          <div role="alert" style={{ padding: 12 }}>
            {intl.formatMessage({ id: 'enterprise.tenant.reloadFailed' })}
          </div>
        ) : (
          menu
        )
      }
      optionRender={(option) => (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8
          }}
        >
          <span
            style={{
              minWidth: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {option.label}
          </span>
          {option.data?.role && (
            <Tag
              color={option.data.role === 'owner' ? 'blue' : 'default'}
              style={{ marginInlineEnd: 0, fontSize: 11, lineHeight: '16px' }}
            >
              {['owner', 'member'].includes(option.data.role)
                ? intl.formatMessage({
                    id: 'enterprise.policyLabel.' + option.data.role
                  })
                : option.data.role}
            </Tag>
          )}
        </div>
      )}
      onChange={handleChange}
      style={{
        height: 36,
        borderRadius: 12,
        minWidth: 146,
        maxWidth: 240
      }}
      popupMatchSelectWidth={284}
      aria-label={intl.formatMessage({ id: 'enterprise.tenant.switchOrg' })}
    />
  );
};

export default OrgSwitcher;
