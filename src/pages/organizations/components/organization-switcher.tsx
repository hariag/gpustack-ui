import { useIntl } from '@umijs/max';
import { Select, Space, Typography } from 'antd';
import { ORGANIZATIONS_PATH } from '../config';
import { organizationMessage } from '../config/messages';
import type {
  MyOrganization,
  Organization,
  PreviewScope
} from '../config/types';

export const orgLabel = (org: Organization) =>
  org.display_name || org.name || String(org.id);

export function OrganizationSwitcher({
  isAdmin,
  mine,
  scope,
  organization,
  busy,
  onNavigate
}: {
  isAdmin: boolean;
  mine: MyOrganization[];
  scope: PreviewScope;
  organization?: Organization;
  busy: boolean;
  onNavigate: (path: string) => void;
}) {
  const intl = useIntl();
  const msg = (key: string) => organizationMessage(intl, key);
  const options = mine.map(({ organization: item }) => ({
    label: orgLabel(item),
    value: `${ORGANIZATIONS_PATH}/${item.id}/overview`
  }));
  if (
    organization &&
    !mine.some((item) => item.organization.id === organization.id)
  ) {
    options.unshift({
      label: orgLabel(organization),
      value: `${ORGANIZATIONS_PATH}/${organization.id}/overview`
    });
  }
  const value =
    scope.kind === 'organization'
      ? organization && `${ORGANIZATIONS_PATH}/${scope.id}/overview`
      : scope.kind === 'personal'
        ? `${ORGANIZATIONS_PATH}/personal/overview`
        : ORGANIZATIONS_PATH;
  return (
    <Space direction="vertical" size={4}>
      <Typography.Text type="secondary" id="organization-preview-scope-label">
        {msg('scope')}
      </Typography.Text>
      <Select
        aria-labelledby="organization-preview-scope-label"
        style={{ width: 230, maxWidth: '100%' }}
        value={value ?? null}
        aria-disabled={busy}
        loading={busy}
        open={busy ? false : undefined}
        // The leaving popup otherwise keeps the previous organization names
        // visible during its exit animation, after the scope has changed.
        transitionName=""
        placeholder={busy ? msg('loading') : undefined}
        onChange={(path) => {
          if (!busy && typeof path === 'string') onNavigate(path);
        }}
        options={[
          {
            label: msg(isAdmin ? 'platform' : 'myOrgs'),
            value: ORGANIZATIONS_PATH
          },
          {
            label: msg('personal'),
            value: `${ORGANIZATIONS_PATH}/personal/overview`
          },
          ...options
        ]}
      />
    </Space>
  );
}
